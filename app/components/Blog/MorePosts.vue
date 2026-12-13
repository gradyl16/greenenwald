<template>
  <ProseSection v-if="others.length">
    <BaseContainer>
      <ProseH2>More Posts</ProseH2>
      <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <li v-for="post in others" :key="post.path">
          <BlogPreview :post="post" />
        </li>
      </ul>
    </BaseContainer>
  </ProseSection>
</template>

<script setup lang="ts">
const props = defineProps<{ current: string }>();

const { data: posts } = await usePostList();

const others = computed(() =>
  (posts.value ?? []).filter((post) => post.path !== props.current).slice(0, 3),
);
</script>
