<template>
  <Transition name="fade" mode="out-in">
    <BaseContainer :key="content.headline" class="mt-2 text-center">
      <ProseH1 class="mx-auto">{{ content.headline }}</ProseH1>
      <p class="!text-ctp-pink mt-2">{{ content.tagline }}</p>
      <slot />
      <NuxtPicture
        v-if="!isBlog && !headline"
        class="mt-5 flex justify-center sm:hidden"
        src="/images/portrait.webp"
        alt="Portrait of Dylen Greenenwald"
        :img-attrs="{
          class:
            'size-32 rounded-full object-cover object-[50%_15%] ring-2 ring-ctp-surface1',
        }"
      />
    </BaseContainer>
  </Transition>
</template>

<script setup lang="ts">
const props = defineProps<{ headline?: string; tagline?: string }>();

const route = useRoute();

const isBlog = computed(() => route.path.startsWith("/blog"));
const content = computed(() => {
  if (props.headline) {
    return { headline: props.headline, tagline: props.tagline ?? "" };
  }
  return isBlog.value
    ? { headline: "Mental Overflow", tagline: "A hacker's blog" }
    : {
        headline: "Dylen Greenenwald",
        tagline: "dgree21 [at] illinois [dot] edu",
      };
});
</script>
