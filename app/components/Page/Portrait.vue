<template>
  <NuxtPicture
    src="/images/portrait.webp"
    alt="Portrait of Dylen Greenenwald"
    sizes="144px sm:160px"
    :img-attrs="{
      class: 'portrait aspect-2/3 w-36 rounded-3xl object-cover sm:w-40',
    }"
  />
</template>

<style>
.portrait {
  box-shadow: 0 0 0.25rem 0.35rem var(--color-ctp-surface0);
}
</style>
