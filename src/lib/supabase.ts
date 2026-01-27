import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('Supabase URL:', import.meta.env.PUBLIC_SUPABASE_URL);
    console.error('Supabase Key:', import.meta.env.PUBLIC_SUPABASE_ANON_KEY);
    throw new Error('Missing Supabase environment variables. Make sure PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY are set in .env');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true
    }
});

// Server-side client for API routes
export const supabaseServer = createClient(supabaseUrl, supabaseAnonKey);