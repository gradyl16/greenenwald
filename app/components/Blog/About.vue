<template>
  <BaseSection title="About">
    <ProseP class="mb-4">
      <strong>Mental Overflow</strong> is where I put the things that no longer
      fit in my head. I study web privacy for a living, so a lot of it is about
      how you're tracked online and what you can do about it. The rest is
      whatever I've been taking apart lately.
    </ProseP>
    <ProseUl>
      <li v-for="topic in topics" :key="topic.label">
        <ProseA
          v-if="topic.tag"
          :href="`/blog?tag=${encodeURIComponent(topic.tag)}`"
          class="font-semibold"
          @click="showPosts"
          >{{ topic.label }}</ProseA
        >
        <strong v-else class="font-semibold text-ctp-text">{{
          topic.label
        }}</strong
        >: {{ topic.text }}
      </li>
    </ProseUl>
    <ProseP>
      I try to explain things from the ground up, so you don't need a security
      background to follow along. If I got something wrong, please tell me! To
      hear about new posts, subscribe to the
      <ProseA href="/blog/rss.xml">RSS feed</ProseA>.
    </ProseP>
  </BaseSection>
</template>

<script setup lang="ts">
const topics: { label: string; text: string; tag?: string }[] = [
  {
    label: "Privacy and tracking",
    text: "how ads, browsers and even sounds identify you",
    tag: "privacy",
  },
  {
    label: "Breaking things",
    text: "pentesting, web security and CTFs",
    tag: "ctf",
  },
  {
    label: "Locks",
    text: "physical security counts too!",
    tag: "locksport",
  },
  {
    label: "How stuff works",
    text: "passkeys, audio stacks and other rabbit holes",
  },
  {
    label: "Homelab",
    text: "self-hosting things I could have just paid for",
  },
  {
    label: "Cars",
    text: "hardware hacking, but with more grease",
  },
  {
    label: "Sleight of hand",
    text: "social engineering with a deck of cards",
  },
];

const showPosts = () =>
  document.getElementById("recent")?.scrollIntoView({ behavior: "smooth" });
</script>
