<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

useHead({
  title: 'OS Mode'
})

interface Window {
  id: number
  title: string
  content: string
  x: number
  y: number
  z: number
}

const windows = ref<Window[]>([
  { id: 1, title: 'Welcome.txt', content: 'Welcome to OS Mode.\nDouble click icons to open.\nDrag windows to organize.', x: 100, y: 100, z: 1 },
  { id: 2, title: 'System Info', content: 'CPU: Neural Engine\nRAM: Infinite\nOS: S3NIK OS v1', x: 200, y: 200, z: 2 }
])

const activeWindowId = ref(2)
const router = useRouter()

const icons = [
  { label: 'My Computer', icon: '💻', content: 'Nothing here yet.' },
  { label: 'Trash', icon: '🗑️', content: 'Empty.' },
  { label: 'Documents', icon: '📁', content: 'CV.pdf\nProjects.txt' },
  { label: 'Exit OS', icon: '🔌', action: 'exit' }
]

const maxZ = computed(() => Math.max(...windows.value.map(w => w.z), 0))

function handleIconClick(icon: any) {
  if (icon.action === 'exit') {
    router.push('/')
    return
  }
  const existing = windows.value.find(w => w.title === icon.label)
  if (existing) {
    focusWindow(existing.id)
    return
  }
  const newId = Date.now()
  windows.value.push({
    id: newId,
    title: icon.label,
    content: icon.content || 'Folder is empty.',
    x: 100 + windows.value.length * 20,
    y: 100 + windows.value.length * 20,
    z: maxZ.value + 1
  })
  activeWindowId.value = newId
}

function closeWindow(id: number) {
  windows.value = windows.value.filter(w => w.id !== id)
}

function focusWindow(id: number) {
  activeWindowId.value = id
  const winIndex = windows.value.findIndex(w => w.id === id)
  if (winIndex !== -1) {
    windows.value[winIndex].z = maxZ.value + 1
  }
}
</script>

<template>
  <div class="min-h-[60vh] bg-bg-alt border border-color rounded-md p-xl relative overflow-hidden">
    <div class="flex gap-md mb-xl">
      <button
        v-for="icon in icons"
        :key="icon.label"
        @click="handleIconClick(icon)"
        class="flex flex-col items-center gap-1 p-2 rounded-md hover:bg-surface transition-colors bg-transparent border-none cursor-pointer"
      >
        <span class="text-2xl">{{ icon.icon }}</span>
        <span class="text-2xs text-muted">{{ icon.label }}</span>
      </button>
    </div>
    
    <div
      v-for="win in windows"
      :key="win.id"
      class="absolute bg-surface border border-color rounded-md shadow-lg flex flex-col"
      :style="{ left: `${win.x}px`, top: `${win.y}px`, zIndex: win.z, minWidth: '200px' }"
      @click="focusWindow(win.id)"
    >
      <div class="flex items-center justify-between px-2 py-1 border-b border-color bg-bg-alt rounded-t-md">
        <span class="text-2xs text-muted">{{ win.title }}</span>
        <button @click.stop="closeWindow(win.id)" class="bg-transparent border-none cursor-pointer text-xs text-text-subtle hover:text-danger">&times;</button>
      </div>
      <div class="p-2">
        <pre class="text-xs font-mono text-muted whitespace-pre-wrap">{{ win.content }}</pre>
      </div>
    </div>
  </div>
</template>
