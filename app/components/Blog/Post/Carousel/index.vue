<template>
  <TransitionGroup
    ref="list"
    tag="ul"
    name="posts"
    :class="[
      'relative gap-4',
      overflows
        ? 'flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none]'
        : 'grid grid-cols-1 content-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
      overflows && !atEnd && 'mask-r-from-92%',
    ]"
    @scroll="update"
    @before-leave="pin"
    @after-leave="update"
  >
    <li
      v-for="post in posts.slice(0, limit)"
      :key="post.path"
      :class="
        overflows &&
        'shrink-0 snap-start basis-[85%] sm:basis-[calc((100%-1rem)/2.3)] md:basis-[calc((100%-2rem)/3.3)] lg:basis-[calc((100%-3rem)/4.3)]'
      "
    >
      <BlogPreview :post="post" />
    </li>
  </TransitionGroup>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{ posts: PostSummary[]; limit?: number }>(),
  { limit: 8 },
);

const DURATION = 450;
const EASING = "cubic-bezier(0.65, 0, 0.35, 1)";

const overflows = computed(() => props.posts.length > 4);

const list = useTemplateRef("list");
const track = computed(() => list.value?.$el as HTMLElement | undefined);
const atStart = ref(true);
const atEnd = ref(false);

const update = () => {
  const el = track.value;
  if (!el) return;
  atStart.value = el.scrollLeft <= 1;
  atEnd.value = el.scrollLeft + el.clientWidth >= el.scrollWidth - 1;
};

const scroll = (dir: -1 | 1) => {
  const el = track.value;
  const card = el?.firstElementChild as HTMLElement | null;
  if (!el || !card) return;
  const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
  el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: "smooth" });
};

// Leaving cards are taken out of the layout so the others can slide into place.
// Their boxes are measured up front, since pinning one card moves the rest.
let boxes = new Map<Element, Partial<CSSStyleDeclaration>>();
let height = 0;

const measure = () => {
  const el = track.value;
  if (!el) return;
  height = el.offsetHeight;
  boxes = new Map(
    ([...el.children] as HTMLElement[]).map((card) => [
      card,
      {
        position: "absolute",
        left: `${card.offsetLeft - el.scrollLeft}px`,
        top: `${card.offsetTop}px`,
        width: `${card.offsetWidth}px`,
        height: `${card.offsetHeight}px`,
      },
    ]),
  );
};

const pin = (card: Element) =>
  Object.assign((card as HTMLElement).style, boxes.get(card));

const settle = () => {
  const el = track.value;
  if (!el) return;
  el.scrollTo({ left: 0 });
  update();
  if (
    el.offsetHeight === height ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  el.animate(
    [
      { height: `${height}px`, overflow: "clip" },
      { height: `${el.offsetHeight}px`, overflow: "clip" },
    ],
    { duration: DURATION, easing: EASING },
  );
};

watch(() => props.posts, measure);
watch(() => props.posts, settle, { flush: "post" });

onMounted(() => {
  update();
  window.addEventListener("resize", update);
});
onUnmounted(() => window.removeEventListener("resize", update));

defineExpose({ overflows, atStart, atEnd, scroll });
</script>

<style scoped>
.posts-move,
.posts-enter-active,
.posts-leave-active {
  transition-property: transform, opacity;
  transition-duration: v-bind("`${DURATION}ms`");
  transition-timing-function: v-bind(EASING);
}
.posts-enter-from,
.posts-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .posts-move,
  .posts-enter-active,
  .posts-leave-active {
    transition: none;
  }
}
</style>
