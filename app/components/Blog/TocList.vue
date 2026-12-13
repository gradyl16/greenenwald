<template>
  <ul class="space-y-1.5 text-sm">
    <li v-for="link in links" :key="link.id">
      <a
        :href="`#${link.id}`"
        :aria-current="active === link.id ? 'location' : undefined"
        :class="[
          'block border-s-2 ps-3 transition-colors duration-300 hover:text-ctp-text',
          active === link.id
            ? 'border-ctp-mauve text-ctp-mauve'
            : 'border-transparent text-ctp-subtext0',
        ]"
      >
        {{ link.text }}
      </a>
      <BlogTocList
        v-if="link.children?.length"
        :links="link.children"
        :active="active"
        class="mt-1.5 ms-3"
      />
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{ links: TocLink[]; active?: string }>();
</script>
