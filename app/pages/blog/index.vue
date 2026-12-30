<template>
  <div>
    <BaseSection id="about" title="About">
      <BlogAbout />
    </BaseSection>
    <BaseSection id="recent" title="Recent">
      <BlogRecents />
    </BaseSection>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: "Mental Overflow | Dylen Greenenwald",
  ogTitle: "Mental Overflow",
  description:
    "A hacker's blog: security, privacy, and tech tutorials by Dylen Greenenwald.",
  ogDescription:
    "A hacker's blog: security, privacy, and tech tutorials by Dylen Greenenwald.",
});
</script>
