<template>
  <div class="h-screen flex flex-col">
    <a
      href="#content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-ctp-mauve focus:px-4 focus:py-2 focus:font-semibold focus:text-ctp-base"
    >
      Skip to content
    </a>
    <slot />
  </div>
</template>

<script setup lang="ts">
const nuxtApp = useNuxtApp();

onMounted(() => nuxtApp.callHook("page:transition:finish"));
</script>
