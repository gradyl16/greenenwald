<template>
  <BaseCard>
    <BaseCardTitle as="h4" :to="pub.pdf">{{ pub.title }}</BaseCardTitle>
    <PublicationAuthors :authors="pub.authors" class="mt-2" />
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
    <PublicationAward v-if="pub.award" class="mt-3">
      {{ pub.award.title }}
    </PublicationAward>
  </BaseCard>
</template>

<script setup lang="ts">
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
</script>
