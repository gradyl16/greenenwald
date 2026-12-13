<template>
  <NuxtLayout
    name="post"
    :headline="is404 ? 'Page Not Found' : 'Something Went Wrong'"
    :tagline="`Error ${error.statusCode}`"
  >
    <ProseSection>
      <BaseContainer class="flex flex-col items-center text-center">
        <Icon
          :name="is404 ? 'uil:compass' : 'uil:exclamation-triangle'"
          class="size-12 text-ctp-mauve"
        />
        <ProseP class="mt-4 max-w-md">
          {{
            is404
              ? "The page you're looking for doesn't exist. It may have moved, or the link might be broken."
              : "An unexpected error occurred. Please try again later."
          }}
        </ProseP>
        <div class="mt-4 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            class="rounded-full bg-ctp-mauve px-5 py-2 font-semibold text-ctp-base transition-all duration-300 hover:brightness-110"
            @click="navigateTo('/')"
          >
            Back Home
          </button>
          <button
            type="button"
            class="rounded-full border border-ctp-surface1 px-5 py-2 font-semibold text-ctp-subtext1 transition-colors duration-300 hover:bg-ctp-surface0 hover:text-ctp-text"
            @click="navigateTo('/blog')"
          >
            Read the Blog
          </button>
        </div>
      </BaseContainer>
    </ProseSection>
    <ProseSection v-if="is404 && latest.length">
      <BaseContainer>
        <ProseH2>Latest Posts</ProseH2>
        <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <li v-for="post in latest" :key="post.path">
            <BlogPreview :post="post" />
          </li>
        </ul>
      </BaseContainer>
    </ProseSection>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from "#app";

const props = defineProps<{ error: NuxtError }>();

const is404 = computed(() => props.error.statusCode === 404);

const { data: posts } = await usePostList();
const latest = computed(() => (posts.value ?? []).slice(0, 3));

const nuxtApp = useNuxtApp();
const router = useRouter();

const fadeIn = () => {
  const root = document.getElementById("__nuxt");
  if (!root) return;
  root.classList.remove("app-leave");
  root.classList.add("app-enter");
  root.addEventListener(
    "animationend",
    () => root.classList.remove("app-enter"),
    { once: true },
  );
};

let removeGuard: (() => void) | undefined;

onMounted(() => {
  if (!nuxtApp.isHydrating) fadeIn();
  removeGuard = router.beforeEach(async () => {
    document.getElementById("__nuxt")?.classList.add("app-leave");
    await new Promise((resolve) => setTimeout(resolve, 300));
  });
});

onBeforeUnmount(() => {
  removeGuard?.();
  fadeIn();
});

useSeoMeta({
  title: () => `${props.error.statusCode} | Dylen Greenenwald`,
  robots: "noindex",
});
</script>
