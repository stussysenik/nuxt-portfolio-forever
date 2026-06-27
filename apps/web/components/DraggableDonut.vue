<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue'

// SET-THEORY POSITIONAL LOGIC
// Let U be the 2D Cartesian plane of the screen: U = { (x,y) | x,y ∈ ℝ }
// Let P ∈ U be the subset representing the top-left coordinate of the donut container.
const P_x = ref(100)
const P_y = ref(100)

// Let S be the state of dragging: S ∈ { idle, dragging }
const isDragging = ref(false)

// Let Δ be the offset vector from the pointer to P when dragging starts
let deltaX = 0
let deltaY = 0

const startDrag = (event: PointerEvent) => {
  isDragging.value = true
  deltaX = event.clientX - P_x.value
  deltaY = event.clientY - P_y.value
  event.target?.setPointerCapture(event.pointerId)
}

const onDrag = (event: PointerEvent) => {
  if (!isDragging.value) return
  // Map the new position in U: P' = Pointer - Δ
  P_x.value = event.clientX - deltaX
  P_y.value = event.clientY - deltaY
}

const endDrag = (event: PointerEvent) => {
  isDragging.value = false
  event.target?.releasePointerCapture(event.pointerId)
}

// DONUT CANVAS RENDERING
const canvasRef = ref<HTMLCanvasElement | null>(null)
let animationFrame: number
let lastTime = 0
const SPEED_A = 0.9
const SPEED_B = 0.45
let A = 0
let B = 0
const width = 64
const height = 32
const bufferSize = width * height
const TAU = Math.PI * 2
const chars = '.,-~:;=!*#$@'

const zBuffer = new Float32Array(bufferSize)
const output = new Array(bufferSize)

const renderDonut = (dt: number) => {
  if (!canvasRef.value) return
  const ctx = canvasRef.value.getContext('2d')
  if (!ctx) return

  A = (A + SPEED_A * dt) % TAU
  B = (B + SPEED_B * dt) % TAU

  zBuffer.fill(0)
  output.fill(' ')

  const sinA = Math.sin(A), cosA = Math.cos(A)
  const sinB = Math.sin(B), cosB = Math.cos(B)

  for (let j = 0; j < TAU; j += 0.07) {
    const sinJ = Math.sin(j), cosJ = Math.cos(j)
    for (let i = 0; i < TAU; i += 0.02) {
      const sinI = Math.sin(i), cosI = Math.cos(i)

      const h = cosJ + 2
      const D = 1 / (sinI * h * sinA + sinJ * cosA + 5)
      const t = sinI * h * cosA - sinJ * sinA

      const x = Math.floor(width / 2 + (width / 2) * D * (cosI * h * cosB - t * sinB))
      const y = Math.floor(height / 2 + (height * 0.55) * D * (cosI * h * sinB + t * cosB))
      const o = x + width * y
      const N = Math.floor(8 * ((sinJ * sinA - sinI * cosJ * cosA) * cosB - sinI * cosJ * sinA - sinJ * cosA - cosI * cosJ * sinB))

      if (y < height && y >= 0 && x >= 0 && x < width && D > zBuffer[o]) {
        zBuffer[o] = D
        output[o] = chars[Math.max(0, N)]
      }
    }
  }

  // Clear canvas
  ctx.clearRect(0, 0, canvasRef.value.width, canvasRef.value.height)
  ctx.fillStyle = 'var(--color-highlight, #2563EB)'
  ctx.font = '12px "JetBrains Mono", monospace' // Base monospace font
  ctx.textBaseline = 'top'

  // Draw buffer to canvas
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const char = output[x + width * y]
      if (char !== ' ') {
        ctx.fillText(char, x * 7.2, y * 12) // approx dimensions for 12px monospace
      }
    }
  }
}

const loop = (time: number) => {
  const dt = lastTime ? Math.min((time - lastTime) / 1000, 0.1) : 0
  lastTime = time
  renderDonut(dt)
  animationFrame = requestAnimationFrame(loop)
}

onMounted(() => {
  // Setup canvas size accurately
  if (canvasRef.value) {
    canvasRef.value.width = width * 7.2
    canvasRef.value.height = height * 12
  }
  renderDonut(0)
  animationFrame = requestAnimationFrame(loop)
})

onUnmounted(() => {
  cancelAnimationFrame(animationFrame)
})

// CSS position logic
const style = computed(() => ({
  transform: `translate3d(${P_x.value}px, ${P_y.value}px, 0)`,
  cursor: isDragging.value ? 'grabbing' : 'grab'
}))
</script>

<template>
  <div
    class="absolute will-change-transform z-50 rounded shadow-md bg-surface border border-color touch-none select-none"
    :style="style"
    @pointerdown="startDrag"
    @pointermove="onDrag"
    @pointerup="endDrag"
    @pointercancel="endDrag"
  >
    <div class="px-2 py-1 bg-bg-alt border-b border-color flex items-center justify-between">
      <span class="text-xs font-mono text-text-muted">P = {{ P_x }}, {{ P_y }}</span>
      <span class="text-xs font-mono text-text-muted">draggable_donut ∈ U</span>
    </div>
    <div class="pa4">
      <canvas ref="canvasRef"></canvas>
    </div>
  </div>
</template>
