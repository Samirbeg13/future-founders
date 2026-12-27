/* Future Founders settings for accounts and paid access.
   Everything is OFF while we test. See ACCOUNTS.md for how to switch it on. */
window.FF_CONFIG = {
  // Shown on privacy.html. Fill these in before the public launch.
  owner: 'Kitelight Studios',
  contact: 'kitelightstudios@gmail.com',   // where parents send questions (a real inbox)
  mailFrom: 'noreply@kitelightstudios.com', // sign-in codes come from here (send-only: replies are not read)

  accounts: false,   // true = show "Sign in" in the Family area and sync progress to the cloud
  paywall: false,    // true = lock content outside the free plan for families without access
  friendsFinder: true,  // true = "Find a friend" by friend code in the Friends tab (needs supabase/friends.sql; see ACCOUNTS.md)

  // From Supabase: Project Settings > API Keys (publishable key) and Data API (Project URL). Both are safe to publish.
  supabaseUrl: 'https://bcqbxjiyasahyxrozgrf.supabase.co',
  supabaseAnonKey: 'sb_publishable_V8veHhy3_cUEctgTfOGuKQ_TpJHaO2O',

  // What the free plan includes when the paywall is on
  free: {
    stages: [1],          // Stage 1 (Foundation) in every subject
    tasteLessons: 1,      // plus the first lesson of every other stage, as a taster
    juniorPerSubject: 2,  // Junior Club: first 2 games in each subject
    proTrack: false       // Case Lab, Maths Sprint and Reef Builder
  },

  // Optional: a payment page for parents (for example a Stripe payment link). Leave '' to hide the button.
  buyUrl: '',
  price: '£4.99 a month or £39.99 a year'
};
