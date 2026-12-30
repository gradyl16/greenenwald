<template>
  <ul v-if="tags?.length" aria-label="Tags" class="flex flex-wrap gap-1.5">
    <li v-for="tag in tags" :key="tag">
      <BasePill
        :to="linked ? `/blog?tag=${encodeURIComponent(tag)}` : undefined"
      >
        #{{ tag }}
      </BasePill>
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{ tags?: string[]; linked?: boolean }>();
</script>
