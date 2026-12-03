import { createClient } from "@supabase/supabase-js";

export const SUPABASE_URL = "https://imyycnivqgyesfmansvx.supabase.co";
export const SUPABASE_ANON_KEY =
  "sb_publishable_bdtwJxILGY_faWX636qitg_6-CH1noR";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});

export const SUPABASE_DASHBOARD_URL = `https://supabase.com/dashboard/project/imyycnivqgyesfmansvx`;
