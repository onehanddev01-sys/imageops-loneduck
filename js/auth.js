const SUPABASE_URL = 'https://wjagjijygkrumlrvmhrc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_9llxczAjFPQegsjkQumjSg_FXFcS1pe';

const { createClient } = supabase;
const sb = createClient(SUPABASE_URL, SUPABASE_KEY);

async function checkProStatus() {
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
