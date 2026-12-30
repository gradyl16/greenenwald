<template>
  <h3
    :id="id"
    class="group scroll-mt-6 text-ctp-mauve sm:text-xl text-lg font-semibold mb-4"
  >
    <slot />
    <BaseHeadingAnchor v-if="id" :id="id" />
  </h3>
</template>

<script setup lang="ts">
defineProps<{ id?: string }>();
</script>
