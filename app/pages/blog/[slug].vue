<template>
  <div v-if="page">
    <ProseSection>
      <BaseContainer>
        <div
          :class="
            toc.length
              ? 'lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-10'
              : ''
          "
        >
          <article class="min-w-0">
            <BlogToc
              v-if="toc.length"
              :links="toc"
              collapsible
              class="mb-6 lg:hidden"
            />
            <ContentRenderer :value="page" />
            <BlogPostNav :current="route.path" />
          </article>
          <aside v-if="toc.length" class="hidden lg:block">
            <BlogToc :links="toc" class="sticky top-6" />
          </aside>
        </div>
      </BaseContainer>
    </ProseSection>
    <BlogMorePosts :current="route.path" />
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: "post",
});

const route = useRoute();
const { data: page } = await useBlogPost();

if (!page.value) {
  throw createError({
    statusCode: 404,
    statusMessage: "Post not found",
    fatal: true,
  });
}

const toc = computed<TocLink[]>(() => page.value?.body?.toc?.links ?? []);

useSeoMeta({
  title: `${page.value.title} | Mental Overflow`,
  ogTitle: page.value.title,
  description: page.value.description,
  ogDescription: page.value.description,
  ogType: "article",
  articlePublishedTime: page.value.date,
  articleTag: page.value.tags,
});
</script>
