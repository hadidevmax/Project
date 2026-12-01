
import { createClient } from
  'https://esm.sh/@supabase/supabase-js@2'

const SUPABASE_URL = 'https://tbenjgnlearitlpqqnmk.supabase.co/rest/v1/'
const SUPABASE_KEY = 'sb_publishable_0JEak0hm7KaUvKA_2a25nA_lfRN7TnF'

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
)

