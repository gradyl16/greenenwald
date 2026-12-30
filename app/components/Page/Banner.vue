<template>
  <Transition name="fade" mode="out-in">
    <HomeHero v-if="isHome" key="home" class="mt-2" />
    <BaseContainer v-else :key="content.headline" class="mt-2 text-center">
      <ProseH1 class="mx-auto">{{ content.headline }}</ProseH1>
      <p class="mt-2 text-ctp-pink">{{ content.tagline }}</p>
      <slot />
    </BaseContainer>
  </Transition>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{ headline?: string; tagline?: string }>(),
  { headline: undefined, tagline: undefined },
);

const route = useRoute();

const isHome = computed(() => !props.headline && route.path === "/");
const content = computed(() =>
  props.headline
    ? { headline: props.headline, tagline: props.tagline ?? "" }
    : { headline: "Mental Overflow", tagline: "A hacker's blog" },
);
</script>
