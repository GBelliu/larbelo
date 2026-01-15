<template>
  <div class="flex min-h-screen items-center justify-center bg-green-100">
    <div class="bg-white p-8 rounded shadow-md w-96 text-center">
      <h1 class="text-3xl font-bold mb-4">Bem-vindo à Home!</h1>
      <p class="mb-6">Você está autenticado.</p>
      <button @click="logout" class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Sair</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { supabase } from '../lib/supabase'

definePageMeta({
  middleware: 'auth',
})

const router = useRouter()

async function logout() {
  await supabase.auth.signOut()
  router.push('/')
}
</script>
