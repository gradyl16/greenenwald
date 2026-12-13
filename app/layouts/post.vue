<template>
  <PageWrapper>
    <ProseMain>
      <PageBanner
        :headline="headline ?? post?.title"
        :tagline="tagline ?? 'A hacker\'s blog'"
      >
        <BlogPostMeta v-if="post && !headline" :post="post" />
      </PageBanner>
      <NavigationMenu />
      <div id="content" tabindex="-1" class="outline-none">
        <slot />
      </div>
    </ProseMain>
    <PageFooter />
  </PageWrapper>
</template>

<script setup lang="ts">
defineProps<{ headline?: string; tagline?: string }>();

const { data: post } = await useBlogPost();
</script>
