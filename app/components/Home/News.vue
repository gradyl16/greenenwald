<template>
  <BaseContainer>
    <ProseH2>News</ProseH2>
    <UAccordion :items="visible">
      <template #default="{ item }">
        <span>{{ item.label }}</span>
        <time
          v-if="item.date"
          :datetime="item.date"
          class="shrink-0 text-xs text-ctp-overlay1"
        >
          {{ formatMonth(item.date) }}
        </time>
      </template>
    </UAccordion>
    <template v-if="folded.length">
      <div
        :id="foldId"
        :inert="!expanded"
        :class="[
          'grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none',
          expanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        ]"
      >
        <div class="overflow-hidden">
          <UAccordion :items="folded" class="border-t border-ctp-surface0">
            <template #default="{ item }">
              <span>{{ item.label }}</span>
              <time
                v-if="item.date"
                :datetime="item.date"
                class="shrink-0 text-xs text-ctp-overlay1"
              >
                {{ formatMonth(item.date) }}
              </time>
            </template>
          </UAccordion>
        </div>
      </div>
      <button
        type="button"
        :aria-expanded="expanded"
        :aria-controls="foldId"
        class="flex w-full items-center border-t border-ctp-surface0 py-3.5 text-ctp-subtext0 transition-colors duration-300 hover:text-ctp-lavender"
        @click="expanded = !expanded"
      >
        <span
          :class="[
            'flex -space-x-2 overflow-hidden transition-all duration-300',
            expanded ? 'max-w-0 opacity-0' : 'me-3 max-w-40',
          ]"
          aria-hidden="true"
        >
          <span
            v-for="item in folded"
            :key="item.label"
            class="flex size-7 items-center justify-center rounded-full bg-ctp-surface0 ring-2 ring-ctp-mantle"
          >
            <Icon :name="item.icon!" :class="['size-4', item.ui.leadingIcon]" />
          </span>
        </span>
        <span class="text-base sm:text-lg">
          {{ expanded ? "Show less" : `${folded.length} more` }}
        </span>
        <Icon
          name="lucide:chevron-down"
          :class="[
            'ms-auto size-5 transition-transform duration-300',
            expanded && 'rotate-180',
          ]"
          aria-hidden="true"
        />
      </button>
    </template>
  </BaseContainer>
</template>

<script setup lang="ts">
import type { AccordionItem } from "@nuxt/ui";

const entries: (AccordionItem & { date?: string })[] = [
  {
    label: "Passed the Qualifying Exam",
    icon: "uil:presentation-check",
    date: "2026-10",
    content:
      "Thanks to hard work and my amazing committee, I am now officially a Ph.D. Candidate! My presentation on adversarial web tracking in the online advertising industry was well received, and will serve as a good starting point for my upcoming thesis research.",
  },
  {
    label: "Received First Award at PRISM '26",
    icon: "uil:trophy",
    date: "2026-02",
    content:
      "The wonderful group at the STS lab helped me earn an award on my first publication. Our paper was awarded the Palo Alto Networks Best Paper Runner-Up at the workshop for Provenance, Reasoning, and Investigation for Security in the Monitored Environment (PRISM 2026). I had the privilege of leading an interactive tutorial that walked workshop attendees through a provenance tracing exercise using Windows EDR telemetry. I am eternally grateful to Professor Bates for affording me the opportunity to work with this team on an awesome project.",
  },
  {
    label: "Published First Work at PRISM '26",
    icon: "uil:file-alt",
    date: "2026-02",
    content:
      "I'm excited to announce that I am an author on my first academic paper! Feel free to read it (linked below), but, in a nutshell, Windows' operating system design exacerbates the long-standing dependency explosion issue with provenance-based analysis. We propose some interesting graph tracing techniques to address this problem.",
  },
  {
    label: "Obtained B.S. in Computer Science @ UIC",
    date: "2024-05",
    icon: "uil:graduation-cap",
    content:
      "I received my Bachelor Degree in Computer Science from the University of Illinois at Chicago. I graduated with Summa Cum Laude Latin Honors, finishing with a GPA of 3.92.",
  },
  {
    label: "Committed to Ph.D. Program @ UIUC",
    date: "2024-03",
    icon: "uil:lock",
    content:
      "After deep consideration, I've decided to attend the University of Illinois at Urbana-Champaign to pursue my Ph.D. in Computer Science. I will broadly study cybersecurity, starting in the fall of 2024.",
  },
  {
    label: "First Internship",
    date: "2023-12",
    icon: "uil:rocket",
    content:
      "I accepted a winter sprinternship at Nvisia! I will be working as a DevSecOps Engineer on an internal profile building service that will aid in marketing their consultants to clients, getting exposure to Azure Cloud platforms along the way.",
  },
];

const ACCENTS = [
  "text-ctp-peach",
  "text-ctp-green",
  "text-ctp-blue",
  "text-ctp-pink",
  "text-ctp-teal",
  "text-ctp-mauve",
];
const VISIBLE = 2;

const items = entries.map((item, i) => ({
  ...item,
  ui: { leadingIcon: ACCENTS[i % ACCENTS.length] },
}));
const visible = items.slice(0, VISIBLE);
const folded = items.slice(VISIBLE);

const formatMonth = (date: string) =>
  new Date(`${date}-01T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });

const expanded = ref(false);
const foldId = useId();
</script>
