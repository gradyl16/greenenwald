<template>
  <div
    :inert="!open"
    :class="[
      'grid transition-[grid-template-rows] ease-out motion-reduce:transition-none',
      open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
    ]"
  >
    <div class="overflow-hidden">
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ open: boolean }>();
</script>
