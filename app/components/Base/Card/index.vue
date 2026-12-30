<template>
  <component
    :is="to ? BaseLink : 'div'"
    :to="to"
    :class="[
      'flex flex-col rounded-xl border border-ctp-surface0 bg-ctp-base transition hover:border-ctp-mauve/60 hover:bg-ctp-surface0/40',
      compact ? 'p-4' : 'p-4 sm:p-6',
      to && 'group h-full',
    ]"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
defineProps<{ to?: string; compact?: boolean }>();

const BaseLink = resolveComponent("BaseLink");
</script>
