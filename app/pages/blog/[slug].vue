<template>
  <div v-if="page">
    <BlogArticle :page="page" />
    <BlogMorePosts :current="page.path" />
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: "post",
});

const { data: page } = await useBlogPost();

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Post not found",
    fatal: true,
  });
}

useSeoMeta({
  title: `${page.value.title} | Mental Overflow`,
  ogTitle: page.value.title,
  description: page.value.description,
  ogDescription: page.value.description,
  ogType: "article",
  articlePublishedTime: page.value.date,
  articleModifiedTime: page.value.updated,
  articleTag: page.value.tags,
});
</script>
