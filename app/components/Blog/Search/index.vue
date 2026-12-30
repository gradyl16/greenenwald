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
      <BaseKbd>{{ isMac ? "⌘" : "Ctrl" }}</BaseKbd>
      <BaseKbd>K</BaseKbd>
    </span>
  </BaseNavButton>
  <BaseDialog v-model="open" label="Search posts">
    <div class="flex h-80 flex-col divide-y divide-ctp-surface0">
      <div class="flex items-center gap-2 px-3">
        <Icon name="uil:search" class="size-5 shrink-0 text-ctp-overlay1" />
        <input
          v-model="term"
          type="text"
          role="combobox"
          aria-label="Search posts"
          aria-expanded="true"
          aria-autocomplete="list"
          :aria-controls="listId"
          :aria-activedescendant="results.length ? optionId(active) : undefined"
          placeholder="Search posts…"
          autocomplete="off"
          autofocus
          class="h-12 min-w-0 flex-1 text-base outline-none placeholder:text-ctp-overlay1 sm:text-sm"
          @keydown.down.prevent="move(1)"
          @keydown.up.prevent="move(-1)"
          @keydown.enter="onEnter"
        />
        <BaseButton
          icon="lucide:x"
          variant="soft"
          aria-label="Close search"
          @click="open = false"
        />
      </div>
      <div class="flex-1 overflow-y-auto p-1">
        <p class="p-1.5 text-xs font-semibold text-ctp-text">
          {{ term ? "Results" : "Posts" }}
        </p>
        <ul :id="listId" role="listbox" aria-label="Posts">
          <BlogSearchResult
            v-for="(result, i) in results"
            :id="optionId(i)"
            :key="result.path"
            :result="result"
            :active="i === active"
            @pointermove="active = i"
            @click="select(result)"
          />
        </ul>
        <p
          v-if="!results.length"
          role="status"
          class="py-6 text-center text-sm text-ctp-subtext0"
        >
          {{ loading ? "Loading posts…" : "No matching posts" }}
        </p>
      </div>
    </div>
  </BaseDialog>
</template>

<script setup lang="ts">
const { term, results, loading, load } = useBlogSearch();

const open = ref(false);
const active = ref(0);
const isMac = ref(false);
const listId = useId();

const optionId = (i: number) => `${listId}-${i}`;

watch(open, (isOpen) => isOpen && load());
watch(results, () => (active.value = 0));

const move = async (step: 1 | -1) => {
  const count = results.value.length;
  if (!count) return;
  active.value = (active.value + step + count) % count;
  await nextTick();
  document
    .getElementById(optionId(active.value))
    ?.scrollIntoView({ block: "nearest" });
};

const select = (result: SearchResult) => {
  open.value = false;
  navigateTo(result.path);
};

const onEnter = (event: KeyboardEvent) => {
  const result = results.value[active.value];
  if (result && !event.isComposing) select(result);
};

const onShortcut = (event: KeyboardEvent) => {
  const modifier = isMac.value ? event.metaKey : event.ctrlKey;
  if (!modifier || event.key.toLowerCase() !== "k") return;
  event.preventDefault();
  open.value = !open.value;
};

onMounted(() => {
  isMac.value = /Mac|iPhone|iPad/.test(navigator.userAgent);
  window.addEventListener("keydown", onShortcut);
});
onUnmounted(() => window.removeEventListener("keydown", onShortcut));
</script>
