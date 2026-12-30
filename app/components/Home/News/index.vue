<template>
  <BaseSection title="News">
    <HomeNewsList :items="visible" />
    <template v-if="folded.length">
      <BaseCollapse :id="foldId" :open="expanded">
        <HomeNewsList :items="folded" class="border-t border-ctp-surface0" />
      </BaseCollapse>
      <HomeNewsToggle
        v-model="expanded"
        :items="folded"
        :aria-controls="foldId"
      />
    </template>
  </BaseSection>
</template>

<script setup lang="ts">
const entries: NewsItem[] = [
  {
    label: "Passed the Qualifying Exam",
    icon: "uil:presentation-check",
    date: "2026-10",
    content:
      "Thanks to hard work and my amazing committee, I am now officially a Ph.D. candidate! My presentation on adversarial web tracking in the online advertising industry was well received, and will serve as a good starting point for my upcoming thesis research.",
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
      "I received my bachelor's degree in computer science from the University of Illinois at Chicago. I graduated with summa cum laude Latin honors, finishing with a GPA of 3.92.",
  },
  {
    label: "Committed to Ph.D. Program @ UIUC",
    date: "2024-03",
    icon: "uil:lock",
    content:
      "After deep consideration, I've decided to attend the University of Illinois at Urbana-Champaign to pursue my Ph.D. in computer science. I will broadly study cybersecurity, starting in the fall of 2024.",
  },
  {
    label: "First Internship",
    date: "2023-12",
    icon: "uil:rocket",
    content:
      "I accepted a winter sprinternship at Nvisia! I will be working as a DevSecOps engineer on an internal profile building service that will aid in marketing their consultants to clients, getting exposure to Azure cloud platforms along the way.",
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

const expanded = ref(false);
const foldId = useId();
</script>
