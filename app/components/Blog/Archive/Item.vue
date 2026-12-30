<template>
  <BaseLink
    :to="post.path"
    class="group flex flex-col gap-x-4 gap-y-1 rounded-lg px-2 py-3 transition hover:bg-ctp-surface0/40 sm:flex-row sm:items-center"
  >
    <time
      :datetime="post.date"
      class="shrink-0 text-xs text-ctp-peach sm:w-14 sm:text-sm"
    >
      {{ formatDay(post.date) }}
    </time>
    <span class="flex items-center gap-2">
      <BaseCardTitle as="span" size="sm">{{ post.title }}</BaseCardTitle>
      <BasePill v-if="post.draft" warning>Draft</BasePill>
    </span>
    <BlogTagList :tags="post.tags" class="sm:ms-auto sm:justify-end" />
  </BaseLink>
</template>

<script setup lang="ts">
defineProps<{ post: PostSummary }>();
</script>
