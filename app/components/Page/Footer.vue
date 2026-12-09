<template>
  <footer class="bg-ctp-crust border-t border-ctp-surface0 bottom-0">
    <nav class="grid grid-flow-col gap-4 justify-center p-4">
      <CustomLink
        v-for="item in internalLinks"
        :key="item.to"
        :item="item"
        :class="route.path === item.to ? 'text-ctp-mauve' : 'text-ctp-overlay1'"
      />
    </nav>

    <nav class="flex justify-center gap-4 p-4">
      <CustomLink v-for="item in externalLinks" :key="item.to" :item="item" />
    </nav>
  </footer>
</template>

<script setup lang="ts">
import type { LinkItem } from "~/types/NavigationItem";

const route = useRoute();

const internalLinks: LinkItem[] = [
  { label: "Home", to: "/", class: "hover:text-ctp-text" },
  { label: "Blog", to: "/blog", class: "hover:text-ctp-text" },
];
const externalLinks: LinkItem[] = [
  {
    to: "https://github.com/gradyl16",
    target: "_blank",
    external: true,
    icon: {
      name: "uil:github",
      size: "3em",
      mode: "svg",
      class:
        "text-ctp-subtext0 hover:text-ctp-mauve transition-colors duration-300",
    },
  },
  {
    to: "https://www.linkedin.com/in/dylen-greenenwald-a677441a1",
    target: "_blank",
    external: true,
    icon: {
      name: "uil:linkedin",
      size: "3em",
      mode: "svg",
      class:
        "text-ctp-subtext0 hover:text-ctp-blue transition-colors duration-300",
    },
  },
];
</script>
