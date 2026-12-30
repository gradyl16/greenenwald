<template>
  <div
    v-if="tags.length"
    role="group"
    aria-label="Filter posts by tag"
    class="flex flex-wrap gap-2"
  >
    <BasePill
      v-for="option in [null, ...tags]"
      :key="option ?? 'all'"
      :pressed="model === option"
      @click="model = option"
    >
      {{ option ? `#${option}` : "All" }}
    </BasePill>
  </div>
</template>

<script setup lang="ts">
defineProps<{ tags: string[] }>();

const model = defineModel<string | null>({ required: true });
</script>
