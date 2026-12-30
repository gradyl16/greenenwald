<template>
  <ul
    :class="[
      'grid grid-cols-1 gap-4 sm:grid-cols-2',
      wide ? 'md:grid-cols-3 lg:grid-cols-4' : 'lg:grid-cols-3',
    ]"
  >
    <li v-for="post in posts" :key="post.path">
      <BlogPreview :post="post" />
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{ posts: PostSummary[]; wide?: boolean }>();
</script>
