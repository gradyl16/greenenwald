<template>
  <p
    class="flex w-fit items-center gap-2 rounded-2xl bg-linear-120 from-ctp-yellow/25 to-ctp-peach/25 px-3 py-1 text-xs font-semibold text-ctp-text sm:rounded-full sm:text-sm dark:from-ctp-yellow dark:to-ctp-peach dark:text-ctp-crust"
  >
    <slot />
    <Icon name="uil:trophy" size="1em" mode="svg" />
  </p>
</template>
