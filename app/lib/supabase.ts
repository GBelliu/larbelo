import { createClient } from '@supabase/supabase-js'

// Substitua pelos valores do seu projeto Supabase
const supabaseUrl = 'https://bunwbjiqccxlyufngdkk.supabase.co'
const supabaseKey = 'sb_publishable_L8Ou90vcUCn-gpP7IaVcsg_kuXh8x9b'

export const supabase = createClient(supabaseUrl, supabaseKey)
