<template>
  <ClientOnly>
    <BaseNavButton
      :icon="isDark ? 'uil:sun' : 'uil:moon'"
      color="peach"
      :aria-label="label"
      :title="label"
      @click="toggle"
    />
    <template #fallback>
      <span class="block size-9 sm:mx-2" />
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
const isDark = ref(false);

const label = computed(
  () => `Switch to ${isDark.value ? "light" : "dark"} theme`,
);

onMounted(() => {
  isDark.value = document.documentElement.classList.contains("dark");
});

const apply = (dark: boolean) => {
  const classes = document.documentElement.classList;
  classes.toggle("dark", dark);
  classes.toggle("frappe", dark);
  classes.toggle("light", !dark);
  classes.toggle("latte", !dark);
};

const toggle = async () => {
  isDark.value = !isDark.value;
  localStorage.setItem("theme", isDark.value ? "dark" : "light");

  const root = document.documentElement;
  root.classList.add("theme-switching");

  if ("startViewTransition" in document) {
    await document.startViewTransition(() => apply(isDark.value)).finished;
  } else {
    apply(isDark.value);
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
  }

  root.classList.remove("theme-switching");
};
</script>
