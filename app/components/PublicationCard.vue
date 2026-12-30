<template>
  <BaseCard>
    <BaseCardTitle as="h4" :to="pub.pdf">{{ pub.title }}</BaseCardTitle>
    <p class="mt-2 text-ctp-subtext1">
      <template v-for="author in authors" :key="author.name">
        <span
          :class="{
            'underline text-ctp-text': author.name === SELF,
          }"
          >{{ author.name }}</span
        >{{ author.sep }}
      </template>
    </p>
    <p class="text-ctp-subtext0">
      <span v-if="!pub.published" class="italic opacity-80">(To appear) </span>
      In the Proceedings of the
      <ProseA :href="pub.venue.url" underline>{{ pub.venue.name }}</ProseA>
    </p>
    <p class="mt-1 text-xs text-ctp-overlay1 sm:text-sm">
      {{ pub.venue.date }}, {{ pub.venue.loc }}
    </p>
    <ul class="mt-3 flex flex-wrap gap-2">
      <li v-for="link in links" :key="link.label">
        <BaseButton :to="link.to" :icon="link.icon" size="sm">
          {{ link.label }}
        </BaseButton>
      </li>
      <li>
        <BaseButton
          :icon="copied ? 'uil:check-circle' : 'uil:copy'"
          :icon-class="copied && 'text-ctp-green'"
          size="sm"
          @click="copy(bibtex)"
        >
          {{ copied ? "Copied!" : "BibTeX" }}
        </BaseButton>
        <span class="sr-only" aria-live="polite">
          {{ copied ? "BibTeX copied to clipboard" : "" }}
        </span>
      </li>
    </ul>
    <p
      v-if="pub.award"
      class="mt-3 w-fit rounded-2xl sm:rounded-full bg-linear-120 from-ctp-yellow/25 to-ctp-peach/25 text-ctp-text dark:from-ctp-yellow dark:to-ctp-peach dark:text-ctp-crust px-3 py-1 text-xs sm:text-sm font-semibold flex items-center gap-2"
    >
      {{ pub.award.title }}
      <Icon name="uil:trophy" size="1em" mode="svg" />
    </p>
  </BaseCard>
</template>

<script setup lang="ts">
const SELF = "Dylen Greenenwald";

const props = defineProps<{ pub: Publication }>();

const { copied, copy } = useCopy();

const links = computed(() =>
  [
    { label: "PDF", icon: "uil:file-alt", to: props.pub.pdf },
    { label: "Slides", icon: "uil:presentation", to: props.pub.slides },
    { label: "Code", icon: "uil:github", to: props.pub.code },
  ].filter((link): link is typeof link & { to: string } => !!link.to),
);

const bibtex = computed(() => props.pub.bibtex ?? toBibtex(props.pub));

const authors = computed(() => {
  const list = props.pub.authors;
  const n = list.length;
  return list.map((name, i) => {
    let sep = "";
    if (i < n - 2) sep = ", ";
    else if (i === n - 2) sep = n === 2 ? " and " : ", and ";
    return { name, sep };
  });
});
</script>
