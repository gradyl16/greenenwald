<template>
  <Transition name="fade" mode="out-in">
    <BaseContainer :key="route.path" compact class="mt-2">
      <div class="flex items-center justify-between gap-2">
        <nav aria-label="Main">
          <ul class="flex flex-wrap items-center">
            <li v-for="item in items" :key="item.to">
              <BaseNavButton
                :to="item.to"
                :icon="item.icon"
                :color="item.color"
                :active="isActive(item.to)"
              >
                {{ item.label }}
              </BaseNavButton>
            </li>
          </ul>
        </nav>
        <div class="flex items-center">
          <BlogSearch v-if="isBlog" />
          <PageThemeToggle />
        </div>
      </div>
    </BaseContainer>
  </Transition>
</template>

<script setup lang="ts">
const route = useRoute();

const items: MenuItem[] = [
  { label: "Home", icon: "uil:home", color: "pink", to: "/" },
  { label: "Blog", icon: "uil:laptop", color: "blue", to: "/blog" },
  {
    label: "CV",
    icon: "uil:file-alt",
    color: "teal",
    to: "/Greenenwald_CV_2026.pdf",
  },
];

const isBlog = computed(() => route.path.startsWith("/blog"));

const isActive = (to: string) =>
  !isExternalUrl(to) &&
  (to === "/" ? route.path === "/" : route.path.startsWith(to));
</script>
