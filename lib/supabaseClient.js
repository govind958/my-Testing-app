// lib/supabaseClient.js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// 👇 Debug: check if env vars are loaded
console.log("✅ Supabase URL:", supabaseUrl);
console.log("✅ Supabase Anon Key starts with:", supabaseAnonKey?.substring(0, 8));

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
