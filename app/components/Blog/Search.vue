<template>
  <BaseNavButton
    icon="uil:search"
    color="yellow"
    aria-label="Search posts"
    aria-keyshortcuts="Meta+K Control+K"
    @click="open = true"
  >
    <span class="hidden sm:inline">Search</span>
    <span class="hidden gap-1 md:flex">
      <UKbd value="meta" />
      <UKbd value="K" />
    </span>
  </BaseNavButton>
  <UModal
    v-model:open="open"
    title="Search posts"
    description="Search blog posts by title and content"
  >
    <template #content>
      <UCommandPalette
        v-model:search-term="term"
        :groups="groups"
        :loading="status === 'pending'"
        :fuse="{ resultLimit: 12, fuseOptions: { keys: ['label', 'content'] } }"
        placeholder="Search posts…"
        close
        class="h-80"
        @update:open="open = $event"
      />
    </template>
  </UModal>
</template>

<script setup lang="ts">
const open = ref(false);
const term = ref("");

const { data: posts } = await usePostList();
const {
  data: sections,
  status,
  execute,
} = useLazyAsyncData(
  "blog-search",
  () => queryCollectionSearchSections("blog"),
  {
    server: false,
    immediate: false,
  },
);

watch(open, (isOpen) => {
  if (isOpen && !sections.value) execute();
});

defineShortcuts({
  meta_k: () => (open.value = !open.value),
});

const groups = computed(() => {
  const published = new Set((posts.value ?? []).map((post) => post.path));
  return [
    {
      id: "posts",
      label: term.value ? "Results" : "Posts",
      items: (sections.value ?? [])
        .filter((section) => published.has(section.id.split("#")[0]!))
        .filter((section) => term.value || !section.id.includes("#"))
        .map((section) => ({
          label: [...section.titles, section.title].join(" › "),
          suffix: section.content.slice(0, 120),
          content: section.content,
          icon: section.id.includes("#") ? "uil:paragraph" : "uil:file-alt",
          onSelect: () => {
            open.value = false;
            navigateTo(section.id);
          },
        })),
    },
  ];
});
</script>
