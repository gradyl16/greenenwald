<template>
  <BaseContainer class="hero">
    <div
      class="flex flex-col items-center gap-6 text-center sm:flex-row-reverse sm:justify-center sm:gap-16 lg:gap-20 sm:p-4 sm:text-start"
    >
      <PagePortrait class="hero-item shrink-0" />
      <div class="flex flex-col items-center gap-3 sm:items-start">
        <ProseH1 class="hero-item">Dylen Greenenwald</ProseH1>
        <p class="hero-item text-lg text-balance text-ctp-text sm:text-2xl">
          Advertisers follow you. I follow them back.
        </p>
        <p class="hero-item text-ctp-subtext0">
          Ph.D. candidate in computer science at UIUC
        </p>
        <p class="hero-item flex items-center gap-1.5 text-ctp-subtext1">
          <Icon name="uil:envelope" class="size-4" />
          dgree21 [at] illinois [dot] edu
        </p>
        <div class="hero-actions">
          <div class="min-h-0">
            <div
              class="hero-item flex justify-center gap-4 pt-6 sm:justify-start"
            >
              <BaseButton to="/blog" variant="solid">Read the Blog</BaseButton>
              <BaseButton :to="CV_URL" icon="uil:file-alt">CV</BaseButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  </BaseContainer>
</template>

<script setup lang="ts">
if (import.meta.server) useHead({ script: [{ innerHTML: INTRO_SCRIPT }] });
</script>

<style>
.intro,
.intro-out {
  overflow: hidden;
  scrollbar-gutter: stable;
}
.intro {
  background-color: color-mix(
    in srgb,
    var(--color-ctp-crust) 60%,
    var(--color-ctp-base)
  );
}
.intro-out {
  --wait: 0.25s;
  background-color: var(--color-ctp-base);
  transition: background-color 0.9s var(--wait);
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
.intro-out .hero {
  transition:
    translate 0.9s cubic-bezier(0.65, 0, 0.35, 1) var(--wait),
    scale 0.9s cubic-bezier(0.65, 0, 0.35, 1) var(--wait),
    background-color 0.4s calc(var(--wait) + 0.5s),
    border-color 0.4s calc(var(--wait) + 0.5s);
}
@media (width >= 80rem) {
  .intro .hero {
    scale: 1.15;
  }
}

:is(.intro, .intro-out) .hero-item {
  animation: hero-in 1.2s cubic-bezier(0.16, 1, 0.3, 1) both;
}
.hero-actions {
  display: none;
  margin-top: -0.75rem;
}
.intro .hero-actions {
  display: grid;
  grid-template-rows: 1fr;
}
.intro-out .hero-actions {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition:
    grid-template-rows 0.9s cubic-bezier(0.65, 0, 0.35, 1) var(--wait),
    opacity var(--wait);
}

.hero-item:nth-child(2) {
  animation-delay: 0.35s;
}
.hero-item:nth-child(3) {
  animation-delay: 0.5s;
}
.hero-item:nth-child(4) {
  animation-delay: 0.65s;
}
.hero-actions .hero-item {
  animation-delay: 0.8s;
}
h1.hero-item {
  animation-delay: 0.2s;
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
.intro-out main > :not(.hero),
.intro-out footer {
  transition: filter 0.9s var(--wait);
}
:is(.intro, .intro-out) main::before {
  content: "";
  position: fixed;
  inset: 0;
  z-index: 40;
  background-color: color-mix(in srgb, var(--color-ctp-crust) 60%, transparent);
}
:is(.intro, .intro-out) main::after {
  content: "Scroll or click to continue ↓";
  position: fixed;
  inset: auto 0 2rem;
  z-index: 50;
  text-align: center;
  color: var(--color-ctp-subtext0);
  animation: hero-in 1.2s 1.4s both;
}
@media (pointer: coarse) {
  :is(.intro, .intro-out) main::after {
    content: "Swipe or tap to continue ↓";
  }
}
.intro-out main::before,
.intro-out main::after {
  opacity: 0;
  transition: opacity 0.9s var(--wait);
}
.intro-out main::after {
  animation: none;
  transition: opacity var(--wait);
}
</style>
