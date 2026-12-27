/** Partner merchants shown on /discount. Add an entry here to list a new one. */
export const discountAreas = ['Kingsford 主街', 'City', 'Zetland & Waterloo', 'Mascot', '其它区域', '线上'] as const
export const discountCategories = ['餐饮', '休闲娱乐', '美容健身', '购物与服务'] as const

export interface Merchant {
  /** Also the logo file name. */
  id: string
  name: string
  area: typeof discountAreas[number]
  category: typeof discountCategories[number]
  /** One line per offer. */
  offers: string[]
  /** Street address; leave out for online-only merchants. */
  address?: string
  /** [lat, lng]. Without it the merchant has no pin on the map. */
  position?: [number, number]
  /**
   * Google Place ID, so the Google Maps link opens exactly this shop; without it the link
   * searches for name and address.
   */
  placeId?: string
  contact?: string
  link?: { label: string, url: string }
  /** File in /images/discount; without one, the first character of the name is shown. */
  logo?: string
  /** Renewal not confirmed by the merchant yet: the card asks visitors to check first. */
  unconfirmed?: boolean
  /**
   * What is in doubt about the shop, such as 可能已停业. The card is greyed out with this label
   * and the map shows no pin. Remove it once checked.
   */
  issue?: string
  /** Last valid day (Sydney), YYYY-MM-DD. The merchant is hidden afterwards. */
  validUntil?: string
}

