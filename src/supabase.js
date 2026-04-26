import { createClient } from '@supabase/supabase-js'

// BandStack Supabase connection (read-only public access)
const supabaseUrl = 'https://ytnbwonvwcyenugkztnx.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl0bmJ3b252d2N5ZW51Z2t6dG54Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU2ODkzNDQsImV4cCI6MjA5MTI2NTM0NH0.jH9bxDkpWql1Wj3uoy8TDigpVn5yT7A64qJWS8t4RE0' // Replace with actual key



export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// GridRocked band ID (hard-coded for now)
export const BAND_ID = 'b25e6258-dbe5-4ef1-bf2b-214c1d91de85'
