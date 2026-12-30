<template>
  <BaseCard :to="post.path">
    <BaseCardTitle size="lg">{{ post.title }}</BaseCardTitle>
    <p class="mt-1 mb-3 flex items-center gap-2 text-xs text-ctp-peach">
      <time :datetime="post.date">{{ formatDate(post.date) }}</time>
      <BasePill v-if="post.draft" warning>Draft</BasePill>
    </p>
    <hr class="border-ctp-surface0" />
    <ProseP class="mt-4 text-sm">{{ post.description }}</ProseP>
    <ul v-if="post.tags?.length" class="mt-auto flex flex-wrap gap-1.5 pt-2">
      <li v-for="tag in post.tags" :key="tag">
        <BasePill>#{{ tag }}</BasePill>
      </li>
    </ul>
  </BaseCard>
</template>

<script setup lang="ts">
defineProps<{ post: PostSummary }>();
</script>
