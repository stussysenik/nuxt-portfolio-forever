<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { marked } from 'marked'
import { notesWithBacklinks } from '~/utils/data/notes'

const route = useRoute()
const slug = route.params.slug as string

const note = computed(() => notesWithBacklinks.find(n => n.slug === slug))

useHead({
  title: computed(() => note.value ? `${note.value.title} | Notes` : 'Post Not Found'),
  meta: [
    { name: 'description', content: computed(() => note.value?.excerpt || '') }
  ]
})

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const parsedContent = computed(() => {
  if (!note.value) return ''
  return marked.parse(note.value.content)
})
</script>

<template>
  <article v-if="note" class="max-w-prose mx-auto">
    <header class="mb-2xl border-b border-color-subtle pb-xl">
      <NuxtLink to="/blog" class="font-mono text-xs text-muted hover:text-accent inline-flex items-center gap-xs mb-lg transition-colors">
        &larr; Back to Notes
      </NuxtLink>
      
      <h1 class="text-3xl font-sans tracking-tight weight-bold mb-md leading-tight">{{ note.title }}</h1>
      
      <div class="flex flex-wrap items-center gap-sm">
        <time class="font-mono text-xs text-muted" :datetime="note.date">
          {{ formatDate(note.date) }}
        </time>
        <div v-if="note.tags && note.tags.length > 0" class="flex flex-wrap gap-xs ml-auto">
          <span v-for="tag in note.tags" :key="tag" class="font-mono text-2xs text-accent bg-accent-subtle px-1.5 py-0.5 rounded-sm">{{ tag }}</span>
        </div>
      </div>
    </header>

    <div class="prose prose-sm md:prose-base prose-invert prose-p:text-text-secondary prose-headings:text-text prose-a:text-accent hover:prose-a:text-accent-hover" v-html="parsedContent"></div>

    <footer v-if="note.backlinks && note.backlinks.length > 0" class="mt-2xl pt-xl border-t border-color-subtle">
      <h3 class="text-sm font-medium mb-sm">Related Notes</h3>
      <ul class="flex flex-col gap-xs">
        <li v-for="backlinkSlug in note.backlinks" :key="backlinkSlug">
          <NuxtLink :to="`/blog/${backlinkSlug}`" class="text-sm text-muted hover:text-accent transition-colors">
            {{ notesWithBacklinks.find(n => n.slug === backlinkSlug)?.title || backlinkSlug }}
          </NuxtLink>
        </li>
      </ul>
    </footer>
  </article>

  <div v-else class="py-2xl text-center">
    <h1 class="text-2xl font-bold mb-md">Post Not Found</h1>
    <p class="text-muted mb-lg">The note you are looking for does not exist or has been moved.</p>
    <NuxtLink to="/blog" class="text-accent hover:underline">Return to Notes</NuxtLink>
  </div>
</template>
