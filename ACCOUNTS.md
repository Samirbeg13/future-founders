# Accounts, paid access and the admin page

Everything here is built and tested, but **switched off**. The live game works exactly as before until you turn it on in `config.js`.

## What's included

| Part | File | What it does |
|---|---|---|
| Database | `supabase/schema.sql` | Family accounts, access levels, gift codes, pre-approved emails, admin activity log, and security rules |
| Game | `account.js`, `config.js` | Parent sign-in (emailed code, no password), cloud sync across devices, gift-code redeeming, account deletion, and the "Unlock everything" screen |
| Admin page | `admin.html` | Your dashboard: stats, all families, give or remove free access, pre-approve emails, create gift codes, activity log |

Only parents have accounts. Children never sign in and never give an email. The cloud stores the parent's email plus the children's nicknames and game progress.

## Switching it on (about 20 minutes)

1. **Create a Supabase project.** Go to supabase.com, sign up, and create a free project. Choose a region near your players (for example London).
2. **Create the tables.** In the project, open **SQL Editor**, then **New query**. Paste in everything from `supabase/schema.sql` and press **Run**.
3. **Make sign-in emails show a code.** Go to **Authentication**, then **Emails** (or **Email Templates**), then **Magic Link**. Make sure the email includes `{{ .Token }}` (the code), for example: `Your Future Founders sign-in code is {{ .Token }}`. Do the same in the **Confirm signup** template. A code works better than a link inside an installed iPhone app.
4. **Allow your website.** Go to **Authentication**, then **URL Configuration**. Set the Site URL to `https://samirbeg13.github.io/future-founders/`.
5. **Copy two values into `config.js`.** Go to **Project Settings**, then **API**. Copy the Project URL into `supabaseUrl` and the `anon` `public` key into `supabaseAnonKey`. The anon key is designed to be public. Never put the `service_role` key anywhere in the app.
6. **Turn on accounts.** In `config.js`, set `accounts: true` and leave `paywall: false`. Families can now sign in and sync, and everything stays free.
7. **Make yourself admin.** Open the game, go to the Family area, and sign in with your email. Then run this in the SQL editor, using your own email:
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'your@email.com';
   ```
   Then open `https://samirbeg13.github.io/future-founders/admin.html` and sign in with the same email.
8. **Later, turn on the paywall.** Set `paywall: true` once payments are ready. The free plan is set in `config.js` under `free`.

## Find a friend (in-app friend codes)

Lets players who already use the app add each other inside the app with a friend code such as `K7Q2-M9XD`, instead of sending a link. It works on its own: family accounts and the paywall can stay off.

1. Do steps 1, 4 and 5 above (create the Supabase project, allow your website, copy the Project URL and anon key into `config.js`).
2. In **SQL Editor**, run `supabase/schema.sql`, then `supabase/friends.sql`, then `supabase/duels.sql` (duels delivered inside the app).
3. Go to **Authentication**, then **Sign In / Providers**, and switch on **Allow anonymous sign-ins**. Each device then gets a private, anonymous login: no email or password.
4. In `config.js`, set `friendsFinder: true`.

How it keeps children safe:
- There is no search by name and no list of players. A player can only be found with the code they gave out.
- A request must be accepted. By default a grown-up types the Family PIN to approve each new friend (Family area, "A grown-up approves new friends").
- Only friends see each other's scores. No chat and no free text.
- Look-ups are limited to 30 an hour and requests to 20 a day per device. Supabase also limits anonymous sign-ins per IP address.
- Grown-ups can switch it off in the Family area ("Find a friend by code").

Local test without Supabase: open `http://localhost:8765/index.html?ffmock`. Make two players on the device, open Friends as each, and add one by the other's code.

## Giving free access

| Way | Best for | How |
|---|---|---|
| **By email** (admin page, "Free access by email") | Friends, family, beta testers | Type their email and choose how long. If they haven't signed up yet, it waits and starts when they do. |
| **Per family** (admin page, "Families") | Someone already signed up | Find them, tap "Give free access", choose how long. "Remove access" undoes it. |
| **Gift codes** (admin page, "Gift codes") | Groups, schools, giveaways | Create a code (for example `TESTERS2027`), choose how long it gives and how many families can use it. Parents type it in Family area, then Family account, then Redeem. |

Durations: 1 month, 3 months, 6 months, 1 year or forever. Codes add their time on top of any free time already left. Every admin action is recorded in "Activity".

## Testing it on a computer without Supabase

Run a local web server in this folder (for example `python3 -m http.server 8765`), then open:
- Game: `http://localhost:8765/index.html?ffmock`
- Admin: `http://localhost:8765/admin.html?ffmock`

This uses a pretend backend stored in the browser. Any email works, the code is always `123456`, and `admin@test.com` is an admin. It only works on localhost.

## Still to do before charging

- **Payments.** On the App Store and Google Play, subscriptions must go through Apple and Google in-app purchase (RevenueCat makes this easier). A small server function then sets `plan = 'paid'` in the `entitlements` table. On the web you can use a Stripe payment link (`buyUrl` in `config.js`) with the same kind of function.
- **Privacy policy and terms.** These must say what's stored (the parent's email and the children's nicknames and progress), where it's stored, and how to delete it. In-app deletion is already built in: Family area, Family account, Delete account.
- **Email sending.** Done: sign-in codes are sent by Resend from noreply@kitelightstudios.com (domain kitelightstudios.com, bought at GoDaddy, records added automatically). Supabase connects to it under Authentication, then Emails, then SMTP (host smtp.resend.com, port 465, user resend, password = a Resend API key with sending access). Questions from parents go to kitelightstudios@gmail.com. Keep the domain on auto-renew.
