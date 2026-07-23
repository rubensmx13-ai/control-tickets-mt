import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://njkgiruraeopgadeyyoq.supabase.co";
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_cB9qQjJvgMPduO1Y5VLuNQ_Ms6sXqk3";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Atención: Las variables de entorno de Supabase no están configuradas en .env.local"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);