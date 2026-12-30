<template>
  <component
    :is="to ? BaseLink : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    :class="[
      'inline-flex items-center justify-center gap-1.5 rounded-full transition disabled:pointer-events-none disabled:opacity-40',
      VARIANTS[variant],
      $slots.default ? SIZES[size] : 'size-8',
    ]"
  >
    <Icon
      v-if="icon"
      :name="icon"
      :class="[
        size === 'sm' && $slots.default ? 'size-3.5' : 'size-4',
        iconClass,
      ]"
    />
    <slot />
  </component>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    to?: string;
    icon?: string;
    iconClass?: string | false;
    variant?: "solid" | "outline" | "soft";
    size?: "sm" | "md";
  }>(),
  {
    variant: "outline",
    size: "md",
    to: undefined,
    icon: undefined,
    iconClass: undefined,
  },
);

const BaseLink = resolveComponent("BaseLink");

const VARIANTS = {
  solid: "bg-ctp-mauve font-semibold text-ctp-base hover:brightness-110",
  outline:
    "border border-ctp-surface1 text-ctp-subtext1 hover:border-ctp-mauve/60 hover:bg-ctp-surface0 hover:text-ctp-text",
  soft: "bg-ctp-surface0 text-ctp-subtext1 hover:bg-ctp-surface1 hover:text-ctp-text",
};

const SIZES = {
  sm: "px-3 py-1 text-xs",
  md: "px-5 py-2 font-semibold",
};
</script>
