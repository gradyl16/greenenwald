<template>
  <UAccordion :items="items">
    <template #default="{ item }">
      <span>{{ item.label }}</span>
      <time
        v-if="item.date"
        :datetime="item.date"
        class="shrink-0 text-xs text-ctp-overlay1"
      >
        {{ formatMonth(item.date) }}
      </time>
    </template>
  </UAccordion>
</template>

<script setup lang="ts">
defineProps<{ items: (NewsItem & { ui: { leadingIcon?: string } })[] }>();
</script>
