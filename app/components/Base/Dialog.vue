<template>
  <dialog
    ref="dialog"
    :aria-label="label"
    class="dialog m-auto w-[calc(100vw-2rem)] max-w-lg overflow-hidden rounded-lg border border-ctp-surface0 bg-ctp-mantle text-ctp-text shadow-lg"
    @close="open = false"
    @click.self="open = false"
  >
    <slot />
  </dialog>
</template>

<script setup lang="ts">
defineProps<{ label: string }>();

const open = defineModel<boolean>({ required: true });
const dialog = useTemplateRef("dialog");

watch(open, (isOpen) => {
  if (isOpen) dialog.value?.showModal();
  else dialog.value?.close();
});
</script>

<style>
.dialog,
.dialog::backdrop {
  opacity: 0;
  transition:
    opacity 0.2s,
    scale 0.2s,
    overlay 0.2s allow-discrete,
    display 0.2s allow-discrete;
}
.dialog {
  scale: 0.95;
}
.dialog::backdrop {
  background-color: color-mix(in srgb, var(--color-ctp-crust) 70%, transparent);
  backdrop-filter: blur(8px);
}
.dialog[open],
.dialog[open]::backdrop {
  opacity: 1;
  scale: 1;
}
@starting-style {
  .dialog[open],
  .dialog[open]::backdrop {
    opacity: 0;
  }
  .dialog[open] {
    scale: 0.95;
  }
}
@media (prefers-reduced-motion: reduce) {
  .dialog,
  .dialog::backdrop {
    transition: none;
  }
}
html:has(.dialog[open]) {
  overflow: hidden;
  scrollbar-gutter: stable;
}
</style>
