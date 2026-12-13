<template>
  <div>
    <ProseSection id="about">
      <BaseContainer>
        <BlogAbout />
      </BaseContainer>
    </ProseSection>

    <ProseSection id="recent">
      <BaseContainer>
        <BlogRecents />
      </BaseContainer>
    </ProseSection>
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
