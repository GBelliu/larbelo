<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-100">
    <div class="bg-white p-8 rounded shadow-md w-96 text-center">
      <h1 class="text-2xl font-bold mb-4">Bem-vindo!</h1>
      <p class="mb-6">Redirecionando para o login...</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { navigateTo } from '#app'

onMounted(() => {
  navigateTo('/login')
})
</script>
