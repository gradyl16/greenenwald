<template>
  <li
    role="option"
    :aria-selected="active"
    :class="[
      'flex cursor-pointer items-center gap-1.5 rounded-md p-1.5 text-sm transition-colors',
      active && 'bg-ctp-surface0/50',
    ]"
  >
    <Icon
      :name="result.path.includes('#') ? 'uil:paragraph' : 'uil:file-alt'"
      :class="[
        'size-5 shrink-0 transition-colors',
        active ? 'text-ctp-subtext1' : 'text-ctp-overlay1',
      ]"
    />
    <span class="truncate text-ctp-overlay1">
      <span class="text-ctp-text">
        <BlogSearchHighlight :parts="result.title" />
      </span>
      {{ " " }}
      <BlogSearchHighlight :parts="result.excerpt" />
    </span>
  </li>
</template>

<script setup lang="ts">
defineProps<{ result: SearchResult; active: boolean }>();
</script>
