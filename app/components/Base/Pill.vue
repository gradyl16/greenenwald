<template>
  <component
    :is="to ? BaseLink : pressed === undefined ? 'span' : 'button'"
    :to="to"
    :type="pressed === undefined ? undefined : 'button'"
    :aria-pressed="pressed"
    :class="[
      'rounded-full text-xs',
      pressed !== undefined
        ? 'px-3 py-1'
        : to
          ? 'px-2.5 py-0.5'
          : 'px-2 py-0.5',
      tone,
    ]"
  >
    <slot />
  </component>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    to?: string;
    pressed?: boolean;
    warning?: boolean;
  }>(),
  { to: undefined, pressed: undefined },
);

const BaseLink = resolveComponent("BaseLink");

const tone = computed(() => {
  if (props.warning) return "bg-ctp-yellow/20 font-semibold text-ctp-yellow";
  if (props.pressed) return "bg-ctp-mauve text-ctp-base";
  if (props.to || props.pressed === false)
    return "bg-ctp-surface0 text-ctp-subtext1 transition-colors hover:bg-ctp-surface1 hover:text-ctp-text";
  return "bg-ctp-surface0 text-ctp-subtext0";
});
</script>
