<script setup lang="ts">
import { ref, computed } from 'vue'
import { notes } from '~/utils/data/notes'

useHead({
  title: 'Notes | Portfolio Forever',
  meta: [
    { name: 'description', content: 'Atomic notes on WebGPU, graphics programming, creative technology, and design engineering.' }
  ]
})

const allTags = computed(() => {
  const tagsSet = new Set(notes.flatMap(note => note.tags || []))
  return Array.from(tagsSet).sort()
})

const activeTag = ref<string | null>(null)

function toggleTag(tag: string) {
  activeTag.value = activeTag.value === tag ? null : tag
}

const filteredNotes = computed(() => {
  if (activeTag.value) {
    return notes.filter(note => (note.tags || []).includes(activeTag.value!))
  }
  return notes
})

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>

<template>
  <article class="max-w-3xl">
    <header class="mb-2xl">
      <h1 class="text-3xl font-sans tracking-tight weight-bold">Notes</h1>
      <div class="flex items-center justify-between mt-xs">
        <span class="text-xs text-muted">{{ filteredNotes.length }} entries</span>
        <span class="font-mono text-3xs text-subtle">
          Powered by
          <a href="https://github.com/stussysenik/portfolio-forever" target="_blank" rel="noopener noreferrer" class="text-accent hover:underline">
            Sanity CMS + Markdown &rarr;
          </a>
        </span>
      </div>

      <div v-if="allTags.length > 0" class="flex flex-wrap gap-xs mt-lg">
        <button 
          @click="activeTag = null" 
          class="font-mono text-3xs px-2 py-1 rounded-sm border border-color bg-transparent cursor-pointer transition-all hover:border-accent hover:text-text"
          :class="!activeTag ? 'bg-accent text-white border-accent' : 'text-muted'"
        >
          all
        </button>
        <button 
          v-for="tag in allTags" 
          :key="tag"
          @click="toggleTag(tag)" 
          class="font-mono text-3xs px-2 py-1 rounded-sm border border-color bg-transparent cursor-pointer transition-all hover:border-accent hover:text-text"
          :class="activeTag === tag ? 'bg-accent text-white border-accent' : 'text-muted'"
        >
          {{ tag }}
        </button>
      </div>
    </header>

    <div class="flex flex-col gap-md">
      <article v-for="note in filteredNotes" :key="note.slug" class="border-b border-color-subtle transition-colors hover:border-accent">
        <NuxtLink :to="`/blog/${note.slug}`" class="block py-lg transition-transform hover:translate-x-1">
          <div class="mb-sm">
            <h2 class="text-base font-medium text-text leading-snug mb-0 transition-colors hover:text-accent">{{ note.title }}</h2>
            <p v-if="note.excerpt" class="text-sm text-muted leading-relaxed mt-xs line-clamp-2">{{ note.excerpt }}</p>
          </div>
          <div class="flex flex-wrap items-center gap-sm">
            <time class="font-mono text-2xs text-muted" :datetime="note.publishedAt">
              {{ formatDate(note.publishedAt) }}
            </time>
            <span class="font-mono text-3xs text-subtle">{{ note.readTime }} min read</span>
            <div v-if="note.tags && note.tags.length > 0" class="flex flex-wrap gap-xs ml-auto">
              <span v-for="tag in note.tags.slice(0, 3)" :key="tag" class="font-mono text-3xs text-accent bg-accent-subtle px-1 py-0.5 rounded-sm">{{ tag }}</span>
              <span v-if="note.tags.length > 3" class="font-mono text-3xs text-subtle">+{{ note.tags.length - 3 }}</span>
            </div>
          </div>
        </NuxtLink>
      </article>

      <div v-if="filteredNotes.length === 0" class="py-2xl text-center">
        <p class="text-sm text-muted">No posts with this tag yet. Check back soon.</p>
      </div>
    </div>
  </article>
</template>
