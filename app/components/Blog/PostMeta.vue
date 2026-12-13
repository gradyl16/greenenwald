<template>
  <div class="mt-3 flex flex-col items-center gap-3 text-sm">
    <p
      class="flex flex-wrap items-center justify-center gap-x-2 text-ctp-subtext0"
    >
      <time :datetime="post.date">{{ formatDate(post.date) }}</time>
      <span aria-hidden="true">·</span>
      <span>{{ post.readingTime }} min read</span>
      <BlogDraftBadge v-if="post.draft" />
    </p>
    <ul
      v-if="post.tags?.length"
      class="flex flex-wrap justify-center gap-2"
      aria-label="Tags"
    >
      <li v-for="tag in post.tags" :key="tag">
        <NuxtLink
          :to="{ path: '/blog', query: { tag } }"
          class="block rounded-full bg-ctp-surface0 px-2.5 py-0.5 text-xs text-ctp-subtext1 transition-colors duration-300 hover:bg-ctp-surface1 hover:text-ctp-text"
        >
          #{{ tag }}
        </NuxtLink>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  post: {
    date: string;
    readingTime?: number;
    draft?: boolean;
    tags?: string[];
  };
}>();
</script>
