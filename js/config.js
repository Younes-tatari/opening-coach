// Site configuration. See DEPLOY.md.
//
// Leave supabaseUrl empty to run the app locally WITHOUT accounts (everything stays in this browser).
// Fill both values in to turn on sign-up/login, cloud sync and the admin dashboard.
// The "anon"/"publishable" key is meant to be public: your data is protected by the database
// row-level-security rules in supabase/schema.sql, not by hiding this key.
// NEVER put the "service_role"/"secret" key here.
export const CONFIG = {
  supabaseUrl: '',          // e.g. 'https://abcdefghijkl.supabase.co'
  supabaseAnonKey: '',      // Supabase -> Project Settings -> API Keys -> anon / publishable key

  // Pages (routes) that only premium users can open. Empty = everything is free.
  // Example for later: ['play', 'explorer']
  premiumRoutes: [],

  siteName: 'Opening Coach',
  // Link to the Android APK, shown in Settings -> Get the app. e.g.
  // 'https://github.com/YOUR-NAME/opening-coach/releases/latest/download/opening-coach.apk'
  androidApkUrl: '',
  contactEmail: '',         // shown on the login page for questions / data deletion requests (optional)
};

export const cloudEnabled = () => !!(CONFIG.supabaseUrl && CONFIG.supabaseAnonKey);
