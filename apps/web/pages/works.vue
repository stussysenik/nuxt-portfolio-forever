<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { profile } from '~/utils/data/content'

useHead({
  title: `Works | ${profile.name}`,
  meta: [
    { name: 'description', content: `Live project showcases by ${profile.name}` }
  ]
})

interface Project {
  title: string
  url: string
  category?: string
  preview?: string
  launch?: boolean
  viewport?: number
  hidden?: boolean
}

const projects: Project[] = [
  { title: "clean typewriter", url: "https://clean-writer.vercel.app", category: "tool" },
  { title: "iPod emulator", url: "https://ipod-music.vercel.app/3d", category: "tool" },
  { title: "AR dance game filter", url: "https://bboy-filter.vercel.app", category: "AR/XR", hidden: true },
  { title: "FYOA: Find your own answer", url: "https://perplexica.stussysenik.com", category: "music", launch: true, hidden: true },
  { title: "Spinning wheel AR filter", url: "https://spinning-wheel-filter.vercel.app", category: "AR/XR", hidden: true },
  { title: "BYOA: Build your own algorithm", url: "https://curate-your-own-network.stussysenik.com/guest", category: "personal software", hidden: true },
  { title: "DVD corner classic", url: "https://dvd-video-animation.vercel.app", category: "art" },
  { title: "Untangle your problem", url: "https://uyr-problem.vercel.app", category: "tool" },
  { title: "checklisting..", url: "https://infinite-checklist.vercel.app", category: "tool" },
  { title: "PH-213 physics course visualizations", url: "https://ph213.vercel.app", category: "science" },
  { title: "creative block flashcard", url: "https://creative-block.vercel.app", category: "art" },
  { title: "@WAVELENGTH RADIO", url: "https://wavelength-radio.vercel.app", category: "music DJ" },
]

const visibleProjects = projects.filter(p => !p.hidden)
const EMBED_VIEWPORT = 1280

const loaded = ref<Record<number, boolean>>({})
const errored = ref<Record<number, boolean>>({})
const gate = ref(0)
const workColors = ref<Record<string, string>>({})

function settle(i: number) {
  if (loaded.value[i]) return
  loaded.value[i] = true
  if (i >= gate.value) gate.value = i + 1
}

function fail(i: number) {
  errored.value[i] = true
  settle(i)
}

// Emulate frameScale ResizeObserver logic
const frameScales = ref<Record<number, number>>({})

function onFrameResize(entries: ResizeObserverEntry[]) {
  for (const entry of entries) {
    const el = entry.target as HTMLElement
    const index = Number(el.dataset.index)
    const viewport = Number(el.dataset.viewport) || EMBED_VIEWPORT
    frameScales.value[index] = el.clientWidth / viewport
  }
}

let ro: ResizeObserver
onMounted(() => {
  ro = new ResizeObserver(onFrameResize)
  document.querySelectorAll('.embed-frame').forEach(el => ro.observe(el))
  
  // Progress gate periodically just in case
  const timer = setInterval(() => {
    const active = gate.value
    if (active >= visibleProjects.length || loaded.value[active]) return
    const delay = visibleProjects[active].launch ? 0 : 5000
    setTimeout(() => settle(active), delay)
  }, 1000)
  
  onUnmounted(() => {
    ro.disconnect()
    clearInterval(timer)
  })
})

function embedStyle(project: Project, index: number): string {
  const w = project.viewport ?? EMBED_VIEWPORT
  const h = Math.round((w * 10) / 16)
  const scale = frameScales.value[index] ?? (420 / w)
  return `width:${w}px;height:${h}px;transform:scale(${scale});transform-origin:top left;`
}
</script>

<template>
  <section class="mb-section-gap">
    <div class="flex items-baseline gap-sm mb-xl pb-sm border-b border-color">
      <span class="text-accent text-sm">◆</span>
      <h1 class="text-3xl font-sans tracking-tight weight-bold uppercase">WORKS</h1>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-xl">
      <div v-for="(project, i) in visibleProjects" :key="project.title" class="flex flex-col gap-sm">
        <div
          class="embed-frame relative aspect-[16/10] rounded-md overflow-hidden border border-color bg-surface shadow-sm transition-shadow hover:shadow-md"
          :data-index="i"
          :data-viewport="project.viewport"
          :style="workColors[project.title] ? `border-color: ${workColors[project.title]}; box-shadow: 0 0 12px ${workColors[project.title]}55;` : ''"
        >
          <template v-if="project.launch">
            <a
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="absolute inset-0 flex items-center justify-center bg-bg-alt no-underline z-10 transition-colors hover:bg-black/5"
            >
              <span class="font-mono text-sm font-medium text-text bg-surface border border-color px-lg py-sm rounded-sm shadow-sm transition-transform hover:-translate-y-[1px]">Visit →</span>
            </a>
          </template>
          <template v-else-if="project.preview && !errored[i]">
            <a
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="absolute inset-0 block z-10"
            >
              <img
                v-if="i <= gate"
                :src="project.preview"
                :alt="project.title"
                class="w-full h-full object-cover object-top"
                @load="settle(i)"
                @error="fail(i)"
              />
            </a>
          </template>
          <template v-else-if="!project.preview && !errored[i]">
            <iframe
              v-if="i <= gate"
              :src="project.url"
              :title="project.title"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin"
              referrerpolicy="strict-origin-when-cross-origin"
              class="absolute inset-0 border-none pointer-events-none"
              :style="embedStyle(project, i)"
              @load="settle(i)"
              @error="fail(i)"
              tabindex="-1"
            ></iframe>
            <a
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="absolute inset-0 flex items-center justify-center bg-transparent no-underline z-10 transition-colors hover:bg-black/15"
            >
              <span class="font-mono text-sm font-medium text-white bg-black/70 px-lg py-sm rounded-sm opacity-0 translate-y-1 transition-all hover:opacity-100 hover:translate-y-0">Visit →</span>
            </a>
          </template>
          <template v-else>
            <a
              :href="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="absolute inset-0 flex items-center justify-center bg-bg-alt no-underline z-10 transition-colors hover:bg-black/5"
            >
              <span class="font-mono text-sm font-medium text-text bg-surface border border-color px-lg py-sm rounded-sm shadow-sm transition-transform hover:-translate-y-[1px]">Visit →</span>
            </a>
          </template>

          <div v-if="!loaded[i]" class="absolute inset-0 bg-bg-alt z-0">
            <div class="absolute inset-0 bg-gradient-to-r from-transparent via-surface to-transparent bg-[length:200%_100%] animate-shimmer"></div>
          </div>
        </div>
        <div class="flex items-baseline justify-between gap-sm px-xs">
          <span class="text-sm weight-medium text-text">{{ project.title }}</span>
          <x-badge v-if="project.category">{{ project.category }}</x-badge>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
.animate-shimmer {
  animation: shimmer 1.8s ease-in-out infinite;
}
</style>
