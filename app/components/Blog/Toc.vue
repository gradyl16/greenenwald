<template>
  <nav aria-label="Table of contents">
    <details
      v-if="collapsible"
      class="group rounded-xl border border-ctp-surface0 bg-ctp-base"
    >
      <summary
        class="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-semibold text-ctp-text [&::-webkit-details-marker]:hidden"
      >
        Contents
        <Icon
          name="lucide:chevron-down"
          class="size-4 text-ctp-overlay1 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <BlogTocList :links="links" class="px-4 pb-4" />
    </details>
    <template v-else>
      <p
        class="mb-3 text-xs font-semibold uppercase tracking-wider text-ctp-overlay1"
      >
        On this page
      </p>
      <BlogTocList :links="links" :active="active" />
    </template>
  </nav>
</template>

<script setup lang="ts">
const props = defineProps<{ links: TocLink[]; collapsible?: boolean }>();

const active = ref("");

const ids = computed(() =>
  props.links.flatMap((link) => [
    link.id,
    ...(link.children ?? []).map((child) => child.id),
  ]),
);

let frame = 0;
const update = () => {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    let current = ids.value[0] ?? "";
    for (const id of ids.value) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top < 120) current = id;
    }
    active.value = current;
  });
};

onMounted(() => {
  if (props.collapsible) return;
  update();
  window.addEventListener("scroll", update, { passive: true });
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  window.removeEventListener("scroll", update);
});
</script>
