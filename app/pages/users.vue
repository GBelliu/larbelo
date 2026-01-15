<template>
  <div class="flex min-h-screen items-center justify-center bg-blue-100">
    <div class="bg-white p-8 rounded shadow-md w-full max-w-2xl">
      <h1 class="text-3xl font-bold mb-6">Usuários</h1>
      
      <div v-if="loading" class="text-center">
        <p>Carregando usuários...</p>
      </div>

      <div v-else-if="users && users.length > 0">
        <table class="w-full border-collapse border border-gray-300">
          <thead>
            <tr class="bg-gray-200">
              <th class="border border-gray-300 p-3 text-left">Email</th>
              <th class="border border-gray-300 p-3 text-left">UID</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id" class="hover:bg-gray-100">
              <td class="border border-gray-300 p-3">{{ user.email }}</td>
              <td class="border border-gray-300 p-3">{{ user.id }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div v-else class="text-center text-gray-500">
        <p>Nenhum usuário encontrado.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase'

const users = ref<any[]>([])
const loading = ref(true)

definePageMeta({
  middleware: 'auth',
})

onMounted(async () => {
  try {
    // Buscar da tabela users (que deve sincronizar com auth.users via trigger)
    const { data, error } = await supabase
      .from('users')
      .select('id, email')
      .limit(100)
    
    if (error) {
      console.error('Erro ao buscar usuários:', error)
      users.value = []
    } else {
      users.value = data || []
    }
  } catch (err) {
    console.error('Erro:', err)
    users.value = []
  } finally {
    loading.value = false
  }
})
</script>
