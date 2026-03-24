import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://ejksgrjgwpvopixmnxty.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVqa3Nncmpnd3B2b3BpeG1ueHR5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQyNzc4MTcsImV4cCI6MjA4OTg1MzgxN30.tfcSmnO9IvCzB7nuWAUGviUzYirXIqFl29e39BqYK8I';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
