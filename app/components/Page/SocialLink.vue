<template>
  <BaseLink
    :to="to"
    :aria-label="label"
    :class="[
      'transition-colors',
      alt
        ? 'text-ctp-blue hover:text-ctp-sky'
        : 'text-ctp-mauve hover:text-ctp-pink',
    ]"
  >
    <Icon :name="icon" size="3em" mode="svg" />
  </BaseLink>
</template>

<script setup lang="ts">
defineProps<{ to: string; label: string; icon: string; alt?: boolean }>();
</script>
