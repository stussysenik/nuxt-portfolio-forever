<script setup lang="ts">
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { works } from '~/utils/data/works'
// import { changeWorkColorWorkflow } from '~/utils/temporal' // Uncomment when temporal is ready

interface PaletteItem {
  id: string
  label: string
  detail: string
  href?: string
  refs?: string[]
  action?: () => void
}

const router = useRouter()

const PRESET_COLORS = [
  { name: 'orange', value: '#ff8c00' },
  { name: 'blue', value: '#007acc' },
  { name: 'green', value: '#22c55e' },
  { name: 'purple', value: '#a855f7' },
  { name: 'pink', value: '#ec4899' },
  { name: 'reset', value: '' }
]

const colorItems: PaletteItem[] = works.flatMap(work =>
  PRESET_COLORS.map(color => ({
    id: `color-${work.slug}-${color.name}`,
    label: `🎨 Set ${work.title} color to ${color.name}`,
    detail: `Change card accent border/shadow to ${color.name || 'default'} (Temporal Workflow)`,
    action: async () => {
      close()
      // await changeWorkColorWorkflow(work.title, color.value)
    }
  }))
)

const pages: PaletteItem[] = [
  { id: 'home', label: 'Home', detail: '/', href: '/' },
  { id: 'process', label: 'Process', detail: '/process — how I build', href: '/process', refs: ['works', 'talks', 'terminal'] },
  { id: 'works', label: 'Works', detail: '/works — projects & demos', href: '/works', refs: ['process', 'talks', 'labs'] },
  { id: 'talks', label: 'Talks', detail: '/talks — speaking & interviews', href: '/talks', refs: ['works', 'process'] },
  { id: 'blog', label: 'Blog', detail: '/blog — writing & notes', href: '/blog', refs: ['now', 'books'] },
  { id: 'photography', label: 'Photography', detail: '/photography — visual log', href: '/photography', refs: ['now', 'books', 'gallery'] },
  { id: 'books', label: 'Books', detail: '/books — what I read', href: '/books', refs: ['blog', 'likes'] },
  { id: 'likes', label: 'Likes', detail: '/likes — films, music, tools', href: '/likes', refs: ['books', 'gallery'] },
  { id: 'now', label: 'Now', detail: '/now — what I\'m doing', href: '/now', refs: ['process', 'blog'] },
  { id: 'cv', label: 'CV', detail: '/cv — experience & skills', href: '/cv', refs: ['works', 'talks'] },
  { id: 'gifts', label: 'Gifts', detail: '/gifts — creative exchange', href: '/gifts', refs: ['process'] },
  { id: 'terminal', label: 'Terminal', detail: '/terminal — CLI emulator', href: '/terminal', refs: ['os', 'scratchpad'] },
  { id: 'gallery', label: 'Gallery', detail: '/gallery — visual works', href: '/gallery', refs: ['photography', 'likes'] },
  { id: 'labs', label: 'Labs', detail: '/labs — experiments', href: '/labs', refs: ['works', 'terminal'] },
  { id: 'os', label: 'OS', detail: '/os — desktop simulation', href: '/os', refs: ['terminal', 'scratchpad'] },
  { id: 'scratchpad', label: 'Scratchpad', detail: '/scratchpad — notes', href: '/scratchpad', refs: ['terminal', 'os'] },
  { id: 'admin', label: 'Admin', detail: '/admin — config', href: '/admin' }
]

const isOpen = ref(false)
const query = ref('')
const selectedIndex = ref(0)
const inputEl = ref<HTMLInputElement | null>(null)

const modKey = ref('Ctrl')

onMounted(() => {
  if (typeof navigator !== 'undefined' && /Mac|iP(hone|ad|od)/i.test(navigator.userAgent)) {
    modKey.value = 'Cmd'
  }
})

function open() {
  isOpen.value = true
  query.value = ''
  selectedIndex.value = 0
}

function close() {
  isOpen.value = false
  query.value = ''
}

watch(isOpen, async (newVal) => {
  if (newVal) {
    await nextTick()
    inputEl.value?.focus()
  }
})

const items = computed(() => {
  const q = query.value.toLowerCase()
  const list = [...pages, ...colorItems]
  if (!q) return pages
  return list.filter(p =>
    p.label.toLowerCase().includes(q) ||
    p.detail.toLowerCase().includes(q) ||
    p.id.toLowerCase().includes(q) ||
    (p.refs || []).some(r => r.toLowerCase().includes(q))
  )
})

watch(query, () => {
  selectedIndex.value = 0
})

function handleKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    isOpen.value ? close() : open()
    return
  }
  if (e.metaKey && e.key.toLowerCase() === 'p') {
    e.preventDefault()
    isOpen.value ? close() : open()
    return
  }
  if (e.key === '/' && !isOpen.value) {
    const el = e.target as HTMLElement
    const isTyping = el?.tagName === 'INPUT' || el?.tagName === 'TEXTAREA' || el?.isContentEditable
    if (!isTyping) {
      e.preventDefault()
      open()
      return
    }
  }
  if (e.key === 'Escape' && isOpen.value) {
    close()
    return
  }
  if (isOpen.value) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      selectedIndex.value = Math.min(selectedIndex.value + 1, items.value.length - 1)
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      selectedIndex.value = Math.max(selectedIndex.value - 1, 0)
      return
    }
    if (e.key === 'Enter') {
      e.preventDefault()
      const item = items.value[selectedIndex.value]
      if (item?.href) {
        close()
        router.push(item.href)
      } else if (item?.action) {
        item.action()
      }
      return
    }
  }
}

function handleOpenEvent() {
  if (!isOpen.value) open()
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
  window.addEventListener('open-command-palette', handleOpenEvent)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
  window.removeEventListener('open-command-palette', handleOpenEvent)
})

function selectItem(item: PaletteItem) {
  close()
  if (item.href) {
    router.push(item.href)
  } else if (item.action) {
    item.action()
  }
}
</script>

<template>
  <ClientOnly>
    <Teleport to="body">
      <div v-if="isOpen">
      <div class="palette-overlay" role="presentation" @click="close"></div>
      <div class="palette">
        <div class="palette-header">
          <input
            type="text"
            v-model="query"
            ref="inputEl"
            placeholder="Jump to page..."
            class="palette-input"
          />
          <span class="palette-hint">{{ modKey }}+K</span>
        </div>
        <ul v-if="items.length > 0" class="palette-list">
          <li v-for="(item, i) in items" :key="item.id">
            <button
              class="palette-item"
              :class="{ selected: i === selectedIndex }"
              @click="selectItem(item)"
              @mouseenter="selectedIndex = i"
            >
              <div class="palette-item-left">
                <span class="palette-item-label">{{ item.label }}</span>
                <span class="palette-item-detail">{{ item.detail }}</span>
              </div>
              <div v-if="item.refs" class="palette-item-refs">
                <span v-for="r in item.refs" :key="r" class="palette-ref">→ {{ r }}</span>
              </div>
            </button>
          </li>
        </ul>
        <div v-else class="palette-empty">No pages match "{{ query }}"</div>
      </div>
    </div>
    </Teleport>
  </ClientOnly>
</template>

<style scoped>
.palette-overlay {
  position: fixed; inset: 0; z-index: 2000;
  background: hsl(0 0% 0% / 0.25);
  backdrop-filter: blur(2px); -webkit-backdrop-filter: blur(2px);
}
.palette {
  position: fixed; top: 20%; left: 50%; transform: translateX(-50%);
  z-index: 2001; width: 100%; max-width: 520px;
  background: var(--color-bg); border: 1px solid var(--border-color);
  border-radius: var(--radius-md); box-shadow: var(--shadow-lg);
  overflow: hidden;
}
.palette-header {
  display: flex; align-items: center; gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  border-bottom: 1px solid var(--border-color-subtle);
}
.palette-input {
  flex: 1; background: transparent; border: none; outline: none;
  font-family: var(--font-mono); font-size: var(--font-size-sm);
  color: var(--color-text); padding: var(--space-xs) 0;
}
.palette-input::placeholder { color: var(--color-text-subtle); }
.palette-hint {
  font-family: var(--font-mono); font-size: var(--font-size-2xs);
  color: var(--color-text-subtle); background: var(--color-bg-alt);
  padding: var(--space-2xs) var(--space-xs); border-radius: var(--radius-xs);
  border: 1px solid var(--border-color-subtle);
}
.palette-list {
  list-style: none; max-height: 320px; overflow-y: auto;
  padding: var(--space-xs); margin: 0;
}
.palette-item {
  display: flex; align-items: center; justify-content: space-between;
  width: 100%; text-align: left; background: transparent; border: none;
  padding: var(--space-sm) var(--space-md); border-radius: var(--radius-sm);
  cursor: pointer; transition: background var(--duration-fast) var(--easing);
  gap: var(--space-md);
}
.palette-item:hover, .palette-item.selected {
  background: var(--color-bg-alt);
}
.palette-item-left {
  display: flex; flex-direction: column; gap: var(--space-2xs); min-width: 0;
}
.palette-item-label {
  font-family: var(--font-sans); font-size: var(--font-size-sm);
  font-weight: 500; color: var(--color-text);
}
.palette-item-detail {
  font-family: var(--font-mono); font-size: var(--font-size-2xs);
  color: var(--color-text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.palette-item-refs {
  display: none; gap: var(--space-xs); flex-shrink: 0;
}
.palette-ref {
  font-family: var(--font-mono); font-size: var(--font-size-2xs);
  color: var(--color-text-subtle);
}
.palette-empty {
  padding: var(--space-lg) var(--space-md);
  font-family: var(--font-mono); font-size: var(--font-size-xs);
  color: var(--color-text-muted); text-align: center;
}

@media (min-width: 640px) {
  .palette { top: 25%; }
  .palette-item-refs { display: flex; }
}
</style>
