<script setup lang="ts">
import { discountAreas, discountCategories, merchants, type Merchant } from '~/data/discounts'

definePageMeta({ hero: { title: '折扣清单', subtitle: '学联合作商家优惠' } })
useSeoMeta({
  title: '折扣清单',
  description: '新南学联合作商家的优惠与折扣信息：Kingsford、City、Zetland、Waterloo、Mascot 等地的餐饮、娱乐与生活服务，可在地图上查看位置。',
})

// Sydney date, YYYY-MM-DD; shared with the client so both render the same list.
const today = useState('discount-today', () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney' }).format(new Date()))
const active = computed(() => merchants.filter((m) => !m.validUntil || m.validUntil >= today.value))

// ---- Filters ----
const area = ref('')
const category = ref('')
const search = ref('')

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return active.value.filter((m) =>
    (!area.value || m.area === area.value)
    && (!category.value || m.category === category.value)
    && (!q || `${m.name} ${m.address ?? ''} ${m.offers.join(' ')}`.toLowerCase().includes(q)))
})
const groups = computed(() => discountAreas
  .map((name) => ({ name, merchants: filtered.value.filter((m) => m.area === name) }))
  .filter((group) => group.merchants.length))

function clearFilters() {
  area.value = category.value = search.value = ''
}
/** Enter closes the on-screen keyboard, unless it only confirms a word in an input method. */
function onSearchEnter(e: KeyboardEvent) {
  if (!e.isComposing) (e.target as HTMLInputElement).blur()
}

// ---- List and map ----
// Mobile shows one of them at a time; wider screens show both, whatever `view` says.
const MOBILE = '(max-width: 760px)' // same as in the styles below
const view = ref<'list' | 'map'>('list')
const results = useTemplateRef('results')
const map = useTemplateRef('map')
const mapButton = useTemplateRef('mapButton')
/** Where the list was left when the map opened. */
let listScroll: number | null = null

const scrollToY = (top: number) => window.scrollTo({ top, behavior: 'instant' })
const scrollToResults = () => results.value?.scrollIntoView({ block: 'start', behavior: 'instant' })

async function showMap() {
  if (view.value === 'map') return
  listScroll = window.scrollY
  view.value = 'map'
  await nextTick()
  scrollToResults()
}
async function showList() {
  if (view.value === 'list') return
  view.value = 'list'
  await nextTick()
  if (listScroll !== null) scrollToY(listScroll)
}
async function locate(m: Merchant) {
  if (window.matchMedia(MOBILE).matches) {
    await showMap()
    mapButton.value?.focus({ preventScroll: true }) // the button just pressed is hidden now
  }
  map.value?.focus(m)
}

// New results start from the top: scroll up to them, but never down.
watch(filtered, () => {
  listScroll = null
  const before = window.scrollY
  scrollToResults()
  if (window.scrollY > before) scrollToY(before)
}, { flush: 'post' })
</script>

<template>
  <div>
    <div class="container page-body">
      <section class="page-section discounts">
        <h2 data-en="DISCOUNTS">优惠列表</h2>

        <div class="filter-bar">
          <input
            v-model="search" class="filter-search" type="search" enterkeyhint="search"
            aria-label="搜索商家" placeholder="搜索商家、地址或优惠" @keydown.enter="onSearchEnter"
          >
          <div class="filter-row">
            <select v-model="area" aria-label="区域">
              <option value="">全部区域</option>
              <option v-for="a in discountAreas" :key="a" :value="a">{{ a }}</option>
            </select>
            <select v-model="category" aria-label="类型">
              <option value="">全部类型</option>
              <option v-for="c in discountCategories" :key="c" :value="c">{{ c }}</option>
            </select>
            <div class="view-switch" role="group" aria-label="显示方式">
              <button type="button" :aria-pressed="view === 'list'" @click="showList">列表</button>
              <button ref="mapButton" type="button" :aria-pressed="view === 'map'" @click="showMap">地图</button>
            </div>
          </div>
          <p class="filter-count muted" role="status">共 {{ filtered.length }} 家商家</p>
        </div>

        <div ref="results" class="results" :class="`show-${view}`">
          <div class="results-list">
            <section v-for="group in groups" :key="group.name" class="area-group">
              <h3>{{ group.name }} <span class="muted">{{ group.merchants.length }} 家</span></h3>
              <div class="area-merchants">
                <MerchantCard v-for="m in group.merchants" :key="m.id" :merchant="m" :locatable="map?.canLocate(m)" @locate="locate(m)" />
              </div>
            </section>
            <p v-if="!filtered.length" class="muted">
              暂无符合条件的商家 <button type="button" class="filter-reset" @click="clearFilters">清除筛选</button>
            </p>
          </div>
          <div class="results-map">
            <DiscountMap ref="map" :merchants="filtered" />
          </div>
        </div>

        <p class="muted disclaimer">优惠内容以商家当日实际执行为准。</p>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* The filters stick below the site header, and the map below the filters. */
