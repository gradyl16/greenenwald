<template>
  <NuxtLayout name="post">
    <ProseSection>
      <BaseContainer class="flex flex-col items-center text-center">
        <ProseH2>{{
          is404 ? "Page Not Found" : "Something Went Wrong"
        }}</ProseH2>
        <ProseP>
          {{
            is404
              ? "Oops! The content you're looking for doesn't exist."
              : "An unexpected error occurred. Please try again later."
          }}
        </ProseP>
        <button
          class="inline-block px-5 py-2.5 mt-2 font-semibold text-ctp-crust bg-linear-120 from-ctp-pink to-ctp-mauve rounded-full hover:brightness-110 transition-all duration-300"
          @click="clearError({ redirect: backTo })"
        >
          {{ backLabel }}
        </button>
      </BaseContainer>
    </ProseSection>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const is404 = computed(() => props.error.statusCode === 404);
const route = useRoute();
const isBlog = computed(() => route.path.startsWith("/blog"));
const backTo = computed(() => (isBlog.value ? "/blog" : "/"));
const backLabel = computed(() => (isBlog.value ? "Back to Blog" : "Back Home"));

useSeoMeta({
  title: () => `${props.error.statusCode} | Dylen Greenenwald`,
  robots: "noindex",
});
</script>
