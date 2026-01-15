<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-100">
    <form class="bg-white p-8 rounded shadow-md w-80" @submit.prevent="handleLogin">
      <h2 class="text-2xl font-bold mb-6 text-center">Login</h2>
      <div class="mb-4">
        <label class="block text-gray-700 mb-2" for="email">Email</label>
        <input v-model="email" id="email" type="email" required class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
      </div>
      <div class="mb-6">
        <label class="block text-gray-700 mb-2" for="password">Senha</label>
        <input v-model="password" id="password" type="password" required class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
      </div>
      <div v-if="errorMsg" class="text-red-500 text-sm mb-4 text-center">{{ errorMsg }}</div>
      <button type="submit" :disabled="loading" class="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition disabled:opacity-50">
        <span v-if="loading">Entrando...</span>
        <span v-else>Entrar</span>
      </button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { supabase } from '../lib/supabase'
import { navigateTo } from '#app'

const email = ref('')
const password = ref('')
const errorMsg = ref('')
const loading = ref(false)

async function handleLogin() {
  errorMsg.value = ''
  loading.value = true
  const { error } = await supabase.auth.signInWithPassword({
    email: email.value,
    password: password.value
  })
  loading.value = false
  if (error) {
    errorMsg.value = error.message
  } else {
    await navigateTo('/home')
  }
}
</script>
