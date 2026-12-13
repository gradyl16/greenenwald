<template>
  <ClientOnly>
    <button
      type="button"
      :aria-label="`Switch to ${isDark ? 'light' : 'dark'} theme`"
      :title="`Switch to ${isDark ? 'light' : 'dark'} theme`"
      class="flex items-center p-2 sm:mx-2 rounded-xl text-ctp-subtext1 hover:text-ctp-text hover:bg-ctp-surface0 transition-all duration-300"
      @click="toggle"
    >
      <Icon
        :name="isDark ? 'uil:sun' : 'uil:moon'"
        class="w-5 h-5 text-ctp-peach"
      />
    </button>
    <template #fallback>
      <span class="block size-9 sm:mx-2" />
    </template>
  </ClientOnly>
</template>

<script setup lang="ts">
const isDark = ref(false);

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
  // const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // if ("startViewTransition" in document && !reduce) {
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
