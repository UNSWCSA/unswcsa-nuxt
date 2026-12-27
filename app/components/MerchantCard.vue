<script setup lang="ts">
import { googleMapsUrl, type Merchant } from '~/data/discounts'

const props = defineProps<{
  merchant: Merchant
  /** Shows the button that emits `locate`. */
  locatable?: boolean
}>()
defineEmits<{ locate: [] }>()

// Every address is in NSW, so the state and postcode only take up space here.
const shortAddress = computed(() => props.merchant.address?.replace(/ NSW \d{4}$/, ''))
/** `contact` split at " / "; phone numbers get a link to call them. */
const contacts = computed(() => (props.merchant.contact?.split(' / ') ?? []).map((text) => ({
  text,
  tel: /^[\d ]+$/.test(text) ? `tel:${text.replaceAll(' ', '')}` : undefined,
})))
</script>

<template>
  <article class="merchant" :class="{ 'has-issue': merchant.issue }">
    <div class="merchant-logo">
      <img v-if="merchant.logo" :src="`/images/discount/${merchant.logo}`" alt="" loading="lazy">
      <span v-else aria-hidden="true">{{ merchant.name.slice(0, 1) }}</span>
    </div>
    <div class="merchant-title">
      <h4>{{ merchant.name }}</h4>
      <p class="muted">{{ merchant.category }}<span v-if="merchant.issue" class="merchant-issue">{{ merchant.issue }}</span></p>
    </div>
    <button v-if="locatable" type="button" class="merchant-locate" title="在地图上查看" @click="$emit('locate')">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
        <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
        <circle cx="12" cy="9.5" r="2.5" />
      </svg>
      <span class="sr-only">在地图上查看 {{ merchant.name }}</span>
    </button>
    <div class="merchant-body">
      <ul class="merchant-offers">
        <li v-for="offer in merchant.offers" :key="offer">{{ offer }}</li>
      </ul>
      <p v-if="merchant.unconfirmed" class="merchant-note muted">优惠可能有变，请先向商家确认</p>
      <div v-if="merchant.address || merchant.contact || merchant.link" class="merchant-meta muted">
        <a v-if="merchant.address" :href="googleMapsUrl(merchant)" target="_blank" rel="noopener noreferrer">
          {{ shortAddress }}<span class="sr-only">（Google 地图，新窗口打开）</span>
        </a>
        <component :is="c.tel ? 'a' : 'span'" v-for="c in contacts" :key="c.text" :href="c.tel">{{ c.text }}</component>
        <a v-if="merchant.link" class="merchant-link" :href="merchant.link.url" target="_blank" rel="noopener noreferrer">
          {{ merchant.link.label }} <span aria-hidden="true">↗</span><span class="sr-only">（新窗口打开）</span>
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.merchant {
  --logo: 56px;
  display: grid;
  grid-template-columns: var(--logo) minmax(0, 1fr) auto;
  align-content: start;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 16px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
}
.merchant-logo {
  display: grid;
  place-items: center;
  width: var(--logo);
  height: var(--logo);
  padding: 3px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  overflow: hidden;
  color: var(--brand-navy);
  font-size: 1.4rem;
  font-weight: 700;
}
.merchant-logo img { width: 100%; height: 100%; object-fit: contain; }
.merchant-title h4 { margin: 0; color: var(--brand-navy); font-size: 1.05rem; line-height: 1.35; overflow-wrap: anywhere; }
.merchant-title p { margin: 0; font-size: 0.82rem; }
.merchant-issue {
  display: inline-block;
  margin-left: 8px;
  padding: 0 8px;
  border: 1px solid currentcolor;
  border-radius: var(--radius-sm);
  font-weight: 600;
}
.merchant-locate {
  display: grid;
  place-items: center;
  align-self: start;
  width: 44px;
  height: 44px;
  padding: 0;
  background: var(--pale);
  border: 0;
  border-radius: 50%;
  color: var(--brand-navy);
  cursor: pointer;
}
.merchant-locate:hover { background: var(--pale-2); }
.merchant-body { grid-column: 1 / -1; display: grid; gap: 8px; min-width: 0; }
.merchant-offers { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; padding: 0; list-style: none; }
.merchant-offers li {
  padding: 2px 10px;
  background: rgb(174 31 37 / 0.08);
  border-radius: var(--radius-sm);
  color: var(--brand-red);
  font-size: 0.95rem;
  font-weight: 600;
  line-height: 1.6;
}
.merchant-note { margin: 0; font-size: 0.82rem; }
.merchant-meta { display: flex; flex-wrap: wrap; gap: 2px 14px; font-size: 0.86rem; line-height: 1.6; overflow-wrap: anywhere; }
.merchant-meta > * { min-width: 0; }
.merchant-meta a { color: inherit; text-decoration-color: var(--line); }
.merchant-meta a:hover,
.merchant-meta .merchant-link { color: var(--brand-blue); }

/* In doubt: greyed out, but still readable. */
.has-issue { background: #f5f6f8; }
.has-issue .merchant-logo { background: #fff; filter: grayscale(1); opacity: 0.55; }
.has-issue h4 { color: var(--muted); }
.has-issue .merchant-offers li { background: var(--line); color: var(--muted); }

/* Rows separated by a line, with everything lined up beside the logo. */
@media (max-width: 760px) {
  .merchant {
    grid-template-rows: auto 1fr;
    gap: 6px 12px;
    padding: 14px 0;
    border-width: 0 0 1px;
    border-radius: 0;
  }
  .has-issue { margin-inline: -16px; padding-inline: 16px; } /* the grey reaches the screen edges */
  .merchant-logo { grid-row: 1 / span 2; align-self: start; }
  .merchant-title { grid-column: 2; }
  .merchant-body { grid-column: 2 / -1; gap: 6px; }
}
</style>
