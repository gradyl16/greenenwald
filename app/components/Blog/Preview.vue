<template>
  <NuxtLink :to="post.path" class="block group h-full">
    <BaseCard class="h-full flex flex-col">
      <ProseH3
        class="!text-ctp-mauve group-hover:!text-ctp-pink transition-colors duration-300"
      >
        {{ post.title }}
      </ProseH3>
      <p class="-mt-3 mb-3 flex items-center gap-2 text-xs">
        <time :datetime="post.date" class="text-ctp-peach">
          {{ formatDate(post.date) }}
        </time>
        <BlogDraftBadge v-if="post.draft" />
      </p>
      <div class="h-px bg-ctp-surface0" />
      <ProseP class="mt-4 text-sm">{{ post.description }}</ProseP>
      <ul v-if="post.tags?.length" class="mt-auto flex flex-wrap gap-1.5 pt-2">
        <li
          v-for="tag in post.tags"
          :key="tag"
          class="rounded-full bg-ctp-surface0 px-2 py-0.5 text-xs text-ctp-subtext0"
        >
          #{{ tag }}
        </li>
      </ul>
    </BaseCard>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { BlogCollectionItem } from "@nuxt/content";

defineProps<{
  post: Pick<
    BlogCollectionItem,
    "path" | "title" | "description" | "date" | "tags" | "draft"
  >;
}>();
</script>
