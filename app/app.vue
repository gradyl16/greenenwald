<script setup lang="ts">
const route = useRoute();
const { siteUrl } = useRuntimeConfig().public;
const url = computed(() => `${siteUrl}${route.path === "/" ? "" : route.path}`);

useSeoMeta({
  title: "Dylen Greenenwald",
  ogTitle: "Dylen Greenenwald",
  description:
    "Explorer. Security researcher. Juggler. Come find out what else I am at my personal website.",
  ogDescription:
    "Explorer. Security researcher. Juggler. Come find out what else I am at my personal website.",
  ogImage: "https://greenenwald.com/images/portrait.jpg",
  ogImageAlt: "Portrait of Dylen Greenenwald",
  ogType: "website",
  ogUrl: url,
  twitterCard: "summary",
});
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.3s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

.layout-enter-active,
.layout-leave-active {
  transition: all 0.3s;
}
.layout-enter-from,
.layout-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

.fade-enter-active,
.fade-leave-active {
  transition:
    opacity 0.3s,
    filter 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

.app-leave {
  opacity: 0;
  filter: blur(1rem);
  transition:
    opacity 0.3s,
    filter 0.3s;
}
.app-enter {
  animation: app-enter 0.3s;
}
@keyframes app-enter {
  from {
    opacity: 0;
    filter: blur(1rem);
  }
}

.theme-switching *,
.theme-switching *::before,
.theme-switching *::after {
  transition: none !important;
}
::view-transition-old(root),
::view-transition-new(root) {
  animation-duration: 0.3s;
}
</style>
