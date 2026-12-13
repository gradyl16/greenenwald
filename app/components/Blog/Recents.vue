<template>
  <ProseH2 class="!mt-0">Recent</ProseH2>
  <div
    v-if="tags.length"
    role="group"
    aria-label="Filter posts by tag"
    class="mb-5 flex flex-wrap gap-2"
  >
    <button
      v-for="option in [null, ...tags]"
      :key="option ?? 'all'"
      type="button"
      :aria-pressed="selected === option"
      :class="[
        'rounded-full px-3 py-1 text-xs transition-colors duration-300',
        selected === option
          ? 'bg-ctp-mauve text-ctp-base'
          : 'bg-ctp-surface0 text-ctp-subtext1 hover:bg-ctp-surface1 hover:text-ctp-text',
      ]"
      @click="select(option)"
    >
      {{ option ? `#${option}` : "All" }}
    </button>
  </div>
  <ul
    v-if="filtered.length"
    class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
  >
    <li v-for="post in filtered" :key="post.path">
      <BlogPreview :post="post" />
    </li>
  </ul>
  <ProseP v-else>No posts yet. Check back soon!</ProseP>
</template>

<script setup lang="ts">
const route = useRoute();
const router = useRouter();

const { data: posts } = await usePostList();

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

const selected = computed(() => {
  const tag = route.query.tag;
  return mounted.value && typeof tag === "string" && tags.value.includes(tag)
    ? tag
    : null;
});

const filtered = computed(() =>
  (posts.value ?? []).filter(
    (post) => !selected.value || post.tags?.includes(selected.value),
  ),
);

const select = (tag: string | null) =>
  router.replace({ query: tag ? { tag } : {} });
</script>
