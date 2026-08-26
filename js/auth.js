const SUPABASE_URL = 'https://wjagjijygkrumlrvmhrc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_9llxczAjFPQegsjkQumjSg_FXFcS1pe';

const { createClient } = supabase;
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);
const DEMO_EMAIL = 'onehanddev01@gmail.com';
const DEMO_PASSWORD = 'purin123';

function getDemoUser() {
  return localStorage.getItem('imageops_demo_user') === DEMO_EMAIL
    ? { id: 'demo-onehanddev01', email: DEMO_EMAIL, is_demo: true }
    : null;
}

async function imageOpsLogin(email, password) {
  if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
    localStorage.setItem('imageops_demo_user', DEMO_EMAIL);
    localStorage.setItem('imageops_plan', 'pro');
    return { user: getDemoUser(), error: null };
  }
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (!error) return { user: data.user, error: null };
  const { error: signUpError } = await sb.auth.signUp({ email, password });
  return signUpError ? { user: null, error: signUpError.message } : { user: data.user, error: null };
}

async function imageOpsCurrentUser() {
  return getDemoUser() || (await sb.auth.getUser()).data.user;
}

async function checkProStatus() {
  const demoUser = getDemoUser();
  if (demoUser) return true;
  const { data: { user } } = await sb.auth.getUser();
  if (!user) return false;
  const { data } = await sb
    .from('profiles')
    .select('is_pro')
    .eq('id', user.id)
    .single();
  return data?.is_pro ?? false;
}

window.supabaseClient = sb;
window.checkProStatus = checkProStatus;
window.imageOpsLogin = imageOpsLogin;
window.imageOpsCurrentUser = imageOpsCurrentUser;
