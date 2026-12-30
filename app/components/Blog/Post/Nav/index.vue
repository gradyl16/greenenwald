<template>
  <nav
    v-if="newer || older"
    aria-label="More from the blog"
    class="mt-10 grid gap-3 border-t border-ctp-surface0 pt-6 sm:grid-cols-2"
  >
    <BlogPostNavLink v-if="older" :post="older" />
    <BlogPostNavLink v-if="newer" :post="newer" newer />
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ current: string }>();

const { data: posts } = await usePostList();

const index = computed(
  () => posts.value?.findIndex((post) => post.path === props.current) ?? -1,
);
const newer = computed(() =>
  index.value > 0 ? posts.value?.[index.value - 1] : undefined,
);
const older = computed(() =>
  index.value >= 0 ? posts.value?.[index.value + 1] : undefined,
);
</script>
