// Supabase Configuration
// REPLACE THESE WITH YOUR ACTUAL SUPABASE PROJECT URL AND ANON KEY
const SUPABASE_URL = 'https://zhxttnmauyvmxnoclirq.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_WLLwDSUWk2LuNQG8hb8s1Q_Ay1yv1z-';

let supabaseClient = null;
if (window.supabase) {
  supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
}

// Fallback arrays if connection fails or before setting keys
let skills = [];

async function fetchData(table) {
  if (!supabaseClient) {
    console.warn('Supabase client not initialized.');
    return [];
  }

  try {
    const { data, error } = await supabaseClient.from(table).select('*');
    if (error) {
      console.error(`Error fetching ${table}:`, error);
      return [];
    }
    return data || [];
  } catch (err) {
    console.error(`Exception fetching ${table}:`, err);
    return [];
  }
}
