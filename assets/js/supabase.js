// Supabase CDN version - no build tool required
const SUPABASE_URL = 'https://supabase.polmarkai.pro'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsImlhdCI6MTc5NjA3MjY1NiwiZXhwIjoyMTExNDMyNjU2LCJyb2xlIjoiYW5vbiJ9.fJDO39AqUrti5xS-L9ryFg0fuZAR8NPCzg7D43ADcZ8'

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  console.warn("Supabase credentials are missing!")
}

// Use the global supabase object loaded via CDN script tag
const { createClient } = supabase
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

export { supabaseClient as supabase }
