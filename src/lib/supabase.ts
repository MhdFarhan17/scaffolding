import { createClient } from '@supabase/supabase-js';

// We use placeholders if env vars are missing so the build doesn't immediately crash,
// but users will need to add their own credentials for the app to function properly.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder-project.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const supabase = createClient(supabaseUrl, supabaseKey);
