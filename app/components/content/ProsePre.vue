<template>
  <div
    class="my-4 relative group font-mono text-xs sm:text-sm rounded-md border border-ctp-surface0 bg-ctp-crust"
  >
    <div
      class="flex justify-between items-center px-3 py-1.5 sm:px-4 sm:py-2 border-b border-ctp-surface0 text-ctp-subtext0"
    >
      <div class="flex items-center gap-2">
        <Icon :name="languageIcon" />
        <span
          :class="[
            'rounded-full px-2 py-0.5 text-xs',
            isOutput
              ? 'bg-ctp-overlay0/15 text-ctp-subtext0'
              : 'bg-ctp-blue/15 text-ctp-blue',
          ]"
          >{{ isOutput ? "output" : language }}</span
        >
      </div>
      <span
        v-if="filename"
        class="transition-opacity duration-200 group-hover:opacity-0"
      >
        {{ filename }}
      </span>
    </div>

    <pre
      :class="[
        $props.class,
        'relative overflow-x-auto rounded-b-md p-3 sm:p-4 !bg-transparent',
      ]"
    ><slot /></pre>

    <button
      type="button"
      :aria-label="copied ? 'Copied' : 'Copy code'"
      :title="copied ? 'Copied' : 'Copy code'"
      :class="[
        'absolute top-1 right-2 sm:top-2 flex items-center bg-ctp-surface0 text-xs px-2 py-1 rounded border border-ctp-surface1 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100 hover:bg-ctp-surface1 hover:text-ctp-text transition',
        copied ? 'opacity-100 text-ctp-green' : 'opacity-0 text-ctp-subtext1',
      ]"
      @click="copyToClipboard"
    >
      <Icon v-if="copied" name="uil:check-circle" />
      <Icon v-else name="uil:copy" />
    </button>
    <span class="sr-only" aria-live="polite">{{
      copied ? "Copied to clipboard" : ""
    }}</span>
  </div>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    code?: string;
    language?: string;
    filename?: string;
    highlights?: number[];
    meta?: string;
    class?: string;
  }>(),
  {
    code: "",
    language: "",
    filename: "",
    highlights: () => [],
    meta: "",
    class: "",
  },
);

const copied = ref(false);
let copiedTimer: ReturnType<typeof setTimeout> | undefined;

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(props.code);
    copied.value = true;
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => (copied.value = false), 1500);
  } catch (e) {
    console.error("Copy failed", e);
  }
};

onBeforeUnmount(() => clearTimeout(copiedTimer));

const isOutput = computed(() => !props.language || props.language === "text");

const languageIconMap: Record<string, string> = {
  bash: "mdi:console",
  sh: "mdi:console",
  shell: "mdi:console",
  python: "vscode-icons:file-type-python",
  javascript: "vscode-icons:file-type-js-official",
  typescript: "vscode-icons:file-type-ts",
  html: "vscode-icons:file-type-html",
  css: "vscode-icons:file-type-css",
  json: "vscode-icons:file-type-json",
  vue: "vscode-icons:file-type-vue",
};

const languageIcon = computed(() => {
  if (isOutput.value) return "mdi:text-box-outline";
  const lang = props.language.toLowerCase();
  return languageIconMap[lang] || "mdi:file-outline";
});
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
