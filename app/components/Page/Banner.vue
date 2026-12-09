<template>
  <BaseContainer class="mt-2 text-center">
    <Transition name="fade" mode="out-in">
      <div :key="isBlog ? 'blog' : 'home'">
        <ProseH1 class="mx-auto">{{ content.headline }}</ProseH1>
        <p class="!text-ctp-pink mt-2">{{ content.tagline }}</p>
      </div>
    </Transition>
  </BaseContainer>
</template>

<script setup lang="ts">
const route = useRoute();

const isBlog = computed(() => route.path.startsWith("/blog"));
const content = computed(() =>
  isBlog.value
    ? { headline: "Mental Overflow", tagline: "A hacker's blog" }
    : {
        headline: "Dylen Greenenwald",
        tagline: "dgree21 [at] illinois [dot] edu",
      },
);
</script>
