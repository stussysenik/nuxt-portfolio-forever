<script setup lang="ts">
import type { Photo } from '~/utils/data/photos';

withDefaults(defineProps<{
  items: Photo[];
  size?: 'sm' | 'md' | 'lg';
}>(), {
  size: 'md'
});
</script>

<template>
  <ul
    class="photo-grid grid list-none p-0 m-0 gap-sm"
    :class="{ 'is-lg': size === 'lg' }"
    :style="{ '--cell': size === 'sm' ? '8rem' : '13rem' }"
  >
    <li v-for="photo in items" :key="photo.src" class="m-0 min-w-0">
      <figure class="frame m-0 relative overflow-hidden rounded-sm border border-color">
        <img
          :src="photo.src"
          :alt="photo.alt"
          loading="lazy"
          decoding="async"
          class="block w-full h-full object-cover"
        />
      </figure>
    </li>
  </ul>
</template>

<style scoped>
	.photo-grid {
		grid-template-columns: repeat(auto-fill, minmax(var(--cell), 1fr));
	}
	/* Big single-column gallery: one photo per row, full width within a centered
	   column, with room to breathe — reads like a photographer's index page. */
	.photo-grid.is-lg {
		grid-template-columns: 1fr;
		max-width: 860px;
		margin-inline: auto;
		gap: var(--space-2xl);
	}
	.photo-grid.is-lg .frame {
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-md, 0 4px 12px rgb(0 0 0 / 0.1));
	}
	.frame {
		aspect-ratio: 3 / 2;
		background: var(--color-bg-alt);
		box-shadow: var(--shadow-sm, 0 1px 2px rgb(0 0 0 / 0.06));
		transition:
			transform var(--duration-fast) var(--easing-out),
			box-shadow var(--duration-fast) var(--easing-out);
	}
	@media (hover: hover) and (pointer: fine) {
		li:hover .frame {
			transform: translateY(-2px);
			box-shadow: var(--shadow-md, 0 4px 12px rgb(0 0 0 / 0.12));
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.frame {
			transition: box-shadow var(--duration-fast) var(--easing-out);
		}
		li:hover .frame {
			transform: none;
		}
	}
</style>
