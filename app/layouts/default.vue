<template>
  <PageWrapper>
    <ProseMain>
      <PageBanner />
      <NavigationMenu />
      <div id="content" tabindex="-1" class="outline-none">
        <slot />
      </div>
    </ProseMain>
    <PageFooter />
  </PageWrapper>
</template>
