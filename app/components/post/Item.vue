<script setup lang="ts">
const props = defineProps<{
  post: {
    id: number;
    title: string;
    content: string;
  }
}>();
</script>

<template>
  <div class="bg-white w-full border border-1 border-gray-200 p-4 mb-4">
    <p class="text-xs text-gray-500">id: {{post.id}}</p>
    <h3 class="text-lg text-gray-700">{{ post.title }}</h3>
    <p class="text-xs text-gray-500">{{ post.content }}</p>
  </div>
</template>

<style scoped>

</style>