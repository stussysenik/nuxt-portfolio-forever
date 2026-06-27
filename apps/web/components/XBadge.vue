<script setup lang="ts">
// Temporary Vue wrapper for x-badge until Lit component is fully injected
</script>

<template>
  <span class="x-badge font-mono text-3xs uppercase tracking-wider text-accent bg-accent-subtle px-1.5 py-0.5 rounded-sm">
    <slot />
  </span>
</template>

<style scoped>
.x-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-accent);
}
</style>
