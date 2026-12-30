<template>
  <BaseCard>
    <component
      :is="pub.pdf ? NuxtLink : 'div'"
      v-bind="
        pub.pdf
          ? { to: pub.pdf, target: '_blank', rel: 'noopener', external: true }
          : {}
      "
      class="group inline-block no-underline"
    >
      <ProseH4
        class="!my-0 max-sm:!text-[0.9375rem] !text-ctp-mauve transition-colors"
        :class="{ 'group-hover:!text-ctp-pink': pub.pdf }"
      >
        {{ pub.title }}
      </ProseH4>
    </component>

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
      <NuxtLink
        class="text-ctp-blue underline hover:text-ctp-sky transition-colors"
        :to="pub.venue.url"
        target="_blank"
        rel="noopener"
        external
      >
        {{ pub.venue.name }}
      </NuxtLink>
    </p>
    <p class="mt-1 text-xs sm:text-sm text-ctp-overlay1">
      {{ pub.venue.date }}, {{ pub.venue.loc }}
    </p>
    <ul class="mt-3 flex flex-wrap gap-2 text-xs">
      <li v-for="link in links" :key="link.label">
        <NuxtLink
          :to="link.to"
          target="_blank"
          rel="noopener"
          external
          :class="BUTTON"
        >
          <Icon :name="link.icon" class="size-3.5" />
          {{ link.label }}
        </NuxtLink>
      </li>
      <li>
        <button type="button" :class="BUTTON" @click="copy(bibtex)">
          <Icon
            :name="copied ? 'uil:check-circle' : 'uil:copy'"
            :class="['size-3.5', copied && 'text-ctp-green']"
          />
          {{ copied ? "Copied!" : "BibTeX" }}
        </button>
        <span class="sr-only" aria-live="polite">{{
          copied ? "BibTeX copied to clipboard" : ""
        }}</span>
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
import { NuxtLink } from "#components";

const SELF = "Dylen Greenenwald";

const props = defineProps<{
  pub: Publication;
}>();

const BUTTON =
  "flex items-center gap-1.5 rounded-full border border-ctp-surface1 px-3 py-1 text-ctp-subtext1 transition-colors hover:border-ctp-mauve/60 hover:bg-ctp-surface0 hover:text-ctp-text";

const links = computed(() =>
  [
    { label: "PDF", icon: "uil:file-alt", to: props.pub.pdf },
    { label: "Slides", icon: "uil:presentation", to: props.pub.slides },
    { label: "Code", icon: "uil:github", to: props.pub.code },
  ].filter((link): link is typeof link & { to: string } => !!link.to),
);

const bibtex = computed(() => props.pub.bibtex ?? toBibtex(props.pub));

const { copied, copy } = useCopy();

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
