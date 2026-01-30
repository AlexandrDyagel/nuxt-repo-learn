<script setup lang="ts" xmlns="http://www.w3.org/1999/html">

import type Post from "../../interfaces/Post";

useHead({
  title: 'Посты',
})

const {getPosts, deletePost} = usePost()

const posts = await getPosts()

const delPost = async (post: Post) => {
  await deletePost(post)

  // Перезагрузка с сервера постов (при пагинации все хорошо перестроится)
  // await refreshPosts()

  // Обновление на клиенте
  //posts.value = posts?.value?.filter(post => post.id !== postId)

  // Когда что-то загрузить по КНОПКЕ, допустим коменты, чтобы сразу не загружались данные, используем надстройку {immediate: false} у useFetch
  //await executePosts()

  // на pending вешается лоадер
};

</script>

<template>
  <div class="mx-auto w-1/2 pt-4">
    <NuxtLink :to="{name: 'posts-create'}">
      <div
          class="text-white bg-sky-600 px-4 py-2 cursor-pointer border-1 border-gray-800 mb-4 inline-block hover:bg-sky-700 active:bg-sky-800">
        Создать пост
      </div>
    </NuxtLink>
    <div>
      <div v-for="post in posts" :key="post.id">
        <div class="bg-white w-full border border-1 border-gray-200 p-4 mb-4">
          <NuxtLink :to="{name: 'posts-id', params: {id: post.id}}">
            <div class="mb-4">
              <p class="text-xs text-gray-500">id: {{ post.id }}</p>
              <h3 class="text-lg text-gray-700">{{ post.title }}</h3>
              <p class="text-xs text-gray-500">{{ post.content }}</p>
            </div>
          </NuxtLink>
          <div class="flex flex-row gap-2">
            <div>
              <NuxtLink :to="{name: 'posts-id-edit', params: {id: post.id}}">Редактировать</NuxtLink>
            </div>
            <div>
              <a @click.prevent="delPost(post)" href="#" class="text-red-600">Удалить</a>
            </div>
          </div>
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>

</style>