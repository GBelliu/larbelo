<template>
  <div>
    <NavBar v-if="isAuthenticated" />
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { supabase } from "./lib/supabase";

const isAuthenticated = ref(false);

onMounted(async () => {
  const { data } = await supabase.auth.getSession();
  isAuthenticated.value = !!(data.session && data.session.user);

  // Monitorar mudanças de autenticação em tempo real
  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((event, session) => {
    isAuthenticated.value = !!(session && session.user);
  });
});
</script>
