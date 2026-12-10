<template>
  <ul class="flex flex-wrap justify-center">
    <li v-for="item in items" :key="item.to">
      <NavigationItem :item="item" />
    </li>
  </ul>
</template>

<script setup lang="ts">
import type { MenuItem } from "~/types/NavigationItem";

defineProps<{
  items: MenuItem[];
}>();
</script>
