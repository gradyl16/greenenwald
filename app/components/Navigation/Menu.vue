<template>
  <BaseContainer class="!p-2 mt-2">
    <!-- Keyed on the path so the menu fades when the page changes, not when
         jumping between #anchors. The old menu keeps its items while it
         fades out. -->
    <Transition name="fade" mode="out-in">
      <nav
        :key="route.path"
        :class="[
          'flex flex-col sm:flex-row sm:mx-4',
          intraItems ? 'justify-between' : 'justify-center',
        ]"
      >
        <NavigationSection v-if="intraItems" :items="intraItems" />
        <NavigationSection :items="interItems" />
      </nav>
    </Transition>
  </BaseContainer>
</template>

<script setup lang="ts">
import type { MenuItem } from "~/types/NavigationItem";

defineProps<{
  intraItems?: MenuItem[];
  interItems: MenuItem[];
}>();

const route = useRoute();
</script>
