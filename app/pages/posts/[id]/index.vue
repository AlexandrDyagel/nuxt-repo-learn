<script setup lang="ts">

const {getPost} = usePost()

const post = await getPost()

useHead({
  title: post.value.title,
})
</script>

<template>
  <div class="mx-auto w-1/2 pt-4">
    <NuxtLink :to="{name: 'posts'}">
      <div
          class="text-white bg-sky-600 px-4 py-2 cursor-pointer border-1 border-gray-800 mb-4 inline-block hover:bg-sky-700 active:bg-sky-800">
        Назад
      </div>
    </NuxtLink>
      <div class="bg-white w-full border border-1 border-gray-200 p-4 mb-4">
        <p class="text-xs text-gray-500">id: {{post.id}}</p>
        <h3 class="text-lg text-gray-700">{{ post.title }}</h3>
        <p class="text-xs text-gray-500">{{ post.content }}</p>
      </div>
    </div>
</template>

<style scoped>

</style>