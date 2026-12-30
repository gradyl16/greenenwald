<template>
  <h2
    :id="id"
    class="group scroll-mt-6 max-sm:not-first:mt-8 mb-4 text-ctp-peach sm:text-4xl text-2xl font-semibold"
  >
    <slot />
    <BaseHeadingAnchor v-if="id" :id="id" />
  </h2>
</template>

<script setup lang="ts">
defineProps<{ id?: string }>();
</script>