.discounts {
  --control-h: 48px;
  --filter-h: calc(var(--control-h) + 24px);
  --sticky-h: calc(var(--header-h) + var(--filter-h));
}

/* ---- filters ---- */
.filter-bar {
  position: sticky;
  top: var(--header-h);
  z-index: 5;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: -12px 0 12px;
  padding: 12px 0;
  background: #fff;
}
.filter-search { flex: 0 1 320px; }
.filter-row { display: flex; gap: 12px; }
.filter-row select { width: 190px; }
.filter-bar :is(input, select) {
  min-width: 0;
  height: var(--control-h);
  padding: 0 16px;
  border: 1px solid var(--line);
  border-radius: var(--radius-sm);
  background: #fff;
  color: var(--brand-navy);
  font: inherit;
}
.filter-bar select {
  padding-right: 36px;
  background: #fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%2303207b' stroke-width='1.6'/%3E%3C/svg%3E") right 16px center / 12px no-repeat;
  appearance: none;
  text-overflow: ellipsis;
  cursor: pointer;
}
/* Drawn on the border: the usual offset ring would run into the neighbouring controls
   and be cut off by the sticky filter row on mobile. */
.filter-bar :is(input, select, button):focus-visible { outline: 2px solid var(--brand-navy); outline-offset: -1px; }
.filter-count { margin: 0 0 0 auto; font-size: 0.9rem; white-space: nowrap; }
.filter-reset { padding: 0; background: none; border: 0; color: var(--brand-blue); font-weight: 600; cursor: pointer; }
.view-switch { display: none; }

/* ---- list and map ---- */
/* Scroll margins add to the page's own scroll-padding-top: header + 16px. */
.results {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 420px);
  align-items: start;
  gap: 28px;
  scroll-margin-top: calc(var(--filter-h) - 4px);
}
.results-map {
  --map-h: clamp(240px, calc(100vh - var(--sticky-h) - 32px), 720px);
  position: sticky;
  top: calc(var(--sticky-h) + 12px);
}
/* Keeps links and buttons reached with the keyboard clear of the sticky filters. */
.results-list :deep(:is(a, button)) { scroll-margin-top: var(--filter-h); }
.area-group + .area-group { margin-top: 36px; }
.area-group h3 { margin-bottom: 14px; }
.area-group h3 span { margin-left: 6px; font-size: 0.85rem; font-weight: 400; }
.area-merchants { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.disclaimer { margin: 28px 0 0; font-size: 0.88rem; }

@media (max-width: 1050px) {
  .results { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px; }
  .area-merchants { grid-template-columns: 1fr; }
  .filter-row select { width: 150px; }
}

/* Phones held sideways: leave the height to the list and the map. */
@media (min-width: 761px) and (max-height: 560px) {
  .discounts { --filter-h: 0px; }
  .filter-bar { position: static; }
}

@media (max-width: 760px) {
  .discounts {
    --control-h: 44px;
    --filter-h: calc(var(--control-h) + 16px);
    --count-h: 40px;
  }

  /* The search box scrolls away; the row with the filters and the view switch stays. */
  .filter-bar { display: contents; }
  .filter-search { width: 100%; }
  .filter-row {
    position: sticky;
    top: var(--header-h);
    z-index: 5;
    gap: 8px;
    margin: 4px -16px 0; /* as wide as the screen */
    padding: 8px 16px;
    background: #fff;
  }
  .filter-row select { flex: 1 1 0; width: 0; padding: 0 28px 0 12px; background-position: right 10px center; }
  .filter-count { margin: 0; font-size: 0.85rem; line-height: var(--count-h); }

  .view-switch { display: flex; flex: none; padding: 3px; background: var(--pale-2); border-radius: var(--radius-sm); }
  .view-switch button {
    padding: 0 12px;
    background: none;
    border: 0;
    border-radius: 4px;
    color: var(--muted);
    font-size: 0.92rem;
    font-weight: 600;
    cursor: pointer;
  }
  .view-switch button[aria-pressed='true'] { background: #fff; color: var(--brand-navy); box-shadow: var(--shadow-sm); }

  .results { display: block; scroll-margin-top: calc(var(--filter-h) + var(--count-h) - 16px); }
  .results-map { --map-h: max(260px, calc(100svh - var(--sticky-h) - var(--count-h) - 16px)); position: static; }
  /* Out of sight but still laid out at full size: maps cannot fit their pins in a `display: none` box. */
  .show-list .results-map { height: 0; overflow: hidden; visibility: hidden; }
  .show-map .area-group { display: none; }

  .area-group + .area-group { margin-top: 24px; }
  .area-group h3 { margin-bottom: 0; font-size: 1.05rem; }
  .area-merchants { gap: 0; }
}

@media (max-width: 360px) {
  .filter-row select { padding: 0 20px 0 8px; background-position: right 6px center; background-size: 10px; font-size: 0.82rem; }
  .view-switch button { padding: 0 9px; }
}
</style>
