<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{
  organization: string;
  location?: string;
  url?: string;
  wikipedia?: string;
}>(), {
  location: '',
  url: '',
  wikipedia: ''
});

const open = ref(false);
const root = ref<HTMLElement | null>(null);

const domain = computed(() => props.url ? new URL(props.url).hostname.replace(/^www\./, '') : '');
const logo = computed(() => domain.value ? `https://www.google.com/s2/favicons?domain=${domain.value}&sz=128` : '');

function onWindowPointer(e: Event) {
  if (open.value && root.value && !root.value.contains(e.target as Node)) open.value = false;
}

onMounted(() => {
  window.addEventListener('pointerdown', onWindowPointer)
})

onUnmounted(() => {
  window.removeEventListener('pointerdown', onWindowPointer)
})
</script>

<template>
  <span class="inst" :class="{ open }" ref="root">
    <button type="button" class="inst-trigger" :aria-expanded="open" @click="open = !open">
      {{ organization }}
    </button>
    <span class="inst-card" role="dialog" :aria-label="organization">
      <img v-if="logo" class="inst-logo" :src="logo" alt="" width="36" height="36" loading="lazy" />
      <span class="inst-body">
        <span class="inst-name">{{ organization }}</span>
        <span v-if="location" class="inst-loc">{{ location }}</span>
        <span class="inst-links">
          <a v-if="url" :href="url" target="_blank" rel="noopener noreferrer">website&nbsp;↗</a>
          <a v-if="wikipedia" :href="wikipedia" target="_blank" rel="noopener noreferrer">wikipedia&nbsp;↗</a>
        </span>
      </span>
    </span>
  </span>
</template>

<style scoped>
	.inst {
		position: relative;
		display: inline-block;
	}
	/* The name reads as the muted mono organisation line it replaces, with a
	   dotted underline as the only hint that it does something. */
	.inst-trigger {
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
		color: var(--color-text-muted, var(--color-text-secondary));
		background: none;
		border: none;
		padding: 0;
		margin: 0;
		text-align: left;
		cursor: pointer;
		text-decoration: underline dotted;
		text-underline-offset: 3px;
		text-decoration-color: var(--border-color);
		transition: color 0.15s, text-decoration-color 0.15s;
	}
	.inst-trigger:hover,
	.inst-trigger:focus-visible {
		color: var(--color-accent);
		text-decoration-color: var(--color-accent);
		outline: none;
	}

	.inst-card {
		position: absolute;
		left: 0;
		top: calc(100% + var(--space-2xs));
		z-index: 20;
		display: flex;
		align-items: center;
		gap: var(--space-sm);
		width: max-content;
		max-width: min(86vw, 30ch);
		padding: var(--space-sm) var(--space-md);
		background: var(--color-surface);
		border: 1px solid var(--border-color);
		border-radius: var(--radius-md, 8px);
		box-shadow: var(--shadow-md);
		/* hidden until hover / focus / tap */
		opacity: 0;
		visibility: hidden;
		transform: translateY(-4px);
		transition: opacity 0.16s ease, transform 0.16s ease, visibility 0.16s;
	}
	.inst:hover .inst-card,
	.inst:focus-within .inst-card,
	.inst.open .inst-card {
		opacity: 1;
		visibility: visible;
		transform: translateY(0);
	}

	.inst-logo {
		flex-shrink: 0;
		width: 36px;
		height: 36px;
		border-radius: var(--radius-sm);
		object-fit: contain;
		background: var(--color-bg);
	}
	.inst-body {
		display: flex;
		flex-direction: column;
		gap: 1px;
		min-width: 0;
	}
	.inst-name {
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		font-weight: 600;
		color: var(--color-text);
		line-height: 1.3;
	}
	.inst-loc {
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		color: var(--color-text-subtle, var(--color-text-secondary));
	}
	.inst-links {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
		margin-top: 2px;
	}
	.inst-links a {
		font-family: var(--font-mono);
		font-size: var(--font-size-2xs);
		color: var(--color-accent);
		text-decoration: none;
		white-space: nowrap;
	}
	.inst-links a:hover {
		text-decoration: underline;
	}
</style>
