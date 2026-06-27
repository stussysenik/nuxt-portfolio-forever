<script setup>
import { useRoute } from 'vue-router'
import ShellHeader from '~/components/ShellHeader.vue'
import ShellFooter from '~/components/ShellFooter.vue'
import CommandPalette from '~/components/CommandPalette.vue'

const route = useRoute()
</script>

<template>
  <div class="app-root" :class="{ 'scroll-lock': route.path === '/process' }">
    <CommandPalette />
    <ShellHeader />
    <main class="shell-main">
      <slot />
    </main>
    <ShellFooter />
  </div>
</template>

<style scoped>
.app-root {
  min-height: 100vh;
}
.shell-main {
  padding-top: var(--space-4xl);
  padding-bottom: 100px;
  min-height: 100vh;
}
.scroll-lock {
  overflow: hidden;
  height: 100vh;
  width: 100vw;
}
</style>
