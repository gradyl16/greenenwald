<template>
  <p
    :class="[
      'text-base text-ctp-subtext1 leading-normal sm:leading-[1.3] mb-2',
      !small && 'sm:text-lg',
    ]"
  >
    <slot />
  </p>
</template>

<script setup lang="ts">
defineProps<{ small?: boolean }>();
</script>
