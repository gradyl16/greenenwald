<template>
  <button
    type="button"
    aria-label="Search posts"
    aria-keyshortcuts="Meta+K Control+K"
    class="flex items-center gap-1.5 sm:gap-2 p-2 sm:mx-2 rounded-xl text-ctp-subtext1 hover:text-ctp-text hover:bg-ctp-surface0 transition-all duration-300"
    @click="open = true"
  >
    <Icon name="uil:search" class="w-5 h-5 text-ctp-yellow" />
    <span class="hidden sm:inline">Search</span>
    <UKbd value="meta" class="hidden md:inline-flex" />
    <UKbd value="K" class="hidden md:inline-flex -ms-1" />
  </button>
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
