import { googleMapsUrl, type Merchant } from '~/data/discounts'

/* Pins and info windows of the map on /discount. They are built as plain DOM for Leaflet
   and styled in DiscountMap.vue. */

export interface MapPin {
  merchants: Merchant[]
  position: NonNullable<Merchant['position']>
}

export function mapNode(tag: string, className: string, text = '') {
  const n = document.createElement(tag)
  n.className = className
  n.textContent = text
  return n
}

export function pinContent(list: Merchant[]) {
  const m = list[0]!
  const pin = mapNode('div', 'dmap-pin', m.logo ? '' : m.name.slice(0, 1))
  if (m.logo) {
    const img = document.createElement('img')
    img.src = `/images/discount/${m.logo}`
    img.alt = ''
    pin.append(img)
  }
  if (list.length > 1) pin.append(mapNode('span', 'dmap-count', String(list.length)))
  return pin
}

export function infoContent(list: Merchant[]) {
  const root = mapNode('div', 'dmap-info')
  for (const m of list) {
    const item = mapNode('div', 'dmap-info-item')
    item.append(mapNode('strong', '', m.name))
    for (const offer of m.offers) item.append(mapNode('p', 'dmap-offer', offer))
    if (m.unconfirmed) item.append(mapNode('p', '', '优惠可能有变，请先向商家确认'))
    item.append(mapNode('p', '', m.address))
    const a = document.createElement('a')
    a.href = googleMapsUrl(m)
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
    a.textContent = '在 Google 地图中打开 ↗'
    item.append(a)
    root.append(item)
  }
  return root
}

/** Merchants without a position, or with an open `issue`, are left off the map. */
export const hasPin = (m: Merchant): m is Merchant & Pick<MapPin, 'position'> => !!m.position && !m.issue

/** Merchants in the same building share one pin. */
export function groupByPosition(merchants: Merchant[]): MapPin[] {
  const pins = new Map<string, MapPin>()
  for (const m of merchants.filter(hasPin)) {
    const key = m.position.join()
    const pin = pins.get(key)
    if (pin) pin.merchants.push(m)
    else pins.set(key, { merchants: [m], position: m.position })
  }
  return [...pins.values()]
}
