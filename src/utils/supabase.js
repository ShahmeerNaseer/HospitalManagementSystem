import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error(
    "[supabase.js] Missing Supabase env vars. " +
    `VITE_SUPABASE_URL=${supabaseUrl ? "set" : "MISSING"}, ` +
    `VITE_SUPABASE_PUBLISHABLE_KEY=${supabaseKey ? "set" : "MISSING"}. ` +
    "Check your .env file (must be in the project root, vars must start with VITE_) " +
    "and restart your dev server after editing it."
  );
}

export const supabase = createClient(
  supabaseUrl || "https://placeholder.supabase.co",
  supabaseKey || "placeholder-key"
);