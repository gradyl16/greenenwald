<template>
  <NuxtLink
    :external="item.external"
    :to="item.to"
    :target="item.target"
    class="flex items-center gap-1.5 sm:gap-2 p-2 sm:mx-2 rounded-xl text-ctp-subtext1 hover:text-ctp-text hover:bg-ctp-surface0 transition-all duration-300"
  >
    <Icon
      v-if="item.icon"
      :name="item.icon"
      :class="['w-5 h-5', item.iconClass]"
    />
    <span>{{ item.label }}</span>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { MenuItem } from "~/types/NavigationItem";

defineProps<{ item: MenuItem }>();
</script>
