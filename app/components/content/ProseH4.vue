<template>
  <h4
    :id="id"
    class="group scroll-mt-6 text-ctp-sky sm:text-lg text-base font-semibold my-4"
  >
    <slot />
    <BaseHeadingAnchor v-if="id" :id="id" />
  </h4>
</template>

<script setup lang="ts">
defineProps<{ id?: string }>();
</script>
