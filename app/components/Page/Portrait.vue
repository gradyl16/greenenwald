<template>
  <NuxtPicture
    src="/images/portrait.webp"
    alt="Portrait of Dylen Greenenwald"
    :img-attrs="{
      class: round
        ? 'size-32 rounded-full object-cover object-[50%_15%] ring-2 ring-ctp-surface1'
        : 'w-full max-w-4xl rounded-3xl',
    }"
  />
</template>

<script setup lang="ts">
defineProps<{ round?: boolean }>();
</script>
