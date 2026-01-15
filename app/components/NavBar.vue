<template>
  <div>
    <nav class="bg-blue-600 p-4 text-white">
      <div class="container mx-auto flex justify-between items-center">
        <div class="text-lg font-bold">Larbelo</div>
        <div>
          <NuxtLink to="/home" class="mr-4 hover:underline">Home</NuxtLink>
          <NuxtLink to="/profile" class="mr-4 hover:underline">Perfil</NuxtLink>
          <NuxtLink to="/tasks" class="mr-4 hover:underline">Tasks</NuxtLink>
          <NuxtLink to="/users" class="hover:underline">Usuários</NuxtLink>
        </div>
      </div>
    </nav>
  </div>
</template>

<script setup>
// ...existing code...
</script>

<style lang="scss" scoped>

</style>