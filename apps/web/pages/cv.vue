<script setup lang="ts">
import { cvData } from '~/utils/data/cv'
import RequestCv from '~/components/RequestCv.vue'
import InstitutionCard from '~/components/InstitutionCard.vue'
import { Temporal } from 'temporal-polyfill'

useHead({
  title: `CV | ${cvData.name}`
})

const education = cvData.education

function formatExactDuration(start: string, end?: string): string {
  const parseDate = (d: string) => Temporal.PlainDate.from(d.length === 7 ? `${d}-01` : d)
  
  const startDate = parseDate(start)
  const endDate = end && end !== 'present' 
    ? parseDate(end)
    : Temporal.Now.plainDateISO()
    
  // Using Temporal to get exact duration
  const duration = startDate.until(endDate, { largestUnit: 'years' })
  
  const years = duration.years
  const months = duration.months
  
  let durationStr = ''
  if (years > 0) durationStr += `${years} yr${years > 1 ? 's' : ''}`
  if (months > 0) durationStr += `${years > 0 ? ' ' : ''}${months} mo${months > 1 ? 's' : ''}`
  if (!durationStr) durationStr = '1 mo'
  
  const startStr = startDate.toLocaleString('en-US', { year: 'numeric', month: 'short' })
  const endStr = (!end || end === 'present') 
    ? 'present' 
    : endDate.toLocaleString('en-US', { year: 'numeric', month: 'short' })
    
  return `${startStr} → ${endStr} (${durationStr})`
}
</script>

<template>
  <div class="flex flex-col gap-2xl">
    <header class="flex flex-col gap-sm">
      <h1 class="text-3xl font-sans tracking-tight weight-bold">{{ cvData.name }}</h1>
      <p class="text-sm font-mono text-muted max-w-prose leading-relaxed">{{ cvData.summary ?? cvData.jobTitle }}</p>
    </header>

    <section>
      <div class="flex items-baseline gap-sm mb-lg pb-sm border-b border-color">
        <span class="text-accent text-sm">◆</span>
        <h2 class="text-lg font-sans tracking-tight weight-semibold uppercase">EDUCATION</h2>
        <span class="text-2xs text-subtle uppercase tracking-wider font-semibold">({{ education.length }})</span>
      </div>
      <div class="flex flex-col gap-lg">
        <div v-for="entry in education" :key="entry.title" class="flex flex-col gap-xs">
          <div class="flex items-baseline justify-between gap-sm">
            <span class="text-sm font-sans weight-medium">{{ entry.title }}</span>
            <span class="text-2xs font-mono text-subtle whitespace-nowrap">{{ formatExactDuration(entry.startDate, entry.endDate) }}</span>
          </div>
          <template v-if="entry.organization">
            <InstitutionCard 
              v-if="entry.url || entry.wikipedia"
              :organization="entry.organization" 
              :location="entry.location" 
              :url="entry.url" 
              :wikipedia="entry.wikipedia" 
            />
            <span v-else class="text-xs font-mono text-muted">{{ entry.organization }}</span>
          </template>
        </div>
      </div>
    </section>

    <RequestCv />
  </div>
</template>
