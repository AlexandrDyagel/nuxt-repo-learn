<script setup lang="ts">
useHead({
  title: 'Редактирование поста',
})

const {getPost, updatePost} = usePost()
const post = await getPost()

</script>

<template>
  <div class="mx-auto w-1/2 pt-4">
    <NuxtLink :to="{name: 'posts'}">
      <div
          class="text-white bg-sky-600 px-4 py-2 cursor-pointer border-1 border-gray-800 mb-4 inline-block hover:bg-sky-700 active:bg-sky-800">
        Назад
      </div>
    </NuxtLink>
    <div v-if="post">
      <div class="mb-4">
        <input type="text" v-model="post.title" placeholder="Название"
               class="w-full border border-1 border-gray-200 p-4 focus:outline-gray-400"/>
      </div>
      <div class="mb-4">
        <textarea v-model="post.content" placeholder="Контент"
                  class="w-full border border-1 border-gray-200 p-4 focus:outline-gray-400"></textarea>
      </div>
      <a @click.prevent="updatePost" href="#"
         class="text-white bg-emerald-600 px-4 py-2 cursor-pointer border-1 border-gray-800 mb-4 inline-block hover:bg-emerald-700 active:bg-emerald-800">
        Сохранить
      </a>
    </div>
  </div>
</template>

<style scoped>

</style>