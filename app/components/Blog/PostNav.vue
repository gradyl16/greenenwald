<template>
  <nav
    v-if="newer || older"
    aria-label="More from the blog"
    class="mt-10 grid gap-3 border-t border-ctp-surface0 pt-6 sm:grid-cols-2"
  >
    <NuxtLink
      v-if="older"
      :to="older.path"
      class="group rounded-xl border border-ctp-surface0 p-4 transition-colors duration-300 hover:border-ctp-mauve/60 hover:bg-ctp-surface0/40"
    >
      <span class="flex items-center gap-1 text-xs text-ctp-overlay1">
        <Icon name="lucide:arrow-left" class="size-3.5" />
        Older
      </span>
      <span
        class="mt-1 block font-semibold text-ctp-mauve transition-colors duration-300 group-hover:text-ctp-pink"
      >
        {{ older.title }}
      </span>
    </NuxtLink>
    <NuxtLink
      v-if="newer"
      :to="newer.path"
      class="group rounded-xl border border-ctp-surface0 p-4 text-end transition-colors duration-300 hover:border-ctp-mauve/60 hover:bg-ctp-surface0/40 sm:col-start-2"
    >
      <span
        class="flex items-center justify-end gap-1 text-xs text-ctp-overlay1"
      >
        Newer
        <Icon name="lucide:arrow-right" class="size-3.5" />
      </span>
      <span
        class="mt-1 block font-semibold text-ctp-mauve transition-colors duration-300 group-hover:text-ctp-pink"
      >
        {{ newer.title }}
      </span>
    </NuxtLink>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ current: string }>();

const { data: posts } = await usePostList();

const index = computed(
  () => posts.value?.findIndex((post) => post.path === props.current) ?? -1,
);
const newer = computed(() =>
  index.value > 0 ? posts.value?.[index.value - 1] : undefined,
);
const older = computed(() =>
  index.value >= 0 ? posts.value?.[index.value + 1] : undefined,
);
</script>
