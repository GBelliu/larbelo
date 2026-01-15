import { supabase } from '../lib/supabase'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('app:mounted', async () => {
    const { data } = await supabase.auth.getSession()
    if (data.session && data.session.user) {
      const router = useRouter()
      router.push('/home')
    }
  })
})
