import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://pjtmpxmmfplnblkldwab.supabase.co';
// Use the project's active legacy anon key for compatibility with older clients.
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBqdG1weG1tZnBsbmJsa2xkd2FiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTg3MTU5MDEsImV4cCI6MjExNDI5MTkwMX0.mmW1DJx7GPdr6f4PG8kMc_7PmSvihz3m_oUCdIZ82rU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true }
});
