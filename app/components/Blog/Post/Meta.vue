<template>
  <div class="mt-3 flex flex-col items-center gap-3 text-sm">
    <p
      class="flex flex-wrap items-center justify-center gap-x-2 text-ctp-subtext0"
    >
      <time :datetime="post.date">{{ formatDate(post.date) }}</time>
      <template v-if="post.updated">
        <span aria-hidden="true">·</span>
        <span>
          Updated
          <time :datetime="post.updated">{{ formatDate(post.updated) }}</time>
        </span>
      </template>
      <span aria-hidden="true">·</span>
      <span>{{ post.readingTime }} min read</span>
      <BasePill v-if="post.draft" warning>Draft</BasePill>
    </p>
    <BlogTagList :tags="post.tags" linked class="justify-center" />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  post: {
    date: string;
    updated?: string;
    readingTime?: number;
    draft?: boolean;
    tags?: string[];
  };
}>();
</script>
