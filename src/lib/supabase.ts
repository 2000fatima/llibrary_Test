import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://cognqqelowgawufnkmnb.supabase.co';
const supabaseKey = 'sb_publishable_QHq4lzTrLsCmvVvDfjcO_A__jkUHFHq';

export const supabase = createClient(supabaseUrl, supabaseKey);
