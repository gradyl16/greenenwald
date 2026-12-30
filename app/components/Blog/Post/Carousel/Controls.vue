<template>
  <Transition name="fade">
    <div v-if="carousel?.overflows" class="flex gap-2">
      <BaseButton
        variant="soft"
        icon="lucide:chevron-left"
        aria-label="Previous posts"
        :disabled="carousel.atStart"
        @click="carousel.scroll(-1)"
      />
      <BaseButton
        variant="soft"
        icon="lucide:chevron-right"
        aria-label="Next posts"
        :disabled="carousel.atEnd"
        @click="carousel.scroll(1)"
      />
    </div>
  </Transition>
</template>

<script setup lang="ts">
import type { BlogPostCarousel } from "#components";

defineProps<{ carousel: InstanceType<typeof BlogPostCarousel> | null }>();
</script>
