<script setup lang="ts">
import { ref, computed, watch, nextTick } from 'vue'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Status = 'idle' | 'submitting' | 'success' | 'error'

const revealed = ref(false)
const showName = ref(false)
const status = ref<Status>('idle')

const name = ref('')
const email = ref('')
const company = ref('') // honeypot
const formError = ref('')
const fieldErrors = ref<{ name?: string; email?: string }>({})

const emailInput = ref<HTMLInputElement | null>(null)
const nameInput = ref<HTMLInputElement | null>(null)
const successHeading = ref<HTMLParagraphElement | null>(null)

const emailValid = computed(() => EMAIL_RE.test(email.value.trim()))

watch(emailValid, (valid) => {
  if (valid && !showName.value) {
    showName.value = true
  }
})

async function confirmAndReveal() {
  revealed.value = true
  await nextTick()
  emailInput.value?.focus()
}

function validate(): boolean {
  const next: { name?: string; email?: string } = {}
  if (!EMAIL_RE.test(email.value.trim())) next.email = 'Please enter a valid email address.'
  if (!name.value.trim()) next.name = 'Please enter your name.'
  fieldErrors.value = next
  return Object.keys(next).length === 0
}

async function handleSubmit(event: Event) {
  event.preventDefault()
  formError.value = ''

  if (!validate()) {
    await nextTick()
    const target = fieldErrors.value.email ? 'cv-email' : 'cv-name'
    document.getElementById(target)?.focus()
    return
  }

  status.value = 'submitting'
  try {
    const res = await fetch('/api/cv-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: name.value.trim(), email: email.value.trim(), company: company.value })
    })
    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
      if (data?.field === 'name' || data?.field === 'email') {
        fieldErrors.value = { [data.field]: data.error }
        status.value = 'idle'
        await nextTick()
        document.getElementById(`cv-${data.field}`)?.focus()
        return
      }
      throw new Error(data?.error || 'Request failed.')
    }

    status.value = 'success'
    await nextTick()
    successHeading.value?.focus()
  } catch (err) {
    status.value = 'error'
    formError.value = err instanceof Error ? err.message : 'Something went wrong — please try again.'
  }
}
</script>

<template>
  <section class="request-cv" aria-label="Request full CV and résumé">
    <template v-if="status === 'success'">
      <p
        ref="successHeading"
        tabindex="-1"
        class="text-sm max-w-prose request-cv__success"
        aria-live="polite"
      >
        Thanks{{ name ? `, ${name.trim()}` : '' }} — your request is in. I'll email the full CV +
        résumé to <strong>{{ email.trim() }}</strong> shortly.
      </p>
    </template>
    <template v-else-if="!revealed">
      <button type="button" class="request-cv__ask" @click="confirmAndReveal">
        Full CV + résumé available on request →
      </button>
    </template>
    <template v-else>
      <form class="request-cv__form" @submit="handleSubmit" novalidate>
        <div class="request-cv__hp" aria-hidden="true">
          <label for="cv-company">Company (leave blank)</label>
          <input id="cv-company" type="text" tabindex="-1" autocomplete="off" v-model="company" />
        </div>

        <div class="request-cv__step">
          <label for="cv-email" class="text-xs text-secondary uppercase font-sans tracking-wider font-semibold">
            Where should I send it?
          </label>
          <div class="request-cv__row">
            <input
              id="cv-email"
              type="email"
              ref="emailInput"
              v-model="email"
              placeholder="you@email.com"
              autocomplete="email"
              inputmode="email"
              maxlength="200"
              :disabled="status === 'submitting'"
              :aria-invalid="fieldErrors.email ? 'true' : undefined"
              :aria-describedby="fieldErrors.email ? 'cv-email-err' : undefined"
              @input="fieldErrors.email = undefined"
            />
            <span v-if="emailValid" class="request-cv__check" aria-hidden="true">✓</span>
          </div>
          <span v-if="fieldErrors.email" id="cv-email-err" class="request-cv__error" role="alert">{{ fieldErrors.email }}</span>
        </div>

        <p class="request-cv__sr-status" aria-live="polite">
          {{ showName ? 'Almost there — add your name to send.' : '' }}
        </p>

        <template v-if="showName">
          <div class="request-cv__step request-cv__step--added">
            <label for="cv-name" class="text-xs text-secondary uppercase font-sans tracking-wider font-semibold">
              And your name?
            </label>
            <input
              id="cv-name"
              type="text"
              ref="nameInput"
              v-model="name"
              placeholder="Jane Doe"
              autocomplete="name"
              maxlength="100"
              :disabled="status === 'submitting'"
              :aria-invalid="fieldErrors.name ? 'true' : undefined"
              :aria-describedby="fieldErrors.name ? 'cv-name-err' : undefined"
              @input="fieldErrors.name = undefined"
            />
            <span v-if="fieldErrors.name" id="cv-name-err" class="request-cv__error" role="alert">{{ fieldErrors.name }}</span>

            <div class="request-cv__actions">
              <button
                type="submit"
                class="request-cv__cta"
                :disabled="status === 'submitting'"
                :aria-busy="status === 'submitting'"
              >
                {{ status === 'submitting' ? 'Sending…' : 'Send request →' }}
              </button>
            </div>
          </div>
        </template>

        <p class="request-cv__error request-cv__error--form" role="alert" aria-live="assertive">
          {{ status === 'error' ? formError : '' }}
        </p>
      </form>
    </template>
  </section>
