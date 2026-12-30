<template>
  <section class="my-6">
    <BaseContainer>
      <div v-if="title" class="flex items-center justify-between gap-4">
        <ProseH2>{{ title }}</ProseH2>
        <slot name="actions" />
      </div>
      <slot />
    </BaseContainer>
  </section>
</template>

<script setup lang="ts">
defineProps<{ title?: string }>();
</script>
