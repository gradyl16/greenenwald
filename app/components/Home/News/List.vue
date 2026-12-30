<template>
  <ul>
    <HomeNewsItem
      v-for="item in items"
      :key="item.label"
      :item="item"
      :model-value="opened === item.label"
      @update:model-value="opened = $event ? item.label : undefined"
    />
  </ul>
</template>

<script setup lang="ts">
defineProps<{ items: AccentedNewsItem[] }>();

const opened = ref<string>();
</script>
