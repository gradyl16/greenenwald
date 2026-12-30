<template>
  <NuxtLink
    :to="to"
    :external="external"
    :target="target ?? (external ? '_blank' : undefined)"
    :rel="external ? 'noopener noreferrer' : undefined"
  >
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
const props = defineProps<{ to: string; target?: string }>();

const external = computed(() => isExternalUrl(props.to));
</script>
