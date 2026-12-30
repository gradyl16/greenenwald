<template>
  <footer class="border-t border-ctp-surface0 bg-ctp-crust">
    <nav aria-label="Footer" class="flex justify-center gap-4 p-4">
      <BaseLink
        v-for="link in pages"
        :key="link.to"
        :to="link.to"
        :class="[
          'transition hover:underline',
          route.path === link.to
            ? 'text-ctp-mauve'
            : 'text-ctp-overlay1 hover:text-ctp-text',
        ]"
      >
        {{ link.label }}
      </BaseLink>
    </nav>
    <nav aria-label="Social" class="flex justify-center gap-4 p-4">
      <PageSocialLink
        to="https://github.com/gradyl16"
        label="GitHub"
        icon="uil:github"
      />
      <PageSocialLink
        to="https://www.linkedin.com/in/dylen-greenenwald-a677441a1"
        label="LinkedIn"
        icon="uil:linkedin"
        alt
      />
    </nav>
  </footer>
</template>

<script setup lang="ts">
const route = useRoute();

const pages = [
  { label: "Home", to: "/" },
  { label: "Blog", to: "/blog" },
];
</script>
