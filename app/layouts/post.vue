<template>
  <PageWrapper>
    <template #banner>
      <PageBanner
        :headline="headline ?? post?.title"
        :tagline="tagline ?? 'A hacker\'s blog'"
      >
        <BlogPostMeta v-if="post && !headline" :post="post" />
      </PageBanner>
    </template>
    <slot />
  </PageWrapper>
</template>

<script setup lang="ts">
defineProps<{ headline?: string; tagline?: string }>();

const { data: post } = await useBlogPost();
</script>
