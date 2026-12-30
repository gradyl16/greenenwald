<template>
  <button
    type="button"
    :aria-expanded="expanded"
    class="flex w-full items-center border-t border-ctp-surface0 py-3.5 text-ctp-subtext0 transition-colors hover:text-ctp-lavender"
    @click="expanded = !expanded"
  >
    <span
      aria-hidden="true"
      :class="[
        'flex -space-x-1.5 overflow-hidden transition-all',
        expanded ? 'max-w-0 opacity-0' : 'me-3 max-w-40',
      ]"
    >
      <span
        v-for="item in items"
        :key="item.label"
        class="flex size-8 items-center justify-center rounded-full bg-ctp-surface0 ring-2 ring-ctp-mantle"
      >
        <Icon :name="item.icon" :class="['size-3.5', item.ui.leadingIcon]" />
      </span>
    </span>
    <span class="text-base sm:text-lg">
      {{ expanded ? "Show less" : `${items.length} more` }}
    </span>
    <Icon
      name="lucide:chevron-down"
      aria-hidden="true"
      :class="['ms-auto size-5 transition-transform', expanded && 'rotate-180']"
    />
  </button>
</template>

<script setup lang="ts">
defineProps<{ items: (NewsItem & { ui: { leadingIcon?: string } })[] }>();

const expanded = defineModel<boolean>({ required: true });
</script>
