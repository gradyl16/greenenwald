<template>
  <BaseContainer class="hero">
    <div class="hero-layout">
      <PagePortrait class="hero-portrait hero-item shrink-0" />
      <div class="hero-text flex flex-col items-center gap-3 text-center">
        <ProseH1 class="hero-item">Dylen Greenenwald</ProseH1>
        <div class="hero-tagline space-y-3">
          <p class="hero-item text-lg text-balance text-ctp-text sm:text-2xl">
            Advertisers follow you. I follow them back.
          </p>
          <p class="hero-item text-ctp-subtext0">
            Ph.D. candidate in computer science at UIUC
          </p>
        </div>
        <p class="hero-item flex items-center gap-1.5 text-ctp-subtext1">
          <Icon name="uil:envelope" class="size-4" />
          dgree21 [at] illinois [dot] edu
        </p>
        <div class="hero-actions">
          <div class="hero-item flex gap-4 pt-3">
            <BaseButton to="/blog" variant="solid">Read the Blog</BaseButton>
            <BaseButton :to="CV_URL" icon="uil:file-alt">CV</BaseButton>
          </div>
        </div>
      </div>
    </div>
  </BaseContainer>
</template>

<script setup lang="ts">
if (import.meta.server) useHead({ script: [{ innerHTML: INTRO_SCRIPT }] });

onUnmounted(() =>
  document.documentElement.classList.remove("intro", "intro-out"),
);
</script>

<style>
.intro,
.intro-out {
  overflow: hidden;
  scrollbar-gutter: stable;
  background-color: var(--color-ctp-base);
  transition: background-color 0.9s;
}
.intro {
  background-color: color-mix(
    in srgb,
    var(--color-ctp-crust) 60%,
    var(--color-ctp-base)
  );
}

:is(.intro, .intro-out) .hero {
  position: relative;
  z-index: 50;
}
.intro .hero {
  translate: 0 calc(50dvh - 50% - 0.5rem);
  background-color: transparent;
  border-color: transparent;
}
.hero-portrait,
.hero-tagline,
.hero-actions {
  display: none;
}
.intro :is(.hero-portrait, .hero-tagline, .hero-actions) {
  display: block;
}
:is(.intro, .intro-out) .about-portrait {
  visibility: hidden;
}
.intro .hero-layout {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
}
@media (width >= 64rem) {
  .intro .hero-layout {
    flex-direction: row-reverse;
    justify-content: center;
    gap: 5rem;
  }
  .intro .hero-text {
    align-items: flex-start;
    text-align: start;
  }
}
@media (width >= 80rem) {
  .intro .hero {
    scale: 1.15;
  }
}

.intro .hero-item {
  animation: hero-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.intro h1.hero-item {
  animation-delay: 0.2s;
}
.intro .hero-tagline .hero-item {
  animation-delay: 0.35s;
}
.intro .hero-tagline .hero-item:last-child {
  animation-delay: 0.5s;
}
.intro .hero-text > p.hero-item {
  animation-delay: 0.65s;
}
.intro .hero-actions .hero-item {
  animation-delay: 0.8s;
}
@keyframes hero-in {
  from {
    opacity: 0;
    filter: blur(1rem);
    transform: translateY(2rem) scale(0.9);
  }
}

.intro main > :not(.hero),
.intro footer {
  filter: blur(1.5rem);
}
:is(.intro, .intro-out) main::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 40;
  background-color: color-mix(in srgb, var(--color-ctp-crust) 60%, transparent);
  transition: opacity 0.9s;
}
.intro-out:not(.intro) main::before {
  opacity: 0;
}
.intro main::after {
  content: "Scroll or click to continue ↓";
  position: fixed;
  inset: auto 0 2rem;
  z-index: 50;
  text-align: center;
  color: var(--color-ctp-subtext0);
  animation: hero-in 1.2s 1.4s both;
}
@media (pointer: coarse) {
  .intro main::after {
    content: "Swipe or tap to continue ↓";
  }
}
.intro-out .hero-tagline,
.intro-out .hero-actions,
.intro-out main::after {
  opacity: 0;
  transition: opacity 0.25s;
}
.intro-out main::after {
  animation: none;
}
</style>
