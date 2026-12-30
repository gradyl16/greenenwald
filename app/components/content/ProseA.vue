<template>
  <BaseLink
    :to="href ?? ''"
    :target="target"
    :class="[
      'text-ctp-blue transition-colors hover:text-ctp-sky',
      underline ? 'underline' : 'hover:underline',
    ]"
  >
    <slot />
  </BaseLink>
</template>

<script setup lang="ts">
defineProps<{ href?: string; target?: string; underline?: boolean }>();
</script>
