<script setup lang="ts">
import { labs as labExperiments } from '~/utils/data/labs'

useHead({
  title: 'Labs — Experiments'
})
</script>

<template>
  <section>
    <div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
      <span class="text-accent text-sm">◆</span>
      <h1 class="text-2xl font-sans tracking-tight weight-bold">LABS</h1>
      <span class="text-2xs font-semibold text-subtle tracking-wider uppercase">({{ labExperiments.length }})</span>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-lg">
      <article v-for="experiment in labExperiments" :key="experiment.id" class="flex flex-col gap-md p-md bg-surface border border-color rounded-md">
        <header class="flex flex-col gap-xs">
          <h2 class="text-sm font-sans weight-medium">{{ experiment.title }}</h2>
          <p class="text-xs font-mono text-muted">{{ experiment.description }}</p>
          <div class="flex gap-xs">
            <span v-for="feature in experiment.requiredFeatures" :key="feature" class="text-2xs uppercase tracking-wider text-subtle px-1 py-0.5 bg-bg-alt border border-color rounded-sm">
              {{ feature }}
            </span>
          </div>
        </header>
        <!-- The ExperimentLoader component was handling lazy loading of experiments -->
        <div class="text-xs text-muted italic">Experiment visualization disabled pending Convex/Lit migration.</div>
      </article>
    </div>
  </section>
</template>
