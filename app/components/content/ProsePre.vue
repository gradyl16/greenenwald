<template>
  <BaseCodeBlock :code="code" :language="language" :filename="filename">
    <pre
      :class="[
        $props.class,
        'relative overflow-x-auto rounded-b-md p-3 sm:p-4 !bg-transparent',
      ]"
    ><slot /></pre>
  </BaseCodeBlock>
</template>

<script setup lang="ts">
defineProps<{
  code?: string;
  language?: string;
  filename?: string;
  highlights?: number[];
  meta?: string;
  class?: string;
}>();
</script>

<style scoped>
pre :deep(.line.highlight) {
  display: block;
  min-width: max-content;
  margin-inline: -0.75rem;
  padding-inline: 0.75rem;
  background-color: color-mix(in srgb, var(--color-ctp-mauve) 15%, transparent);
  box-shadow: inset 3px 0 0 var(--color-ctp-mauve);
}

@media (width >= 40rem) {
  pre :deep(.line.highlight) {
    margin-inline: -1rem;
    padding-inline: 1rem;
  }
}
</style>
