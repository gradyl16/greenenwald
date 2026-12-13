<template>
  <a
    :href="`#${id}`"
    aria-label="Link to this section"
    class="ms-2 inline-block font-normal text-ctp-overlay1 no-underline opacity-0 transition-opacity duration-300 group-hover:opacity-100 focus-visible:opacity-100 hover:text-ctp-mauve pointer-coarse:hidden"
  >
    #
  </a>
</template>

<script setup lang="ts">
defineProps<{ id: string }>();
</script>
