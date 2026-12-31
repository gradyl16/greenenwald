<template>
  <li class="border-b border-ctp-surface0 last:border-b-0">
    <button
      type="button"
      :aria-expanded="open"
      :aria-controls="id"
      class="group flex w-full items-center gap-1.5 py-3.5 text-start text-base font-medium text-ctp-text transition-colors hover:text-ctp-lavender sm:text-xl"
      @click="open = !open"
    >
      <Icon :name="item.icon" :class="['size-5 shrink-0', item.accent]" />
      <span class="flex flex-1 items-baseline justify-between gap-3">
        <span>{{ item.label }}</span>
        <time
          v-if="item.date"
          :datetime="item.date"
          class="shrink-0 text-xs text-ctp-overlay1"
        >
          {{ formatMonth(item.date) }}
        </time>
      </span>
      <Icon
        name="lucide:chevron-down"
        :class="[
          'size-5 shrink-0 text-ctp-overlay1 transition group-hover:text-ctp-lavender',
          open && 'rotate-180',
        ]"
      />
    </button>
    <BaseCollapse :id="id" :open="open">
      <p class="pb-3.5 text-base text-ctp-subtext0 sm:text-lg">
        {{ item.content }}
      </p>
    </BaseCollapse>
  </li>
</template>

<script setup lang="ts">
defineProps<{ item: AccentedNewsItem }>();

const open = defineModel<boolean>({ required: true });
const id = useId();
</script>
