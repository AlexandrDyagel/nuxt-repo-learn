<script setup lang="ts">
const menuItems = [
  {
    id: 1,
    name: 'Главная',
    link: '/',
  },
  {
    id: 2,
    name: 'Посты',
    link: '/posts',
  },
  {
    id: 3,
    name: 'Контакты',
    link: '/contacts',
  },
  {
    id: 4,
    name: 'О нас',
    link: '/about',
  },
]
</script>

<template>
  <div class="bg-gray-200 w-full">
    <ul class="flex flex-row items-center justify-center">
      <NuxtLink v-for="menuItem in menuItems" :to="menuItem.link">
        <li  :key="menuItem.id" class="px-4 py-2 hover:bg-gray-400 cursor-pointer">
          {{ menuItem.name }}
        </li>
      </NuxtLink>
    </ul>
  </div>
  <div>
    <slot/>
  </div>
</template>

<style scoped>

</style>