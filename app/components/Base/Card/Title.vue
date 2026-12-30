<template>
  <component
    :is="as"
    :class="['font-semibold text-ctp-mauve', SIZES[size], !to && LINKED]"
  >
    <BaseLink v-if="to" :to="to" :class="LINKED">
      <slot />
    </BaseLink>
    <slot v-else />
  </component>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    as?: string;
    size?: "sm" | "md" | "lg";
    to?: string;
  }>(),
  { as: "h3", size: "md", to: undefined },
);

const SIZES = {
  sm: "",
  md: "text-[0.9375rem] sm:text-lg",
  lg: "text-lg sm:text-xl",
};

const LINKED =
  "transition-colors hover:text-ctp-pink group-hover:text-ctp-pink";
</script>
