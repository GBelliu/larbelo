<template>
  <div class="flex min-h-screen items-center justify-center bg-green-100">
    <div class="bg-white p-8 rounded shadow-md w-96 text-center">
      <h1 class="text-3xl font-bold mb-4">Perfil do Usuário</h1>
      <div v-if="user">
        <p><strong>Nome:</strong> {{ user.user_metadata?.name || 'Não informado' }}</p>
        <p><strong>Email:</strong> {{ user.email }}</p>
      </div>
      <div v-else>
        <p>Carregando informações do usuário...</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase'

const user = ref<any>(null)

onMounted(async () => {
  const { data } = await supabase.auth.getUser()
  user.value = data.user
})
</script>
