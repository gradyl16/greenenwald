<template>
  <template v-for="(part, i) in parts" :key="i">
    <mark v-if="part.match" class="bg-ctp-mauve text-ctp-base">{{
      part.text
    }}</mark>
    <template v-else>{{ part.text }}</template>
  </template>
</template>

<script setup lang="ts">
defineProps<{ parts: TextPart[] }>();
</script>