</template>

<style scoped>
	.request-cv__ask {
		display: inline-flex;
		align-items: center;
		gap: 0.4em;
		font-family: var(--font-mono, monospace);
		font-size: 0.8125rem;
		color: var(--color-muted, var(--color-subtle));
		background: transparent;
		border: none;
		padding: 0;
		cursor: pointer;
		transition: color 150ms ease;
	}
	.request-cv__ask:hover {
		color: var(--color-accent);
	}
	.request-cv__ask:focus-visible {
		outline: 2px solid var(--color-accent);
		outline-offset: 2px;
		border-radius: 2px;
	}

	.request-cv__cta {
		display: inline-flex;
		align-items: center;
		gap: 0.4em;
		font-family: var(--font-mono, monospace);
		font-size: 0.8125rem;
		color: var(--color-accent);
		background: transparent;
		border: 1px solid var(--color-accent);
		border-radius: 4px;
		padding: 0.5rem 0.9rem;
		cursor: pointer;
		transition:
			background-color 150ms ease,
			color 150ms ease,
			border-color 150ms ease;
	}
	.request-cv__cta:hover:not(:disabled) {
		background: var(--color-accent);
		color: var(--color-bg, #fff);
	}
	.request-cv__cta:focus-visible {
		outline: 2px solid var(--color-accent);
		outline-offset: 2px;
	}
	.request-cv__cta:disabled {
		opacity: 0.6;
		cursor: progress;
	}

	.request-cv__form {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		max-width: 22rem;
	}

	.request-cv__step {
		display: flex;
		flex-direction: column;
		gap: 0.35rem;
	}

	.request-cv__step--added {
		animation: request-cv-in 240ms cubic-bezier(0, 0, 0.2, 1);
	}

	.request-cv__row {
		position: relative;
		display: flex;
		align-items: center;
	}
	.request-cv__row input {
		flex: 1;
	}
	.request-cv__check {
		position: absolute;
		right: 0.6rem;
		color: var(--color-success, #16a34a);
		font-size: 0.85rem;
		pointer-events: none;
		animation: request-cv-in 160ms ease;
	}

	.request-cv__step input {
		font-family: var(--font-mono, monospace);
		font-size: 0.875rem;
		color: var(--color-text);
		background: var(--color-surface, transparent);
		border: 1px solid var(--color-color, var(--color-border, currentColor));
		border-radius: 4px;
		padding: 0.5rem 2rem 0.5rem 0.65rem;
		width: 100%;
		transition:
			border-color 150ms ease,
			box-shadow 150ms ease;
	}
	.request-cv__step input:focus-visible {
		outline: none;
		border-color: var(--color-accent);
		box-shadow: 0 0 0 2px var(--color-accent-subtle, rgba(0, 0, 0, 0.08));
	}
	.request-cv__step input[aria-invalid='true'] {
		border-color: var(--color-danger, #d33);
	}

	.request-cv__actions {
		margin-top: 0.5rem;
	}

	.request-cv__error {
		font-family: var(--font-mono, monospace);
		font-size: 0.75rem;
		color: var(--color-danger, #d33);
	}
	.request-cv__error--form:empty {
		display: none;
	}

	.request-cv__success strong {
		color: var(--color-accent);
	}

	.request-cv__hp,
	.request-cv__sr-status {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	@keyframes request-cv-in {
		from {
			opacity: 0;
			transform: translateY(4px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.request-cv__step--added,
		.request-cv__check {
			animation: none;
		}
		.request-cv__cta,
		.request-cv__step input {
			transition: none;
		}
	}
</style>
