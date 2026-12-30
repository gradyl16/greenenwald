<template>
  <NuxtPicture
    src="/images/portrait.webp"
    alt="Portrait of Dylen Greenenwald"
    sizes="128px sm:160px"
    :img-attrs="{
      class:
        'portrait size-32 rounded-full object-cover object-top sm:h-60 sm:w-40 sm:rounded-3xl',
    }"
  />
</template>

<style>
.portrait {
  box-shadow: 0 0 0.25rem 0.35rem var(--color-ctp-surface0);
}
</style>
