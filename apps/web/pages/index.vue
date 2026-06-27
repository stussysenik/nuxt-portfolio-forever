<script setup>
import { onMounted, onUnmounted } from 'vue'
import { sortedWorks, profile, formatDate, getHighlight } from '~/utils/data/content'
import { cvData } from '~/utils/data/cv'
import { nowLine } from '~/utils/data/now'
import { photos } from '~/utils/data/photos'
import { heading, text, label } from '~/utils/styles/typography'

import ProcessCycle from '~/components/ProcessCycle.vue'
import PhotoGrid from '~/components/PhotoGrid.vue'
import DraggableDonut from '~/components/DraggableDonut.vue'
import InstitutionCard from '~/components/InstitutionCard.vue'

onMounted(() => {
  document.documentElement.classList.add('home-snap')
})

onUnmounted(() => {
  document.documentElement.classList.remove('home-snap')
})

function formatDateRange(start, end) {
  const startStr = new Date(start).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
  if (!end) return startStr
  if (end === 'present') return `${startStr} → present`
  const endStr = new Date(end).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })
  return `${startStr} → ${endStr}`
}
</script>

<template>
  <div class="flex flex-col">
    <!-- Hero Row -->
    <div class="hero-row">
      <div class="hero-text">
        <div class="hero-identity">
          <h1 :class="heading({ level: 'hero' })">{{ profile.name }}</h1>
          <p class="tagline" :class="text({ size: 'lg', weight: 'normal', family: 'mono', leading: 'snug', color: 'secondary' })">
            {{ profile.taglines[0]?.text }}
            <button type="button" class="fn-marker" aria-label="Current research interests">*</button>
            <span class="fn-body" role="tooltip">
              <span class="fn-lead">currently exploring:</span>
              {{ profile.interests.join(', ') }}
            </span>
          </p>
          <span class="hero-loc" :class="label({ size: 'sm', color: 'subtle' })">{{ profile.location }}</span>
        </div>
        <p class="hero-bio" :class="text({ size: 'sm', family: 'mono', color: 'muted' })">{{ profile.shortBio }}</p>
      </div>
      <div class="hero-donut">
        <div class="absolute w-4/5 h-4/5 rounded-full opacity-15 -z-1" style="background:radial-gradient(circle, var(--color-accent-subtle), transparent)"></div>
        <div class="relative w-full h-96 flex items-center justify-center">
            <DraggableDonut />
        </div>
      </div>
    </div>

    <!-- Feed -->
    <div class="flex flex-col mt-xl">
      <!-- WORKS -->
      <section id="works" class="feed-section mb-section-gap scroll-mt-xl">
        <div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color" style="scroll-margin-top:var(--space-2xl)">
          <span class="text-accent text-sm">&#9670;</span>
          <NuxtLink to="/works" class="font-mono text-base font-600 tracking-wide text-text no-underline hover:text-accent">WORKS</NuxtLink>
          <NuxtLink to="/works" class="ml-auto font-mono text-sm text-subtle no-underline hover:text-accent transition-transform hover:translate-x-1" aria-label="open WORKS">→</NuxtLink>
        </div>
        <ul class="flex flex-col gap-sm">
          <li v-for="entry in sortedWorks" :key="entry.title" class="works-row" :data-highlight="getHighlight(entry)">
            <span class="works-date" :class="label({ size: 'xs', color: 'subtle' })">{{ formatDate(entry) }}</span>
            <span class="works-title" :class="text({ size: 'sm', weight: 'medium', color: 'text' })">{{ entry.title }}</span>
            <span v-if="entry.links && entry.links.length > 0" class="works-links">
              <a v-for="link in entry.links" :key="link.url" :href="link.url" class="works-link" :class="label({ size: 'xs', color: 'accent' })">{{ link.label }}</a>
            </span>
          </li>
        </ul>
      </section>

      <!-- PROCESS -->
      <section id="process" class="feed-section mb-section-gap scroll-mt-xl">
        <div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color" style="scroll-margin-top:var(--space-2xl)">
          <span class="text-accent text-sm">&#9670;</span>
          <NuxtLink to="/process" class="font-mono text-base font-600 tracking-wide text-text no-underline hover:text-accent">PROCESS</NuxtLink>
          <NuxtLink to="/process" class="ml-auto font-mono text-sm text-subtle no-underline hover:text-accent transition-transform hover:translate-x-1" aria-label="open PROCESS">→</NuxtLink>
        </div>
        <div class="process-stage flex flex-col items-center justify-center gap-lg">
          <p :class="text({ size: 'sm', family: 'mono', color: 'muted' })">REMIX, RE-THINK RE:IMAGINE</p>
          <ProcessCycle />
        </div>
      </section>

      <!-- PHOTOS -->
      <section id="photos" class="feed-section mb-section-gap scroll-mt-xl">
        <div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color" style="scroll-margin-top:var(--space-2xl)">
          <span class="text-accent text-sm">&#9670;</span>
          <NuxtLink to="/likes/photos" class="font-mono text-base font-600 tracking-wide text-text no-underline hover:text-accent">PHOTOS</NuxtLink>
          <NuxtLink to="/likes/photos" class="ml-auto font-mono text-sm text-subtle no-underline hover:text-accent transition-transform hover:translate-x-1" aria-label="open PHOTOS">→</NuxtLink>
        </div>
        <NuxtLink to="/likes/photos" class="block no-underline">
          <PhotoGrid :items="photos" size="lg" />
        </NuxtLink>
      </section>

      <!-- NOW -->
      <section id="now" class="feed-section mb-section-gap scroll-mt-xl">
        <div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color" style="scroll-margin-top:var(--space-2xl)">
          <span class="text-accent text-sm">&#9670;</span>
          <NuxtLink to="/now" class="font-mono text-base font-600 tracking-wide text-text no-underline hover:text-accent">NOW</NuxtLink>
          <NuxtLink to="/now" class="ml-auto font-mono text-sm text-subtle no-underline hover:text-accent transition-transform hover:translate-x-1" aria-label="open NOW">→</NuxtLink>
        </div>
        <p :class="text({ size: 'sm', family: 'mono', color: 'muted' })">{{ nowLine }}</p>
      </section>

      <!-- CV -->
      <section id="cv" class="feed-section mb-section-gap scroll-mt-xl">
        <div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color" style="scroll-margin-top:var(--space-2xl)">
          <span class="text-accent text-sm">&#9670;</span>
          <NuxtLink to="/cv" class="font-mono text-base font-600 tracking-wide text-text no-underline hover:text-accent">CV</NuxtLink>
          <NuxtLink to="/cv" class="ml-auto font-mono text-sm text-subtle no-underline hover:text-accent transition-transform hover:translate-x-1" aria-label="open CV">→</NuxtLink>
        </div>
        <div class="flex flex-col gap-lg">
          <div class="flex flex-col gap-xs">
            <span :class="text({ size: 'sm', weight: 'medium', color: 'text' })">{{ cvData.name }}</span>
            <span :class="label({ size: 'xs', color: 'subtle' })">{{ cvData.summary ?? cvData.jobTitle }}</span>
          </div>

          <div class="flex flex-col gap-md">
            <span class="lowercase" :class="label({ size: '2xs', color: 'subtle' })">education ({{ cvData.education.length }})</span>
            <div v-for="entry in cvData.education" :key="entry.id" class="flex flex-col gap-3xs">
              <div class="flex items-baseline justify-between gap-sm">
                <span :class="text({ size: 'sm', weight: 'medium' })">{{ entry.title }}</span>
                <span class="whitespace-nowrap" :class="label({ size: '2xs', color: 'subtle' })">{{ formatDateRange(entry.startDate, entry.endDate) }}</span>
              </div>
              <template v-if="entry.organization">
                <InstitutionCard v-if="entry.url || entry.wikipedia" :organization="entry.organization" :location="entry.location" :url="entry.url" :wikipedia="entry.wikipedia" />
                <span v-else :class="text({ size: 'xs', family: 'mono', color: 'muted' })">{{ entry.organization }}</span>
              </template>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
	.feed-section {
		scroll-snap-align: start;
	}
	:global(html.home-snap) {
		scroll-padding-top: var(--space-2xl);
	}
	@media (max-width: 860px) {
		:global(html.home-snap) {
			scroll-snap-type: y proximity;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		:global(html.home-snap) {
			scroll-snap-type: none;
		}
	}

	.hero-row {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		justify-content: space-between;
		margin-bottom: var(--space-xl);
		padding-top: var(--space-md);
		gap: var(--space-2xl);
	}
	.hero-text {
		flex: 1.618 1 320px;
		max-width: 50ch;
		display: flex;
		flex-direction: column;
		gap: var(--space-lg);
	}
	.hero-identity {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
	}
	.hero-loc {
		padding-top: var(--space-2xs);
	}
	.hero-text h1 {
		text-wrap: balance;
	}
	.hero-donut {
		flex: 1 1 280px;
		max-width: 600px;
		display: flex;
		justify-content: flex-end;
		align-items: center;
		min-width: 0;
		overflow: hidden;
		position: relative;
	}

	@media (max-width: 860px) {
		.hero-row {
			flex-direction: column;
			align-items: stretch;
			gap: var(--space-xl);
		}
		.hero-text {
			max-width: 100%;
			flex: 1 1 auto;
			text-align: left;
			gap: var(--space-xl);
		}
		.hero-bio {
			max-width: 100%;
		}
		.hero-donut {
			flex: 1 1 auto;
			width: 100%;
			max-width: 100%;
			justify-content: center;
		}
	}

	@media (max-width: 340px) {
		.hero-text h1 {
			font-size: clamp(2.25rem, 12vw, 4rem);
			line-height: 1.02;
		}
	}

	.tagline {
		position: relative;
		text-wrap: balance;
	}
	.fn-marker {
		font: inherit;
		font-size: 0.62em;
		vertical-align: super;
		line-height: 0;
		margin-left: 1px;
		padding: 0 2px;
		border: none;
		background: none;
		color: var(--color-accent);
		cursor: help;
		transition: color 0.15s, transform 0.15s;
	}
	.fn-marker:hover,
	.fn-marker:focus-visible {
		color: var(--color-text);
		transform: translateY(-1px);
		outline: none;
	}
	.fn-body {
		position: absolute;
		left: 0;
		top: calc(100% + var(--space-2xs));
		z-index: 20;
		width: max-content;
		max-width: min(92vw, 52ch);
		padding: var(--space-sm) var(--space-md);
		background: var(--color-bg);
		border: 1px solid var(--color-accent-subtle);
		border-left: 2px solid var(--color-accent);
		border-radius: var(--radius-sm);
		box-shadow: 0 12px 30px -16px color-mix(in oklch, var(--color-accent) 60%, transparent),
			0 2px 8px -4px rgb(0 0 0 / 0.12);
		text-align: left;
		font-family: var(--font-mono);
		font-size: var(--font-size-xs);
		line-height: 1.6;
		color: var(--color-text-secondary);
		opacity: 0;
		visibility: hidden;
		transform-origin: top left;
		transform: translateY(-4px) scale(0.96);
		transition: opacity 0.18s ease, transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0.2s;
	}
	.fn-body::before {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		top: calc(-1 * var(--space-sm));
		height: var(--space-sm);
	}
	.fn-marker:hover + .fn-body,
	.fn-marker:focus-visible + .fn-body,
	.fn-body:hover {
		opacity: 1;
		visibility: visible;
		transform: translateY(0) scale(1);
	}
	.fn-lead {
		margin-right: 0.5ch;
		font-style: italic;
		color: var(--color-accent);
	}

	.process-stage {
		padding: var(--space-xl) 0;
	}

	.hero-bio {
		max-width: 48ch;
		line-height: 1.65;
		text-wrap: pretty;
	}

	.works-row {
		display: flex; align-items: center; gap: var(--space-md);
		padding: var(--space-sm) 0;
	}
	.works-date {
		min-width: 5ch; flex-shrink: 0; font-variant-numeric: tabular-nums;
		line-height: 1;
	}
	.works-title { flex: 1; line-height: calc(var(--line-height-snug) * 1.1); }
	.works-links {
		display: flex; gap: var(--space-sm); flex-shrink: 0; align-items: center;
	}
	.works-link {
		text-decoration: none; line-height: 1;
	}
	.works-link:hover { text-decoration: underline; }

	li[data-highlight]:not([data-highlight="0"]) {
		padding: var(--space-sm);
		border-radius: var(--radius-sm);
	}
	li[data-highlight="3"] { background: var(--color-electric-green); color: #000; }
	li[data-highlight="4"] { background: var(--color-orange); color: #000; }
	li[data-highlight="5"] { background: var(--color-ocean); color: #000; }
	li[data-highlight="6"] { background: var(--color-gold); color: #000; }
	li[data-highlight="7"] { background: var(--color-pink); color: #000; }
	li[data-highlight="8"] { background: var(--color-cloud); color: #000; }
	li[data-highlight="9"] { background: var(--color-red); color: #fff; }
	li[data-highlight="1"] { background: hsl(50, 100%, 88%); }
	li[data-highlight="2"] { background: hsl(140, 60%, 88%); }

	li[data-highlight]:not([data-highlight="0"]) :deep(.works-date),
	li[data-highlight]:not([data-highlight="0"]) :deep(.works-title),
	li[data-highlight]:not([data-highlight="0"]) :deep(.works-link) {
		color: var(--color-highlight-ink) !important;
	}
	li[data-highlight="9"] :deep(.works-date),
	li[data-highlight="9"] :deep(.works-title),
	li[data-highlight="9"] :deep(.works-link) {
		color: var(--color-highlight-ink-inverse) !important;
	}
</style>
