<script setup lang="ts">
import { profile } from '~/utils/data/content'
import ProcessCycle from '~/components/ProcessCycle.vue'
import DraggableDonut from '~/components/DraggableDonut.vue'

useHead({
  title: `Process | ${profile.name}`,
  meta: [
    { name: 'description', content: 'Imagine, re-think, ship.' }
  ]
})
</script>

<template>
  <div class="flex flex-col w-full h-full">
    <ProcessCycle />
    
    <div class="flex-1 w-full relative border-t border-color mt-xl pt-xl">
      <div class="absolute inset-0 opacity-20 pointer-events-none" style="background-image: radial-gradient(var(--color-text-muted) 1px, transparent 1px); background-size: 20px 20px;"></div>
      <div class="flex items-center justify-center w-full h-full min-h-[500px]">
        <DraggableDonut />
      </div>
      <div class="absolute bottom-4 left-4 font-mono text-xs text-muted">
        Set-Theory Cartesian Plane Interaction
      </div>
    </div>
  </div>
</template>
