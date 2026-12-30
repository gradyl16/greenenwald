<template>
  <Transition name="fade" mode="out-in">
    <BaseContainer :key="route.path" compact class="mt-2">
      <div class="flex items-center justify-between gap-2">
        <nav aria-label="Main">
          <ul class="flex flex-wrap items-center">
            <li v-for="item in items" :key="item.to">
              <NavigationItem :item="item" :active="isActive(item)" />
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
  { label: "Home", icon: "uil:home", iconClass: "text-ctp-pink", to: "/" },
  {
    label: "Blog",
    icon: "uil:laptop",
    iconClass: "text-ctp-blue",
    to: "/blog",
  },
  {
    label: "CV",
    icon: "uil:file-alt",
    iconClass: "text-ctp-teal",
    to: "/Greenenwald_CV_2026.pdf",
    target: "_blank",
    external: true,
  },
];

const isBlog = computed(() => route.path.startsWith("/blog"));

const isActive = (item: MenuItem) =>
  !item.external &&
  (item.to === "/" ? route.path === "/" : route.path.startsWith(item.to));
</script>
