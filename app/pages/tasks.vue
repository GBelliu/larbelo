<template>
  <div class="flex min-h-screen bg-gray-100 p-4">
    <div class="w-full max-w-4xl mx-auto">
      <h1 class="text-3xl font-bold mb-6">Tasks</h1>

      <!-- Formulário -->
      <div class="bg-white p-6 rounded shadow-md mb-6">
        <h2 class="text-xl font-bold mb-4">Nova Task</h2>
        
        <form @submit.prevent="createTask" class="space-y-4">
          <div>
            <label class="block text-sm font-medium mb-2">Nome</label>
            <input
              v-model="form.name"
              type="text"
              placeholder="Digite o nome da task"
              class="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label class="block text-sm font-medium mb-2">Descrição</label>
            <textarea
              v-model="form.description"
              placeholder="Digite a descrição da task"
              class="w-full border border-gray-300 p-2 rounded focus:outline-none focus:border-blue-500 h-24"
            ></textarea>
          </div>

          <button
            type="submit"
            :disabled="loading"
            class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          >
            {{ loading ? 'Criando...' : 'Criar Task' }}
          </button>
        </form>
      </div>

      <!-- Listagem -->
      <div class="bg-white p-6 rounded shadow-md">
        <h2 class="text-xl font-bold mb-4">Tasks</h2>

        <div v-if="loadingTasks" class="text-center py-8">
          <p class="text-gray-600">Carregando tasks...</p>
        </div>

        <div v-else-if="tasks && tasks.length > 0" class="overflow-x-auto">
          <table class="w-full border-collapse">
            <thead>
              <tr class="bg-gray-200 border-b border-gray-300">
                <th class="p-3 text-left">Nome</th>
                <th class="p-3 text-left">Descrição</th>
                <th class="p-3 text-left">Criada em</th>
                <th class="p-3 text-left">Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="task in tasks" :key="task.id" class="border-b border-gray-300 hover:bg-gray-50">
                <td class="p-3 font-medium">{{ task.name }}</td>
                <td class="p-3">{{ task.description || '-' }}</td>
                <td class="p-3 text-sm text-gray-600">{{ formatDate(task.created_at) }}</td>
                <td class="p-3">
                  <button
                    @click="deleteTask(task.id)"
                    class="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                  >
                    Deletar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div v-else class="text-center py-8 text-gray-500">
          <p>Nenhuma task encontrada. Crie uma nova!</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase'

const form = ref({
  name: '',
  description: ''
})

const tasks = ref<any[]>([])
const loading = ref(false)
const loadingTasks = ref(true)

definePageMeta({
  middleware: 'auth',
})

onMounted(async () => {
  await fetchTasks()
})

async function fetchTasks() {
  try {
    loadingTasks.value = true
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Erro ao buscar tasks:', error)
      tasks.value = []
    } else {
      tasks.value = data || []
    }
  } catch (err) {
    console.error('Erro:', err)
    tasks.value = []
  } finally {
    loadingTasks.value = false
  }
}

async function createTask() {
  if (!form.value.name.trim()) {
    alert('Por favor, digite o nome da task')
    return
  }

  try {
    loading.value = true
    const { data, error } = await supabase
      .from('tasks')
      .insert([
        {
          name: form.value.name,
          description: form.value.description
        }
      ])
      .select()
    
    if (error) {
      console.error('Erro ao criar task:', error)
      alert('Erro ao criar task')
    } else {
      form.value.name = ''
      form.value.description = ''
      await fetchTasks()
    }
  } catch (err) {
    console.error('Erro:', err)
    alert('Erro ao criar task')
  } finally {
    loading.value = false
  }
}

async function deleteTask(id: string) {
  if (!confirm('Tem certeza que deseja deletar esta task?')) {
    return
  }

  try {
    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Erro ao deletar task:', error)
      alert('Erro ao deletar task')
    } else {
      await fetchTasks()
    }
  } catch (err) {
    console.error('Erro:', err)
    alert('Erro ao deletar task')
  }
}

function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString('pt-BR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>
