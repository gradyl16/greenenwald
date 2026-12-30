<template>
  <BaseCard :to="post.path" compact :class="newer && 'text-end sm:col-start-2'">
    <span
      :class="[
        'flex items-center gap-1 text-xs text-ctp-overlay1',
        newer && 'flex-row-reverse',
      ]"
    >
      <Icon
        :name="newer ? 'lucide:arrow-right' : 'lucide:arrow-left'"
        class="size-3.5"
      />
      {{ newer ? "Newer" : "Older" }}
    </span>
    <BaseCardTitle as="span" size="sm" class="mt-1">
      {{ post.title }}
    </BaseCardTitle>
  </BaseCard>
</template>

<script setup lang="ts">
defineProps<{ post: Pick<PostSummary, "path" | "title">; newer?: boolean }>();
</script>
