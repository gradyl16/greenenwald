<template>
  <BaseSection title="Recent">
    <template #actions>
      <BlogPostCarouselControls :carousel="carousel" />
    </template>
    <template v-if="filtered.length">
      <BlogTagFilter v-model="selected" :tags="tags" class="mb-5" />
      <BlogPostCarousel ref="carousel" :posts="filtered" />
    </template>
    <ProseP v-else>No posts yet. Check back soon!</ProseP>
  </BaseSection>
</template>

<script setup lang="ts">
const route = useRoute();
const router = useRouter();

const { data: posts } = await usePostList();

const carousel = useTemplateRef("carousel");

const mounted = ref(false);
onMounted(() => (mounted.value = true));

const tags = computed(() => {
  const counts = new Map<string, number>();
  for (const post of posts.value ?? []) {
    for (const tag of post.tags ?? [])
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
  }
  return [...counts.keys()].sort(
    (a, b) => counts.get(b)! - counts.get(a)! || a.localeCompare(b),
  );
});

const selected = computed({
  get: () => {
    const tag = route.query.tag;
    return mounted.value && typeof tag === "string" && tags.value.includes(tag)
      ? tag
      : null;
  },
  set: (tag) => router.replace({ query: tag ? { tag } : {} }),
});

const filtered = computed(() =>
  (posts.value ?? []).filter(
    (post) => !selected.value || post.tags?.includes(selected.value),
  ),
);
</script>
