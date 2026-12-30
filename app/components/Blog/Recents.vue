<template>
  <BaseSection title="Recent">
    <template #actions>
      <BlogPostCarouselControls :carousel="carousel" />
    </template>
    <template v-if="filtered.length">
      <BlogTagFilter v-model="selected" :tags="tags" class="mb-5" />
      <BlogPostCarousel ref="carousel" :posts="filtered" />
      <div class="mt-6 flex justify-center">
        <BaseButton :to="archive" size="sm">
          {{ selected ? `All #${selected} posts` : "All posts" }}
        </BaseButton>
      </div>
    </template>
    <ProseP v-else>No posts yet. Check back soon!</ProseP>
  </BaseSection>
</template>

<script setup lang="ts">
const { data: posts } = await usePostList();
const { tags, selected, filtered } = useTagFilter(posts);

const carousel = useTemplateRef("carousel");

const archive = computed(() =>
  selected.value
    ? `/blog/archive?tag=${encodeURIComponent(selected.value)}`
    : "/blog/archive",
);
</script>
