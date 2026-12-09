<template>
  <NuxtLink
    :href="href"
    :target="isExternal ? '_blank' : target"
    :rel="isExternal ? 'noopener noreferrer' : undefined"
    class="text-ctp-blue hover:text-ctp-sky hover:underline transition-colors"
  >
    <slot />
  </NuxtLink>
</template>

<script setup lang="ts">
const props = defineProps<{
  href?: string;
  target?: string;
}>();

// Only off-site links open in a new tab; #anchors and internal pages stay put.
const isExternal = computed(() => /^(https?:)?\/\//.test(props.href ?? ""));
</script>
