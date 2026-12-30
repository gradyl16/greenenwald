<template>
  <BaseSection title="All Posts">
    <template v-if="filtered.length">
      <BlogTagFilter v-model="selected" :tags="tags" class="mb-6" />
      <Transition name="fade" mode="out-in">
        <div :key="selected ?? 'all'" class="space-y-8">
          <section v-for="[year, group] in years" :key="year">
            <ProseH3>{{ year }}</ProseH3>
            <ul class="divide-y divide-ctp-surface0">
              <li v-for="post in group" :key="post.path">
                <BlogArchiveItem :post="post" />
              </li>
            </ul>
          </section>
        </div>
      </Transition>
    </template>
    <ProseP v-else>No posts yet. Check back soon!</ProseP>
  </BaseSection>
</template>

<script setup lang="ts">
const { data: posts } = await usePostList();
const { tags, selected, filtered } = useTagFilter(posts);

const years = computed(() => {
  const groups = new Map<string, PostSummary[]>();
  for (const post of filtered.value) {
    const year = post.date.slice(0, 4);
    groups.set(year, [...(groups.get(year) ?? []), post]);
  }
  return [...groups];
});
</script>
