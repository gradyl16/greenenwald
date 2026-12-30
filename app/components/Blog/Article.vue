<template>
  <BaseSection>
    <div
      :class="
        toc.length > 0 && 'lg:grid lg:grid-cols-[minmax(0,1fr)_14rem] lg:gap-10'
      "
    >
      <article class="min-w-0">
        <BlogToc
          v-if="toc.length"
          :links="toc"
          collapsible
          class="mb-6 lg:hidden"
        />
        <ContentRenderer :value="page" />
        <BlogPostNav :current="page.path" />
      </article>
      <aside v-if="toc.length" class="hidden lg:block">
        <BlogToc :links="toc" class="sticky top-6" />
      </aside>
    </div>
  </BaseSection>
</template>

<script setup lang="ts">
import type { BlogCollectionItem } from "@nuxt/content";

const props = defineProps<{ page: BlogCollectionItem }>();

const toc = computed<TocLink[]>(() => props.page.body?.toc?.links ?? []);
</script>
