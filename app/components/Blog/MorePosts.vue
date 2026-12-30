<template>
  <BaseSection v-if="others.length" title="More Posts">
    <BlogPostGrid :posts="others" />
  </BaseSection>
</template>

<script setup lang="ts">
const props = defineProps<{ current: string }>();

const { data: posts } = await usePostList();

const others = computed(() =>
  (posts.value ?? []).filter((post) => post.path !== props.current).slice(0, 3),
);
</script>
