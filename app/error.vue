<template>
  <NuxtLayout
    name="post"
    :headline="is404 ? 'Page Not Found' : 'Something Went Wrong'"
    :tagline="`Error ${error.statusCode}`"
  >
    <BaseSection>
      <div class="flex flex-col items-center gap-4 text-center">
        <Icon
          :name="is404 ? 'uil:compass' : 'uil:exclamation-triangle'"
          class="size-12 text-ctp-mauve"
        />
        <ProseP class="max-w-md">
          {{
            is404
              ? "The page you're looking for doesn't exist. It may have moved, or the link might be broken."
              : "An unexpected error occurred. Please try again later."
          }}
        </ProseP>
        <div class="flex flex-wrap justify-center gap-3">
          <BaseButton variant="solid" @click="navigateTo('/')">
            Back Home
          </BaseButton>
          <BaseButton @click="navigateTo('/blog')">Read the Blog</BaseButton>
        </div>
      </div>
    </BaseSection>
    <BaseSection v-if="is404 && latest.length" title="Latest Posts">
      <ul class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <li v-for="post in latest" :key="post.path">
          <BlogPreview :post="post" />
        </li>
      </ul>
    </BaseSection>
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
