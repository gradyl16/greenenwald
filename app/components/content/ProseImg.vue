<template>
  <img
    :src="src"
    :alt="alt"
    :width="width"
    :height="height"
    loading="lazy"
    decoding="async"
    class="mx-auto my-6 h-auto max-w-full rounded-xl border border-ctp-surface0"
  />
</template>

<script setup lang="ts">
defineProps<{
  src: string;
  alt?: string;
  width?: string | number;
  height?: string | number;
}>();
</script>
