/* Future Founders: accounts, cloud sync and paid access.
   Does nothing unless FF_CONFIG.accounts or FF_CONFIG.paywall is true (see config.js).
   Used by index.html (the game) and admin.html (your admin page). */
(function () {
  const C = window.FF_CONFIG = window.FF_CONFIG || {};
  const local = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
  // Test mode with a fake backend, only on your own computer: add ?ffmock to the address.
  if (local && /[?&]ffmock\b/.test(location.search)) { C.mock = true; C.accounts = true; C.paywall = true; }
  C.free = Object.assign({ stages: [1], tasteLessons: 1, juniorPerSubject: 2, proTrack: false }, C.free || {});

  const hasAccess = e => !!e && e.plan !== 'free' && (!e.expires_at || new Date(e.expires_at) > new Date());
  const day = d => new Date(d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
  const plus = n => n == null ? null : new Date(Date.now() + n * 864e5).toISOString();

  /* ================= BACKEND ================= */
  function supabaseBackend() {
    let client = null;
    async function sb() {
      if (client) return client;
      if (!window.supabase) await new Promise((ok, no) => {
        const s = document.createElement('script'); s.src = (C.base || '') + 'vendor/supabase.js';
        s.onload = ok; s.onerror = () => no(new Error('Could not load sign-in. Check your connection.')); document.head.appendChild(s);
      });
      client = window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey, { auth: { persistSession: true, storageKey: 'ff-auth', autoRefreshToken: true } });
      return client;
    }
    const must = r => { if (r.error) throw new Error(r.error.message); return r.data; };
    const rpc = async (fn, args) => must(await (await sb()).rpc(fn, args || {}));
    return {
      kind: 'supabase',
      async session() { const c = await sb(); const { data } = await c.auth.getSession(); const u = data.session && data.session.user; return u ? { id: u.id, email: u.email } : null; },
      async sendCode(email) { must(await (await sb()).auth.signInWithOtp({ email, options: { shouldCreateUser: true } })); },
      async verify(email, token) { const d = must(await (await sb()).auth.verifyOtp({ email, token, type: 'email' })); return { id: d.user.id, email: d.user.email }; },
      async signOut() { await (await sb()).auth.signOut(); },
      async family() { return must(await (await sb()).from('families').select('save,save_updated_at,players').maybeSingle()); },
      async push(id, save, players) { must(await (await sb()).from('families').update({ save, players, save_updated_at: new Date().toISOString(), last_seen: new Date().toISOString() }).eq('id', id)); },
      async entitlement() { return must(await (await sb()).from('entitlements').select('*').maybeSingle()); },
      redeem: code => rpc('redeem_code', { p_code: code }),
      deleteAccount: () => rpc('delete_my_account'),
      link: id => rpc('ff_link_family', { p_player: id }),
      isAdmin: () => rpc('is_admin'),
      stats: () => rpc('admin_stats'),
      families: q => rpc('admin_families', { p_search: q || '', p_limit: 500 }),
      grant: (id, days, note) => rpc('admin_grant', { p_family: id, p_days: days, p_note: note || null }),
      grantEmail: (email, days, note) => rpc('admin_grant_email', { p_email: email, p_days: days, p_note: note || null }),
      revoke: id => rpc('admin_revoke', { p_family: id }),
      deleteFamily: id => rpc('admin_delete_family', { p_family: id }),
      preapproved: () => rpc('admin_preapproved'),
      removePreapproved: email => rpc('admin_remove_preapproved', { p_email: email }),
      createCode: (code, days, maxUses, validUntil, note) => rpc('admin_create_code', { p_code: code || null, p_days: days, p_max_uses: maxUses, p_valid_until: validUntil || null, p_note: note || null }),
      codes: () => rpc('admin_codes'),
      setCodeActive: (code, on) => rpc('admin_set_code_active', { p_code: code, p_active: on }),
      log: () => rpc('admin_log_list', { p_limit: 200 }),
      guests: () => rpc('admin_guests', { p_days: 90 })
    };
  }

  // Fake backend for testing on your computer. Code is always 123456. admin@test.com is an admin.
  function mockBackend() {
    const K = 'ffmock.db', SK = 'ffmock.session';
    const db = () => JSON.parse(localStorage.getItem(K) || 'null') || { fam: {}, ent: {}, admins: ['admin@test.com'], pre: {}, codes: {}, red: [], log: [] };
    const put = d => localStorage.setItem(K, JSON.stringify(d));
    const me = () => localStorage.getItem(SK);
    const wait = v => new Promise(r => setTimeout(() => r(v), 120));
    const need = () => { if (!me()) throw new Error('Please sign in first'); return me(); };
    const adm = d => { if (!d.admins.includes(me())) throw new Error('Not allowed'); return me(); };
    const log = (d, a, t, x) => d.log.unshift({ id: d.log.length + 1, at: new Date().toISOString(), admin_email: me(), action: a, target: t, detail: x || null });
    const row = (d, id) => { const f = d.fam[id], e = d.ent[id]; return { id, email: f.email, created_at: f.created_at, last_seen: f.last_seen, players: f.players, plan: e.plan, source: e.source, expires_at: e.expires_at, note: e.note, has_access: hasAccess(e) }; };
    return {
      kind: 'mock',
      async session() { const e = me(); return wait(e ? { id: e, email: e } : null); },
      async sendCode(email) { if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('Check the email address'); return wait(); },
      async verify(email, token) {
        if (String(token).trim() !== '123456') throw new Error('That code is not right. (Test mode: use 123456.)');
        email = email.toLowerCase(); const d = db();
        if (!d.fam[email]) {
          d.fam[email] = { email, created_at: new Date().toISOString(), last_seen: new Date().toISOString(), players: [], save: null, save_updated_at: null };
          const p = d.pre[email];
          d.ent[email] = p ? { plan: 'comp', source: 'preapproved', expires_at: plus(p.days), note: p.note } : { plan: 'free', source: 'signup', expires_at: null };
          delete d.pre[email]; put(d);
        }
        localStorage.setItem(SK, email); return wait({ id: email, email });
      },
      async signOut() { localStorage.removeItem(SK); return wait(); },
      async family() { const d = db(), f = d.fam[need()]; return wait(f ? { save: f.save, save_updated_at: f.save_updated_at, players: f.players } : null); },
      async push(id, save, players) { const d = db(), f = d.fam[need()]; Object.assign(f, { save, players, save_updated_at: new Date().toISOString(), last_seen: new Date().toISOString() }); put(d); return wait(); },
      async entitlement() { return wait(db().ent[need()] || null); },
      async redeem(code) {
        const u = need(), d = db(), k = String(code).trim().toUpperCase(), c = d.codes[k], e = d.ent[u];
        if (!c || !c.active) throw new Error('That code does not work');
        if (c.valid_until && new Date(c.valid_until) < new Date()) throw new Error('That code has expired');
        if (c.uses >= c.max_uses) throw new Error('That code has already been used');
        if (d.red.some(r => r.code === k && r.u === u)) throw new Error('You have already used this code');
        if ((e.plan === 'paid' && hasAccess(e)) || (e.plan !== 'free' && !e.expires_at)) throw new Error('You already have full access');
        const base = e.plan !== 'free' && e.expires_at && new Date(e.expires_at) > new Date() ? new Date(e.expires_at).getTime() : Date.now();
        Object.assign(e, { plan: 'comp', source: 'code', expires_at: c.days == null ? null : new Date(base + c.days * 864e5).toISOString(), note: 'Code ' + k });
        c.uses++; d.red.push({ code: k, u }); put(d); return wait(e);
      },
      async deleteAccount() { const u = need(), d = db(); delete d.fam[u]; delete d.ent[u]; put(d); localStorage.removeItem(SK); return wait(); },
      async link() { return wait(); },
      async isAdmin() { return wait(db().admins.includes(me())); },
      async stats() {
        const d = db(), E = Object.values(d.ent), F = Object.values(d.fam), wk = Date.now() - 7 * 864e5;
        adm(d);
        return wait({ families: F.length, with_access: E.filter(hasAccess).length, paid: E.filter(e => e.plan === 'paid' && hasAccess(e)).length, free_given: E.filter(e => e.plan === 'comp' && hasAccess(e)).length, active_7d: F.filter(f => new Date(f.last_seen) > wk).length, new_7d: F.filter(f => new Date(f.created_at) > wk).length, players: F.reduce((a, f) => a + (f.players || []).length, 0), codes_active: Object.values(d.codes).filter(c => c.active && c.uses < c.max_uses).length, preapproved: Object.keys(d.pre).length });
      },
      async families(q) { const d = db(); adm(d); q = (q || '').toLowerCase(); return wait(Object.keys(d.fam).map(id => row(d, id)).filter(r => !q || r.email.includes(q) || JSON.stringify(r.players).toLowerCase().includes(q)).sort((a, b) => b.last_seen.localeCompare(a.last_seen))); },
      async grant(id, days, note) { const d = db(), m = adm(d); Object.assign(d.ent[id], { plan: 'comp', source: 'admin', expires_at: plus(days), note: note || null, granted_by: m }); log(d, 'grant', id, { days, note }); put(d); return wait(d.ent[id]); },
      async grantEmail(email, days, note) {
        const d = db(), m = adm(d); email = email.trim().toLowerCase();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new Error('That does not look like an email address');
        if (d.fam[email]) { Object.assign(d.ent[email], { plan: 'comp', source: 'admin', expires_at: plus(days), note: note || null, granted_by: m }); log(d, 'grant', email, { days, note }); put(d); return wait('granted'); }
        d.pre[email] = { email, days, note: note || null, created_at: new Date().toISOString(), created_by: m }; log(d, 'preapprove', email, { days, note }); put(d); return wait('preapproved');
      },
      async deleteFamily(id) { const d = db(), m = adm(d); if (d.admins.includes(id)) throw new Error('That is an admin account.'); delete d.fam[id]; delete d.ent[id]; log(d, 'delete_account', id); put(d); return wait(); },
      async revoke(id) { const d = db(); adm(d); if (d.ent[id].plan === 'paid') throw new Error('Not changed: they are a paying subscriber (cancel in the store instead)'); Object.assign(d.ent[id], { plan: 'free', source: 'admin', expires_at: null, note: 'Access removed' }); log(d, 'revoke', id); put(d); return wait(d.ent[id]); },
      async preapproved() { const d = db(); adm(d); return wait(Object.values(d.pre)); },
      async removePreapproved(email) { const d = db(); adm(d); delete d.pre[email]; log(d, 'unpreapprove', email); put(d); return wait(); },
      async createCode(code, days, maxUses, validUntil, note) {
        const d = db(), m = adm(d), abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', r = () => Array.from({ length: 4 }, () => abc[Math.floor(Math.random() * abc.length)]).join('');
        const k = (code || '').trim().toUpperCase() || 'FF-' + r() + '-' + r();
        if (!/^[A-Z0-9-]{4,32}$/.test(k)) throw new Error('Codes use letters, numbers and dashes (4 to 32 characters)');
        if (d.codes[k]) throw new Error('That code already exists');
        d.codes[k] = { code: k, days, max_uses: Math.max(1, maxUses || 1), uses: 0, active: true, valid_until: validUntil || null, note: note || null, created_at: new Date().toISOString(), created_by: m };
        log(d, 'create_code', k, { days, max_uses: maxUses }); put(d); return wait(d.codes[k]);
      },
      async codes() { const d = db(); adm(d); return wait(Object.values(d.codes).reverse()); },
      async setCodeActive(code, on) { const d = db(); adm(d); d.codes[code].active = on; log(d, on ? 'enable_code' : 'disable_code', code); put(d); return wait(); },
      async log() { const d = db(); adm(d); return wait(d.log); },
      async guests() { adm(db()); return wait(Object.values(JSON.parse(localStorage.getItem('ffmock.guests') || '{}')).sort((a, b) => b.last_seen.localeCompare(a.last_seen))); }
    };
  }

  const ready = !!(C.mock || (C.supabaseUrl && C.supabaseAnonKey));
  window.FF_BACKEND = ready ? (C.mock ? mockBackend() : supabaseBackend()) : null;
  window.FF_ACCESS = { hasAccess, day };

  /* ================= IN THE GAME ================= */
  if (!window.FF_GAME) return;   // admin.html stops here
  const B = window.FF_BACKEND, LS = 'futureFounders.account';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const st = Object.assign({ user: null, ent: null, synced: null }, JSON.parse(localStorage.getItem(LS) || '{}'));
  const ui = { step: 'email', email: '', busy: false, msg: '', err: false, choice: null };
  const keep = () => localStorage.setItem(LS, JSON.stringify({ user: st.user, ent: st.ent, synced: st.synced }));
  const G = () => window.FF_GAME;
  const on = () => !!(C.accounts && B);
  let pushT = null;

  const A = window.FF_ACC = {
    on, get user() { return st.user; }, prefill(e) { ui.email = e || ''; ui.step = 'email'; ui.msg = ''; ui.err = false; }, get lostEmail() { return st.user ? '' : (localStorage.getItem('ff-was-signed') || ''); }, get synced() { return st.synced; },
    full() { return !C.paywall || hasAccess(st.ent); },
    // Is this content in the free plan?
    free(kind, a, b) {
      const F = C.free;
      if (kind === 'lesson') return F.stages.includes(a) || b < F.tasteLessons;   // a = stage, b = lesson index
      if (kind === 'prove') return F.stages.includes(a);
      if (kind === 'junior') return b < F.juniorPerSubject;
      if (kind === 'pro') return !!F.proTrack;
      return true;
    },
    allowed(kind, a, b) { return A.full() || A.free(kind, a, b); },
    planText() {
      const e = st.ent;
      if (!e || !hasAccess(e)) return C.paywall ? 'Free plan' : 'Free during testing';
      const who = { paid: 'Subscriber', comp: 'Free access (gift)', trial: 'Free trial' }[e.plan] || 'Full access';
      return who + (e.expires_at ? ' until ' + day(e.expires_at) : ', no end date');
    },
    dirty() { if (!on() || !st.user) return; clearTimeout(pushT); pushT = setTimeout(A.push, 4000); },
    async push() {
      if (!st.user) return;
      try { try { const f = await B.family(); if (f && f.save) G().mergeIn(f.save); } catch (e) {} const S = G().get(); await B.push(st.user.id, S, S.players.map(p => ({ name: p.name, age: p.age || 'mid' }))); st.synced = new Date().toISOString(); keep(); }
      catch (e) { /* offline: try again on the next save */ }
    },
    async checkAdmin() { if (!st.user) { st.admin = false; return; } try { st.admin = !!(await B.isAdmin()); } catch (e) { /* offline: keep the last answer */ } keep(); },
    async link(id) { if (!on() || !st.user) return false; try { await B.link(id); return true; } catch (e) { return false; } },
    async refreshEnt() { if (!st.user) return; try { st.ent = await B.entitlement(); keep(); } catch (e) {} },
    // On start: check the session, fetch access, and take newer progress from the cloud.
    async boot() {
      if (!on()) return;
      try {
        const u = await B.session();
        if (!u) { if (st.user) { try { localStorage.setItem('ff-was-signed', st.user.email || ''); } catch (e) {} st.user = null; st.ent = null; st.admin = false; keep(); G().refresh(); } return; }
        st.user = u; await A.refreshEnt(); await A.checkAdmin();
        const f = await B.family(), mine = G().get();
        const cloudHas = f && f.save && f.save.players && f.save.players.length;
        // Merge person by person: each player keeps their newest progress, from this device or the account.
        if (cloudHas && !mine.players.length) { G().apply(f.save); st.synced = f.save_updated_at; keep(); G().toast('Progress loaded from your account.'); }
        else { if (cloudHas && G().mergeIn(f.save)) G().toast('Progress updated from your account.'); A.push(); }
        G().refresh();
      } catch (e) { /* offline: keep going with what we have */ }
    },
    card() {
      if (!on()) return '';
      const S = G().get();
      if (st.user) return `<div class="card" id="acccard"><h3>👤 Family account</h3>
<p style="margin:6px 0 2px">Signed in as <b>${esc(st.user.email)}</b></p>
<p class="mute" style="margin:0 0 10px">${esc(A.planText())}${st.synced ? ' · Saved to the cloud ' + new Date(st.synced).toLocaleString(undefined, { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''}</p>
${ui.choice ? `<div class="fb" style="margin:0 0 12px"><b>This account already has saved progress.</b><p style="margin:6px 0 10px">Which do you want to keep? The other one will be replaced.</p><div class="row"><button class="btn" id="acccloud">Use the account's progress (${ui.choice.n} player${ui.choice.n === 1 ? '' : 's'})</button><button class="btn2" id="acclocal">Use this device's progress</button></div></div>` : ''}
<form id="accredeem" class="row"><input id="acccode2" maxlength="32" placeholder="Gift or access code" aria-label="Gift or access code" autocapitalize="characters" style="flex:1 1 160px;text-transform:uppercase"><button class="btn2" ${ui.busy ? 'disabled' : ''}>Redeem</button></form>
${ui.msg ? `<p class="${ui.err ? '' : 'mute'}" style="margin:8px 0 0;${ui.err ? 'color:var(--bad);font-weight:800' : ''}" role="status">${esc(ui.msg)}</p>` : ''}
${st.admin ? `<div class="fb" style="margin:12px 0 0"><b>🛠️ You are an admin</b><p class="mute" style="margin:4px 0 8px">Give free access, make gift codes and see family numbers.</p><button class="btn" id="accadmin">Open admin tools</button></div>` : ''}
${ui.outAsk ? `<div class="fb" style="margin:12px 0 0"><b>Sign out of this device?</b><p style="margin:6px 0 10px">Everyone's progress stays saved in your account either way.</p><div style="display:grid;gap:8px"><button class="btn" id="accoutkeep">Sign out, keep progress on this device</button><button class="btn2" id="accoutwipe">Sign out and remove progress from this device</button><button class="btn2" id="accoutno">Cancel</button></div></div>` : ''}<div class="row" style="margin-top:12px"><button class="btn2" id="accsync">Sync now</button><button class="btn2" id="accout">Sign out</button><button class="btn2" id="accdel">Delete account</button></div></div>`;
      return `<div class="card" id="acccard"><h3>👤 Family account</h3><p class="mute" style="margin:6px 0 10px">Sign in to keep progress safe, use it on other devices${C.paywall ? ' and unlock full access' : ''}. For anyone 18 or over (or a parent or guardian). We store your email and each learner's nickname and progress. No passwords: we email you a code.</p>
${ui.step === 'email' ? `<form id="accemail" class="row"><input id="accem" type="email" autocomplete="email" required placeholder="Your email" aria-label="Your email" value="${esc(ui.email)}" style="flex:1 1 200px"><button class="btn" ${ui.busy ? 'disabled' : ''}>${ui.busy ? 'Sending…' : 'Email me a code'}</button></form>`
        : `<p style="margin:0 0 8px">We sent a code to <b>${esc(ui.email)}</b>. It comes from <b>${esc(C.mailFrom||'Future Founders')}</b>. Check your inbox (and spam). Questions? Email <a href="mailto:${esc(C.contact||'')}">${esc(C.contact||'')}</a>, not the sign-in address.</p><form id="accverify" class="row"><input id="accotp" inputmode="numeric" autocomplete="one-time-code" maxlength="10" required placeholder="Code" aria-label="Code from the email" style="flex:1 1 140px;letter-spacing:.2em;font-weight:800"><button class="btn" ${ui.busy ? 'disabled' : ''}>${ui.busy ? 'Checking…' : 'Sign in'}</button></form><button class="btn2 sm" id="accback" style="margin-top:8px">Use a different email</button>`}
${ui.msg ? `<p style="margin:8px 0 0;${ui.err ? 'color:var(--bad);font-weight:800' : ''}" class="${ui.err ? '' : 'mute'}" role="status">${esc(ui.msg)}</p>` : ''}${C.mock ? '<p class="mute" style="margin:8px 0 0">Test mode: any email, code 123456.</p>' : ''}</div>`;
    },
    // Sign-in only, for the "Keep your progress safe" pop-up (no Family PIN for learners allowed to sign in themselves).
    signinBox() {
      if (!on()) return '';
      const m = ui.msg ? `<p style="margin:8px 0 0;${ui.err ? 'color:var(--bad);font-weight:800' : ''}" class="${ui.err ? '' : 'mute'}" role="status">${esc(ui.msg)}</p>` : '';
      if (st.user) return `<h2 style="padding-right:50px">✅ Progress saved</h2><p>Signed in as <b>${esc(st.user.email)}</b>. Your progress now saves to your account, and you can carry on from any device by signing in with this email.</p>
${ui.choice ? `<div class="fb" style="margin:0 0 12px"><b>This email already has saved progress.</b><p style="margin:6px 0 10px">Which do you want to keep? The other one will be replaced.</p><div class="row"><button class="btn" id="acccloud">Use the saved progress (${ui.choice.n} player${ui.choice.n > 1 ? 's' : ''})</button><button class="btn2" id="acclocal">Keep this device's progress</button></div></div>` : `<button class="btn" data-close>Done</button>`}${m}`;
      return `<h2 style="padding-right:50px">💾 Keep your progress safe</h2><p class="mute" style="margin:0 0 12px">Type your email and we'll send you a code. No password needed.</p>
${ui.step === 'email' ? `<form id="accemail" class="row"><input id="accem" type="email" autocomplete="email" required placeholder="Your email" aria-label="Your email" value="${esc(ui.email)}" style="flex:1 1 200px"><button class="btn" ${ui.busy ? 'disabled' : ''}>Send code</button></form>`
        : `<p style="margin:0 0 8px">We sent a code to <b>${esc(ui.email)}</b> from <b>${esc(C.mailFrom || 'Future Founders')}</b>. Check your inbox (and spam).</p><form id="accverify" class="row"><input id="accotp" inputmode="numeric" autocomplete="one-time-code" maxlength="10" required placeholder="Code" aria-label="Code" style="flex:1 1 140px"><button class="btn" ${ui.busy ? 'disabled' : ''}>Sign in</button></form><p style="margin:8px 0 0"><button class="btn2" id="accback">Use a different email</button></p>`}
<p class="mute" style="margin:10px 0 0;font-size:13px">By signing in you agree to the <a href="privacy.html" target="_blank" rel="noopener">privacy page</a>. Under 18? Ask a parent or guardian first.</p>${m}${C.mock ? '<p class="mute" style="margin:8px 0 0">Test mode: any email, code 123456.</p>' : ''}`;
    },
    paywall(what) {
      const F = C.free;
      return `<div style="text-align:center;display:grid;gap:12px;justify-items:center"><div style="font-size:64px;line-height:1">🔓</div><h2>Unlock everything</h2>
<p style="margin:0;max-width:46ch">${esc(what || 'This part')} is part of <b>full access</b>. The free plan includes ${F.stages.map(s => 'Stage ' + s).join(', ')} in every subject, a taste of every other stage, the first ${F.juniorPerSubject} Junior Club games in each subject, and the arcade.</p>
<div class="card" style="text-align:left;max-width:440px;width:100%;background:var(--card2)"><b>Full access gives you</b><ul style="margin:6px 0 0;padding-left:20px"><li>All 4 stages in all 4 subjects (96 lessons)</li><li>All 24 Junior Club games and the full story</li><li>The Pro track: Case Lab, Maths Sprint, Reef Builder</li><li>Every certificate and diploma</li><li>Every player in your family, synced across devices</li></ul>${C.price ? `<p class="mute" style="margin:8px 0 0">${esc(C.price)}</p>` : ''}</div>
<p class="mute" style="margin:0">You can unlock it in the Family area.</p>
<div class="row" style="justify-content:center"><button class="btn" id="paygo">Open the Family area</button><button class="btn2" data-close>Not now</button></div></div>`;
    },
    async handle(t) {
      if (!t || !on()) return false;
      const id = t.id, done = () => { ui.busy = false; G().refresh(); };
      if (id === 'accback') { ui.step = 'email'; ui.msg = ''; G().refresh(); return true; }
      if (id === 'accout' && !ui.outAsk) { ui.outAsk = true; G().refresh(); return true; }
      if (id === 'accoutno') { ui.outAsk = false; G().refresh(); return true; }
      if (id === 'accoutwipe') { await A.push(); await B.signOut(); st.user = null; st.ent = null; st.admin = false; st.synced = null; keep(); ui.outAsk = false; ui.step = 'email'; ui.msg = ''; G().wipe(); G().toast('Signed out. Progress removed from this device and kept in your account.'); return true; }
      if (id === 'accout' || id === 'accoutkeep') { ui.outAsk = false; await B.signOut(); st.user = null; st.ent = null; st.admin = false; st.synced = null; keep(); ui.step = 'email'; ui.msg = 'Signed out. Progress stays on this device.'; ui.err = false; G().refresh(); return true; }
      if (id === 'accsync') { ui.msg = 'Syncing…'; ui.err = false; G().refresh(); await A.push(); await A.refreshEnt(); ui.msg = st.synced ? 'All synced.' : 'Could not reach the server. We will try again later.'; done(); return true; }
      if (id === 'accdel') {
        if (!t.dataset.sure) { t.dataset.sure = 1; t.textContent = 'Tap again to delete the account for good'; t.classList.add('btnc'); return true; }
        try { await B.deleteAccount(); st.user = null; st.ent = null; st.synced = null; keep(); ui.msg = 'Account deleted. Progress on this device is kept.'; ui.err = false; } catch (e) { ui.msg = e.message; ui.err = true; }
        done(); return true;
      }
      if (id === 'acccloud' && ui.choice) { G().apply(ui.choice.save); st.synced = ui.choice.at; keep(); ui.choice = null; ui.msg = 'Loaded the progress from your account.'; done(); return true; }
      if (id === 'acclocal' && ui.choice) { ui.choice = null; await A.push(); ui.msg = "Saved this device's progress to your account."; done(); return true; }
      if (id === 'accadmin' && st.admin) { try { sessionStorage.setItem('ff-from-admin', String(Date.now())); } catch (e) {} location.href = 'admin.html' + (C.mock ? '?ffmock' : ''); return true; }
      if (id === 'paygo') { G().goFamily(); return true; }
      return false;
    },
    async submit(f) {
      if (!on()) return false;
      const v = s => (document.getElementById(s) || {}).value || '';
      try {
        if (f.id === 'accemail') { ui.busy = true; ui.email = v('accem').trim(); ui.msg = ''; G().refresh(); await B.sendCode(ui.email); ui.step = 'code'; ui.msg = ''; ui.err = false; try { dispatchEvent(new Event('ff-code-sent')); } catch (e) {} }
        else if (f.id === 'accverify') {
          const otp = v('accotp').replace(/\s/g, ''); ui.busy = true; G().refresh();
          st.user = await B.verify(ui.email, otp); keep(); try { localStorage.removeItem('ff-was-signed'); } catch (e) {} try { dispatchEvent(new Event('ff-signed-in')); } catch (e) {} await A.refreshEnt(); await A.checkAdmin();
          const fam = await B.family(), mine = G().get(), cloudN = fam && fam.save && fam.save.players ? fam.save.players.length : 0;
          if (cloudN && !mine.players.length) { G().apply(fam.save); st.synced = fam.save_updated_at; keep(); }
          else { if (cloudN) G().mergeIn(fam.save); await A.push(); }
          ui.step = 'email'; ui.msg = 'Signed in. ' + A.planText() + '.'; ui.err = false;
        }
        else if (f.id === 'accredeem') {
          const code = v('acccode2'); ui.busy = true; G().refresh(); st.ent = await B.redeem(code); keep();
          ui.msg = 'Code accepted! ' + A.planText() + '.'; ui.err = false; G().celebrate();
        }
        else return false;
      } catch (e) { ui.msg = e.message || 'Something went wrong. Try again.'; ui.err = true; }
      ui.busy = false; G().refresh(); return true;
    }
  };
  if (on()) setTimeout(A.boot, 300);
  window.addEventListener('online', () => { if (on() && st.user) A.push(); });
})();
