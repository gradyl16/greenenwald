<template>
  <p class="text-ctp-subtext1">
    <template v-for="(name, i) in authors" :key="name">
      <span :class="name === SELF && 'text-ctp-text underline'">{{ name }}</span
      >{{ separator(i) }}
    </template>
  </p>
</template>

<script setup lang="ts">
const props = defineProps<{ authors: string[] }>();

const SELF = "Dylen Greenenwald";

const separator = (i: number) => {
  const n = props.authors.length;
  if (i < n - 2) return ", ";
  if (i === n - 2) return n === 2 ? " and " : ", and ";
  return "";
};
</script>
