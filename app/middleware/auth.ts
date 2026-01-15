import { supabase } from '../lib/supabase'

export default defineNuxtRouteMiddleware(async (to, from) => {
  const { data } = await supabase.auth.getSession()
  if (!data.session || !data.session.user) {
    return navigateTo('/')
  }
})
