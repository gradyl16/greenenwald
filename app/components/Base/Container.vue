<template>
  <div
    :class="[
      'mx-auto max-w-6xl rounded-2xl border border-ctp-surface0 bg-ctp-mantle sm:rounded-3xl',
      compact ? 'p-2' : 'p-5 sm:p-8',
    ]"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{ compact?: boolean }>();
</script>
