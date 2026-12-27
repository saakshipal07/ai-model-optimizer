import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPERBASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPERBASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables. Check .env.local");
}

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);