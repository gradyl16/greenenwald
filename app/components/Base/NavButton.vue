<template>
  <component
    :is="to ? BaseLink : 'button'"
    :to="to"
    :type="to ? undefined : 'button'"
    :aria-current="active ? 'page' : undefined"
    :class="[
      'flex items-center gap-1.5 rounded-xl p-2 transition hover:bg-ctp-surface0 hover:text-ctp-text sm:mx-2 sm:gap-2',
      active ? 'bg-ctp-surface0 text-ctp-text' : 'text-ctp-subtext1',
    ]"
  >
    <Icon :name="icon" :class="['size-5', COLORS[color]]" />
    <slot />
  </component>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    icon: string;
    color: AccentColor;
    to?: string;
    active?: boolean;
  }>(),
  { to: undefined },
);

const BaseLink = resolveComponent("BaseLink");

const COLORS: Record<AccentColor, string> = {
  pink: "text-ctp-pink",
  blue: "text-ctp-blue",
  teal: "text-ctp-teal",
  yellow: "text-ctp-yellow",
  peach: "text-ctp-peach",
};
</script>
