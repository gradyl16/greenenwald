<template>
  <div class="flex h-screen flex-col">
    <PageSkipLink />
    <main class="mb-auto grow space-y-2 px-2 text-sm sm:text-base xl:px-0">
      <slot name="banner">
        <PageBanner />
      </slot>
      <NavigationMenu />
      <div id="content" tabindex="-1" class="outline-none">
        <slot />
      </div>
    </main>
    <PageFooter />
  </div>
</template>

<script setup lang="ts">
const nuxtApp = useNuxtApp();

onMounted(() => nuxtApp.callHook("page:transition:finish"));
</script>