export const merchants: Merchant[] = [
  // ---- Kingsford ----
  { id: 'beau-tea-leaf', name: '茶色添香', area: 'Kingsford 主街', category: '餐饮', offers: ['9 折'], address: 'Shop 1/524 Anzac Parade, Kingsford NSW 2032', position: [-33.92356, 151.22795], placeId: 'ChIJT3SMYoWxEmsR17zZTnuYS5Q', contact: '0451 604 826', logo: 'beau-tea-leaf.webp', issue: '可能已停业' },
  { id: 'er-zi-wa-wa', name: '儿子娃娃', area: 'Kingsford 主街', category: '餐饮', offers: ['9 折'], address: '474 Anzac Parade, Kingsford NSW 2032', position: [-33.92237, 151.22735], placeId: 'ChIJI2-lRgCxEmsRqTI0JGz4p18', contact: '0451 951 208', logo: 'er-zi-wa-wa.webp', issue: '营业状态待确认' },
  { id: 'taste-of-asia', name: '亚洲风味', area: 'Kingsford 主街', category: '餐饮', offers: ['9 折'], address: '321 Anzac Parade, Kingsford NSW 2032', position: [-33.92256, 151.22665], placeId: 'ChIJIQTZxtCxEmsRcx7pB0gpYfc', contact: '02 9212 3088', logo: 'taste-of-asia.webp' },
  { id: 'washoku-kitchen', name: '禾木厨房', area: 'Kingsford 主街', category: '餐饮', offers: ['85 折'], address: '385 Anzac Parade, Kingsford NSW 2032', position: [-33.92466, 151.22764], placeId: 'ChIJtyEQvKCxEmsRxO_EpN8jZ48', logo: 'washoku-kitchen.webp' },
  { id: 'dong-dong-noodles', name: '東東麵家', area: 'Kingsford 主街', category: '餐饮', offers: ['满 $40 打 9 折'], address: '428 Anzac Parade, Kingsford NSW 2032', position: [-33.9215, 151.2272], placeId: 'ChIJu5cK2o6xEmsRBUXk6qqbkdE', contact: '02 9662 1877', logo: 'dong-dong-noodles.webp', issue: '暂停营业' },
  { id: 'kingsford-peking', name: '豐澤楼', area: 'Kingsford 主街', category: '餐饮', offers: ['85 折'], address: '498 Anzac Parade, Kingsford NSW 2032', position: [-33.92301, 151.22761], placeId: 'ChIJ9Rdx3nOxEmsRh_XSjomhb8M', contact: '02 8040 6979', logo: 'kingsford-peking.webp' },
  { id: 'lao-li-luosi', name: '老李广西螺蛳煲', area: 'Kingsford 主街', category: '餐饮', offers: ['9 折'], address: '524 Anzac Parade, Kingsford NSW 2032', position: [-33.92356, 151.22795], placeId: 'ChIJZeaht52xEmsRHNKJ4sCnz4k', issue: '可能已停业' },

  // ---- City ----
  { id: 'dice-inn', name: 'DICE INN 桌游吧', area: 'City', category: '休闲娱乐', offers: ['优惠价 $15（原价 $18）'], address: '401/630 George St, Sydney NSW 2000', position: [-33.87613, 151.20659], placeId: 'ChIJPyxudM-vEmsRl_gvPYPazG8', contact: '0431 884 538', logo: 'dice-inn.webp', unconfirmed: true, issue: '地址待确认' },
  { id: 'sugar-ktv', name: 'Sugar KTV', area: 'City', category: '休闲娱乐', offers: ['周日至周四：送 1.5L 啤酒或小吃拼盘', '生日：送 $500 生日房 + 生日蛋糕', '消费满 $2000：送轩尼诗一瓶'], address: 'Level 1, 15 Goulburn St, Sydney NSW 2000', position: [-33.87782, 151.20423], placeId: 'ChIJR9Uv9zmvEmsRG510WFu8B0M', contact: '0458 807 187', logo: 'sugar-ktv.webp', unconfirmed: true },
  { id: 'spice-world', name: '香天下', area: 'City', category: '餐饮', offers: ['整单 8 折（酒水、海鲜除外）', '包间满足标准人数可免最低消费'], address: '405-411 Sussex St, Haymarket NSW 2000', position: [-33.8785, 151.20443], placeId: 'ChIJZTULWCOuEmsRto0juYZvu1Y', contact: '微信：SPICEWORLDHOTPOT', logo: 'spice-world.webp' },
  { id: 'wao-superclub', name: 'WAO Superclub', area: 'City', category: '休闲娱乐', offers: ['85 折（报 UNSWCSA）'], address: '330 George St, Sydney NSW 2000', position: [-33.86652, 151.20745], placeId: 'ChIJI3HkWECuEmsRL4jXW-1L6hY', logo: 'wao-superclub.webp' },
  { id: 'master-zhao', name: '赵校长老火锅', area: 'City', category: '餐饮', offers: ['刷卡 9 折', '周一至周五 18:00 前结账：现金 78 折'], address: 'Shop 318-401, 25-29 Dixon St, Sydney NSW 2000', position: [-33.87778, 151.20363], placeId: 'ChIJF5qRTQqvEmsR1rUTe50QD4I', contact: '0415 686 226', logo: 'master-zhao.webp', issue: '地址待确认' },
  { id: 'beijing-dumpling', name: '老北京锅贴', area: 'City', category: '餐饮', offers: ['9 折'], address: '1 Dixon St, Sydney NSW 2000', position: [-33.87698, 151.20366], logo: 'beijing-dumpling.webp', issue: '店铺信息待确认' },
  { id: 'maocai-hotpot', name: '冒菜冒牌香锅 & 老北京锅贴', area: 'City', category: '餐饮', offers: ['9 折'], address: '1 Dixon St, Sydney NSW 2000', position: [-33.87698, 151.20366], placeId: 'ChIJK2aGQ0mvEmsR2XtHwMrmQoc', logo: 'maocai-hotpot.webp' },
  { id: 'a-bowl-of-noodles', name: '一碗面', area: 'City', category: '餐饮', offers: ['9 折'], address: '733 George St, Haymarket NSW 2000', position: [-33.88126, 151.20443], placeId: 'ChIJSTrcmLavEmsRuJiBJ8yZnt8', contact: '02 8958 7097', logo: 'a-bowl-of-noodles.webp' },
  { id: 'mr-meng', name: '孟非的小面', area: 'City', category: '餐饮', offers: ['9 折'], address: 'Level 3, 9-13 Hay St, Haymarket NSW 2000', position: [-33.87984, 151.20343], placeId: 'ChIJnYyjiSSuEmsRo0tHhV850Yw', contact: '02 9211 6045', logo: 'mr-meng.webp' },
  { id: 'milksha', name: 'Milksha', area: 'City', category: '餐饮', offers: ['9 折'], address: '653 George St, Haymarket NSW 2000', position: [-33.87899, 151.20516], placeId: 'ChIJVUOdujGvEmsRcvbBQZ_ljSI', logo: 'milksha.webp' },
  { id: '25-spices', name: '25 Spices 廿伍味（City 店）', area: 'City', category: '餐饮', offers: ['95 折'], address: 'Ground Floor, Shop 1B, 9-13 Hay St, Haymarket NSW 2000', position: [-33.87984, 151.20343], placeId: 'ChIJEX_KCwCvEmsRu-SBM5FQIwE', contact: '0414 166 888' },
  { id: 'cubic-escape-room', name: 'Cubic 密室逃脱', area: 'City', category: '休闲娱乐', offers: ['9 折（3 人及以上）'], address: 'Level 1, 741 George St, Haymarket NSW 2000', position: [-33.88133, 151.20411], placeId: 'ChIJJQ_K8oevEmsRo2sTgF6GB4g', contact: '02 9163 8993 / 微信：Cubicescapesydney', logo: 'cubic-escape-room.webp' },
  { id: 'parallel-universe', name: '平行世界', area: 'City', category: '休闲娱乐', offers: ['$8 优惠券', '周一至周五：会员可提前 1 天微信预定免费房间玩桌游（主持人费用另议）'], address: '804 George St, Haymarket NSW 2000', position: [-33.88164, 151.20492], placeId: 'ChIJvVyZs_ivEmsR5LOY_H4KIlY', logo: 'parallel-universe.webp' },
  { id: 'dynasty-karaoke', name: 'DY KTV', area: 'City', category: '休闲娱乐', offers: ['9 折'], address: 'Level 1, 63 Dixon St, Haymarket NSW 2000', position: [-33.87892, 151.20392], placeId: 'ChIJ2ZJPnySuEmsR6oMEbpU1mm8', logo: 'dynasty-karaoke.webp' },
  { id: 'mm-karaoke', name: 'MM Karaoke', area: 'City', category: '休闲娱乐', offers: ['会员 9 折', '周五、周六 19:00 后 95 折'], address: 'Market City Level 3 Shop R3.09/13 Hay St, Haymarket NSW 2000', position: [-33.87984, 151.20343], placeId: 'ChIJCXAnBBWvEmsReiP-0gZS3Lk', contact: '0413 885 688', logo: 'mm-karaoke.webp' },
  { id: 'gui-lin-ren-lao-li', name: '桂林人老李米粉', area: 'City', category: '餐饮', offers: ['9 折'], address: '401 Sussex St, Haymarket NSW 2000', position: [-33.8782, 151.2044], placeId: 'ChIJ1zP1cmyvEmsRtsUgOgbm7Bk', contact: '0415 671 016', logo: 'gui-lin-ren-lao-li.webp', unconfirmed: true },
  { id: 'ni-hao-bar', name: 'Ni Hao Bar', area: 'City', category: '餐饮', offers: ['9 折'], address: 'Level 1, 388 Pitt St, Sydney NSW 2000', position: [-33.87794, 151.20774], placeId: 'ChIJi0Ucv6yvEmsRY3ivFtZJqmM', contact: '0499 815 218', logo: 'ni-hao-bar.webp' },
  { id: 'wave', name: 'WAVE', area: 'City', category: '休闲娱乐', offers: ['12 点前免费入场', 'Booking 赠送两瓶香槟'], address: '396 Pitt St, Haymarket NSW 2000', position: [-33.87834, 151.20768], placeId: 'ChIJAZzkTgCvEmsR3BSZL9zp_Eg', contact: '0409 980 826' },
  { id: 'daniel-hotpot', name: '大牛自助火锅 Daniel Hotpot Buffet', area: 'City', category: '餐饮', offers: ['全餐全时段 88 折（不与其他优惠同享）'], address: 'Shop 2, 6-12 Harbour St, Sydney NSW 2000', position: [-33.87635, 151.20403], placeId: 'ChIJa9GBAbGvEmsRTp-IjD4ZwTI', contact: '0413 041 088', logo: 'daniel-hotpot.webp' },

  // ---- Zetland & Waterloo ----
  { id: 'zoo-family', name: 'Zoo Family', area: 'Zetland & Waterloo', category: '餐饮', offers: ['88 折 + 主菜附赠菜肴'], address: '21 Archibald Ave, Waterloo NSW 2017', position: [-33.9018, 151.2106], placeId: 'ChIJ33WQgsKxEmsR8rL5JVtnc18', logo: 'zoo-family.webp' },
  { id: 'village-crown', name: 'Village Crown', area: 'Zetland & Waterloo', category: '餐饮', offers: ['9 折'], address: 'Shop 10, 2-4 Defries Ave, Zetland NSW 2017', position: [-33.90541, 151.21271], placeId: 'ChIJW37sKeqxEmsRdqseLJK-eNQ', logo: 'village-crown.webp' },
  { id: 'bashi-kitchen', name: '巴适小厨', area: 'Zetland & Waterloo', category: '餐饮', offers: ['现金 88 折'], address: 'Shop 8, 13 Joynton Ave, Zetland NSW 2017', position: [-33.90482, 151.20867], placeId: 'ChIJgaWz6tuxEmsR2B7uNDG6f2M', contact: '0451 401 993', logo: 'bashi-kitchen.webp' },
  { id: 'nathan-road', name: '弥敦道', area: 'Zetland & Waterloo', category: '餐饮', offers: ['满 $50 减 $5', '满 $100 减 $10', '满 $200 减 $25'], address: '832 Bourke St, Waterloo NSW 2017', position: [-33.90132, 151.20986], placeId: 'ChIJuat17PixEmsRx5ck74Yug6E', logo: 'nathan-road.webp' },
  { id: 'angry-bbq', name: '怒烤烤串', area: 'Zetland & Waterloo', category: '餐饮', offers: ['现金 9 折'], address: 'Shop 2, 18 Gadigal Ave, Waterloo NSW 2017', position: [-33.90311, 151.2129], placeId: 'ChIJER0nRGSxEmsRqeGsX9DCGUo', contact: '0450 691 669', logo: 'angry-bbq.webp', issue: '可能已停业' },
  { id: 'square-handmade-bread', name: '方包', area: 'Zetland & Waterloo', category: '餐饮', offers: ['现金 9 折，刷卡 95 折'], address: 'Shop 7, 5 Potter St, Waterloo NSW 2017', position: [-33.89983, 151.21214], placeId: 'ChIJ61edd_CxEmsRhkXT_BfjAK8', contact: '微信：SquareHandmadeBread', logo: 'square-handmade-bread.webp' },
  { id: 'fresh-and-hot', name: 'Fresh & Hot 麻辣烫', area: 'Zetland & Waterloo', category: '餐饮', offers: ['9 折'], address: '4 Defries Ave, Zetland NSW 2017', position: [-33.90528, 151.2131], placeId: 'ChIJj1EYZwCxEmsRnVuc2yxPLS0', logo: 'fresh-and-hot.webp', issue: '营业状态待确认' },
  { id: 'bei-lan', name: '北蘭', area: 'Zetland & Waterloo', category: '餐饮', offers: ['现金 9 折，刷卡 95 折'], address: 'Ground Floor, 30-36 O\'Dea Ave, Waterloo NSW 2017', position: [-33.90303, 151.21033], placeId: 'ChIJt1PO7FGxEmsRGVFgtYGhvP8', contact: '0478 413 956', logo: 'bei-lan.webp' },
  { id: 'ya-lao-da', name: '鸭老大（Beaconsfield）', area: 'Zetland & Waterloo', category: '餐饮', offers: ['整单 9 折'], address: '392 Botany Rd, Beaconsfield NSW 2015', position: [-33.91002, 151.20212], placeId: 'ChIJVdRd4hGxEmsRH_WaVtGr6gw', contact: '0402 908 243', logo: 'ya-lao-da.webp' },
  { id: 'griddle-king', name: '小零煎饼', area: 'Zetland & Waterloo', category: '餐饮', offers: ['现金 9 折，刷卡 95 折'], address: '24B Gadigal Ave, Zetland NSW 2017', position: [-33.90666, 151.21108], placeId: 'ChIJWf6K8F-xEmsRLDfMgBT1Wq8', contact: '0478 413 956', logo: 'griddle-king.webp' },
  { id: 'mr-suns', name: '阿三生煎', area: 'Zetland & Waterloo', category: '餐饮', offers: ['88 折'], address: '15 Hatbox Pl, Waterloo NSW 2017', position: [-33.90305, 151.21305], placeId: 'ChIJw4ZkxdixEmsRsNmXFrc5Ibw', logo: 'mr-suns.webp' },
  { id: 'yeye-cafe', name: '椰椰冰室', area: 'Zetland & Waterloo', category: '餐饮', offers: ['9 折', '免费送一种小料'], address: 'Shop 4, 20 Archibald Ave, Waterloo NSW 2017', position: [-33.9024, 151.2131], placeId: 'ChIJ-zPnufSxEmsRJd_BqKAM54U', contact: '0413 618 076' },
  { id: 'at-dance-studio', name: 'AT 舞室', area: 'Zetland & Waterloo', category: '休闲娱乐', offers: ['大课 $20/节（原价 $35/节）', '三人及以上私课 9 折'], address: 'Shop 6, 88 Epsom Rd, Zetland NSW 2017', position: [-33.91065, 151.20737], placeId: 'ChIJvzrUAcCxEmsRxtGpoMgGMcU', logo: 'at-dance-studio.webp', issue: '可能已停业' },
  { id: 'taihang', name: '太行山 Taihang Chinese Restaurant', area: 'Zetland & Waterloo', category: '餐饮', offers: ['满 $100 减 $10'], address: 'Shop 16, 550 Botany Rd, Alexandria NSW 2015', position: [-33.91499, 151.20034], placeId: 'ChIJ2Vb301mxEmsRql9_wICpIec', contact: '0401 744 603', logo: 'taihang.webp' },
  { id: 'bubble-nini', name: 'Bubble Nini', area: 'Zetland & Waterloo', category: '餐饮', offers: ['免费加料（Free Topping）'], address: '10 Ebsworth St, Zetland NSW 2017', position: [-33.90543, 151.20408], placeId: 'ChIJw4HXAuixEmsR_pdpyzB0fFM', logo: 'bubble-nini.webp' },
  { id: 'xi-feng-tai', name: '喜鳳台', area: 'Zetland & Waterloo', category: '餐饮', offers: ['9 折'], address: 'East Village, Level 3, 2A Defries Ave, Zetland NSW 2017', position: [-33.90528, 151.2131], placeId: 'ChIJgahXf-mxEmsRLkbBAr1jqEU', contact: '02 9662 2088', logo: 'xi-feng-tai.webp' },

  // ---- Mascot ----
  { id: 'zen-pilates', name: 'Zen Pilates', area: 'Mascot', category: '美容健身', offers: ['团体 / 小组课套餐 85 折，优惠码 CSA15'], address: 'Shop 2, 39 Kent Rd, Mascot NSW 2020', position: [-33.92354, 151.18423], placeId: 'ChIJK3NmRMuxEmsRwekLK0LjhdI', contact: '02 8091 7778', link: { label: '官网', url: 'https://www.zenpilates.com.au/' }, logo: 'zen-pilates.webp' },
  { id: 'master-chen', name: '陈师傅东北菜', area: 'Mascot', category: '餐饮', offers: ['9 折'], address: '33 Kent Rd, Mascot NSW 2020', position: [-33.9224, 151.1847], placeId: 'ChIJjWG3ae2xEmsRIbErcPfMpv8', contact: '0412 487 658', logo: 'master-chen.webp' },
  { id: 'delta-hair-studio', name: 'Delta Hair Studio', area: 'Mascot', category: '美容健身', offers: ['现金 8 折'], address: 'Shop 26, 44 Church Ave, Mascot NSW 2020', position: [-33.92187, 151.18647], placeId: 'ChIJHXzngISxEmsRrLzXFuUgVmg', contact: '0449 775 826', logo: 'delta-hair-studio.webp' },
  { id: 'hannah-skin-clinic', name: 'Hannah Skin Clinic', area: 'Mascot', category: '美容健身', offers: ['诊所服务项目 85 折', '中医按摩 9 折', '含注射类项目不打折'], address: '31 Kent Rd, Mascot NSW 2020', position: [-33.92212, 151.18473], placeId: 'ChIJ8b4mziqxEmsRnVo0-a5ifyY', contact: '0420 966 902', logo: 'hannah-skin-clinic.webp' },

  // ---- Elsewhere ----
  { id: 'three-notes', name: 'THREENOTES', area: '其它区域', category: '休闲娱乐', offers: ['9 折（需提前预约）'], address: '1/502 King St, Newtown NSW 2042', position: [-33.90187, 151.17916], placeId: 'ChIJv-RBHMOxEmsRa_X67iLjtik', contact: 'threenotes_syd', link: { label: '官网', url: 'https://threenotes.store/' }, logo: 'three-notes.webp', issue: '营业状态待确认' },
  { id: 'tiny-dream-creation', name: 'Tiny Dream Creation 花店', area: '其它区域', category: '购物与服务', offers: ['商品 9 折（配送费除外）'], address: '150/102 Miller St, Pyrmont NSW 2009', position: [-33.87029, 151.19213], placeId: 'ChIJ0fka5pSvEmsRWX6m6F5mT84', contact: '微信：tinyinvisibleangel', logo: 'tiny-dream-creation.webp', issue: '可能已搬迁' },
  { id: 'ya-lao-da-surry-hills', name: '鸭老大（Surry Hills）', area: '其它区域', category: '餐饮', offers: ['整单 9 折'], address: '377 Crown St, Surry Hills NSW 2010', position: [-33.88526, 151.21378], placeId: 'ChIJbeRfFxGvEmsR0Te5k7lBfbs', contact: '0402 908 243', logo: 'ya-lao-da.webp', issue: '可能已停业' },
  { id: 'occom', name: 'Occom', area: '其它区域', category: '购物与服务', offers: ['WiFi 减 $40，优惠码 UNSWCSA', '手机卡减 $10，优惠码 UNSWCSA'], address: '104 Mount St, North Sydney NSW 2060', position: [-33.83901, 151.2093], placeId: 'ChIJD0n40emuEmsRpgyFxPwpQ84', contact: '1300 299 999 / 微信公众号：occomaus', logo: 'occom.webp' },

  // ---- Online ----
  { id: 'cashrewards', name: 'Cashrewards', area: '线上', category: '购物与服务', offers: ['新人返现 $10'], link: { label: '领取返现', url: 'https://refer.cashrewards.com.au/x/dyRGYt' }, logo: 'cashrewards.webp' },
  { id: '4px', name: '4PX 澳洲转运', area: '线上', category: '购物与服务', offers: ['全线 88 折（拼邮线路除外）'], contact: '微信小程序', logo: '4px.webp' },
  { id: 'ebest', name: 'eBest', area: '线上', category: '购物与服务', offers: ['新用户无门槛 $8 优惠券'], logo: 'ebest.webp' },
  { id: 'beneunder', name: 'HZH 蕉下', area: '线上', category: '购物与服务', offers: ['满 $1 打 95 折，满 $99 打 9 折，折扣码 UNSW'], contact: '官方小程序：HZH Premium', logo: 'beneunder.webp', validUntil: '2026-03-16' },
  { id: 'cozy-nook', name: 'Cozy Nook 锦东线上超市', area: '线上', category: '购物与服务', offers: ['官网下单 9 折', '$35 起送，满 $99 免配送费'], link: { label: '官网', url: 'https://cozy-nook.com.au/' }, logo: 'cozy-nook.webp' },
]

/** Link that opens the merchant in Google Maps, for directions (needs no API key). */
export function googleMapsUrl(m: Merchant) {
  const params = new URLSearchParams({ api: '1', query: `${m.name} ${m.address}` })
  if (m.placeId) params.set('query_place_id', m.placeId)
  return `https://www.google.com/maps/search/?${params}`
}
