<script setup lang="ts">
import 'leaflet/dist/leaflet.css'
import type * as Leaflet from 'leaflet'
import type { MarkerClusterGroup } from 'leaflet.markercluster'
import type { Merchant } from '~/data/discounts'

const props = defineProps<{ merchants: Merchant[] }>()

const canvas = useTemplateRef('canvas')
const status = ref<'loading' | 'ready' | 'failed'>('loading')

let L: typeof Leaflet
let map: Leaflet.Map | undefined
let clusters: MarkerClusterGroup | undefined
let pins: MapPin[] = []
let disposed = false

/** Leaflet needs the DOM, so it is only loaded in the browser. */
async function createMap() {
  const [leaflet, { MarkerClusterGroup }] = await Promise.all([import('leaflet'), import('leaflet.markercluster')])
  if (disposed || !canvas.value) return
  L = leaflet

  // No wheel zoom, so scrolling the page does not get stuck on the map.
  map = L.map(canvas.value, { center: [-33.9, 151.207], zoom: 13, scrollWheelZoom: false })
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors',
  }).addTo(map)

  clusters = new MarkerClusterGroup({
    clusterLabel: (c) => `${c.getChildCount()} 个地点，点击放大`,
    showCoverageOnHover: false,
    maxClusterRadius: 50,
    disableClusteringAtZoom: 18,
    iconCreateFunction: (c) => L.divIcon({
      className: '',
      html: mapNode('div', 'dmap-cluster', String(c.getChildCount())),
      iconSize: [46, 46],
    }),
  })
  // The plugin supports Leaflet 1.9, but its types are written for 2.0.
  map.addLayer(clusters as unknown as Leaflet.Layer)
}

function createMarker(pin: MapPin) {
  const title = pin.merchants.map((m) => m.name).join('、')
  return L.marker(pin.position, {
    title,
    alt: title,
    icon: L.divIcon({ className: '', html: pinContent(pin.merchants), iconSize: [40, 40] }),
  }).on('click', () => openInfo(pin))
}

/** Replaces all pins and zooms to show them. */
function drawPins() {
  if (!map || !clusters) return
  map.closePopup()
  clusters.clearLayers()
  pins = groupByPosition(props.merchants)
  clusters.addLayers(pins.map(createMarker))
  // Not animated: a running zoom would override a focus() that follows right away.
  if (pins.length) map.fitBounds(L.latLngBounds(pins.map((p) => p.position)), { padding: [40, 40], maxZoom: 16, animate: false })
}

/** Lists the merchants of a pin, starting with `first`. */
function openInfo(pin: MapPin, first?: Merchant) {
  const list = first ? [first, ...pin.merchants.filter((m) => m !== first)] : pin.merchants
  // Placed by position, not by marker: the marker may still be inside a cluster.
  L.popup({ maxWidth: 300, maxHeight: 280, offset: [0, -16] })
    .setLatLng(pin.position)
    .setContent(infoContent(list))
    .openOn(map!)
}

defineExpose({
  /** False until the map has loaded, and for merchants without a pin. */
  canLocate: (m: Merchant) => status.value === 'ready' && hasPin(m),
  /** Centers the map on a merchant and opens its details. */
  focus(m: Merchant) {
    const pin = pins.find((p) => p.merchants.includes(m))
    if (!map || !pin) return
    map.setView(pin.position, 18, { animate: false })
    openInfo(pin, m)
  },
})

onMounted(async () => {
  try {
    await createMap()
    drawPins()
    status.value = 'ready'
  } catch (err) {
    console.error('[discount map]', err)
    status.value = 'failed'
  }
})
watch(() => props.merchants, drawPins)
onBeforeUnmount(() => {
  disposed = true
  map?.remove()
})
</script>

<template>
  <div class="dmap">
    <p v-if="status === 'failed'" class="dmap-failed muted" role="status">
      地图暂时无法显示，可点击商家的地址在 Google 地图中查看。
    </p>
    <div v-else ref="canvas" class="dmap-canvas" role="region" aria-label="合作商家地图" />
  </div>
</template>

<style scoped>
/* Height: --map-h, set by the page. isolation keeps the map's own z-indexes below the sticky header */
.dmap-canvas { isolation: isolate; height: var(--map-h, 520px); background: var(--pale-2); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
.dmap-failed { margin: 0; padding: 18px 22px; background: var(--pale); border-radius: var(--radius); }
</style>

<!-- Pins and info windows (app/utils/discountMap.ts) are created outside Vue, so scoped styles do not reach them. -->
<style>
.dmap-pin {
  position: relative;
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  background: #fff;
  border: 2px solid var(--brand-navy);
  border-radius: 50%;
  box-shadow: var(--shadow-md);
  color: var(--brand-navy);
  font-weight: 700;
  font-size: 16px;
}
/* specific enough to win over Leaflet's own rules for images in markers */
.dmap .dmap-canvas .dmap-pin img { width: 100%; height: 100%; max-width: 100% !important; object-fit: contain; border-radius: 50%; }
.dmap-count {
  position: absolute;
  top: -8px;
  right: -8px;
  min-width: 20px;
  padding: 0 5px;
  background: var(--brand-red);
  border-radius: 10px;
  color: #fff;
  font-size: 12px;
  line-height: 20px;
  text-align: center;
}
.dmap-cluster {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  background: var(--brand-navy);
  border: 3px solid #fff;
  border-radius: 50%;
  box-shadow: var(--shadow-md);
  color: #fff;
  font-weight: 700;
  font-size: 15px;
}
.dmap-info { color: var(--ink); font-size: 13px; line-height: 1.55; }
.dmap-info-item + .dmap-info-item { margin-top: 12px; padding-top: 12px; border-top: 1px solid var(--line); }
.dmap-info strong { color: var(--brand-navy); font-size: 15px; }
.dmap .dmap-info p { margin: 2px 0; }
.dmap .dmap-info .dmap-offer { color: var(--brand-red); font-weight: 600; }
</style>
