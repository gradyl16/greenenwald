<template>
  <footer class="bg-ctp-crust border-t border-ctp-surface0 bottom-0">
    <nav
      aria-label="Footer"
      class="grid grid-flow-col gap-4 justify-center p-4"
    >
      <CustomLink
        v-for="item in internalLinks"
        :key="item.to"
        :item="item"
        :class="route.path === item.to ? 'text-ctp-mauve' : 'text-ctp-overlay1'"
      />
    </nav>

    <nav aria-label="Social" class="flex justify-center gap-4 p-4">
      <CustomLink v-for="item in externalLinks" :key="item.to" :item="item" />
    </nav>
  </footer>
</template>

<script setup lang="ts">
const route = useRoute();

const internalLinks: LinkItem[] = [
  { label: "Home", to: "/", class: "hover:text-ctp-text" },
  { label: "Blog", to: "/blog", class: "hover:text-ctp-text" },
];
const externalLinks: LinkItem[] = [
  {
    to: "https://github.com/gradyl16",
    ariaLabel: "GitHub",
    target: "_blank",
    external: true,
    icon: {
      name: "uil:github",
      size: "3em",
      mode: "svg",
      class:
        "text-ctp-mauve hover:text-ctp-pink transition-colors duration-300",
    },
  },
  {
    to: "https://www.linkedin.com/in/dylen-greenenwald-a677441a1",
    ariaLabel: "LinkedIn",
    target: "_blank",
    external: true,
    icon: {
      name: "uil:linkedin",
      size: "3em",
      mode: "svg",
      class: "text-ctp-blue hover:text-ctp-sky transition-colors duration-300",
    },
  },
];
</script>
