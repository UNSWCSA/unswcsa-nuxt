<script setup lang="ts">
import { merchandise } from '~/data/site'

definePageMeta({
  hero: {
    title: '学联周边',
    subtitle: '把学联带在身边',
    actions: [{ label: '咨询购买', to: '/merchandise#merch-contact', icon: '↓', variant: 'red' }],
  },
})
useSeoMeta({
  title: '学联周边',
  description: '新南学联周边展示：联名冲锋衣、微信红包封面与钥匙扣，扫码添加微信即可咨询。',
})
</script>

<template>
  <div>
    <div class="container page-body">
      <section class="page-section">
        <h2 data-en="MERCHANDISE">周边展示</h2>
        <section v-for="m in merchandise" :key="m.name" class="merch-group">
          <h3>{{ m.name }}</h3>
          <div class="two-grid">
            <figure v-for="img in m.images" :key="img.src" class="merch-card">
              <a :href="img.src" target="_blank" rel="noopener noreferrer" :aria-label="`查看${m.name}（${img.label}）原图（新窗口）`">
                <img :src="img.src" :alt="`${m.name}：${img.label}`" :width="img.width" :height="img.height" loading="lazy">
              </a>
              <figcaption>{{ img.label }}</figcaption>
            </figure>
          </div>
        </section>
      </section>

      <section id="merch-contact" class="page-section">
        <div class="section-heading">
          <h2 data-en="CONTACT US">咨询购买</h2>
          <p class="muted">所有周边均可扫码咨询，点击二维码可查看原图</p>
        </div>
        <div class="contact-card">
          <a href="/images/merchandise/contact-wechat-qr.jpg" target="_blank" rel="noopener noreferrer" aria-label="查看周边咨询微信二维码原图（新窗口）">
            <img src="/images/merchandise/contact-wechat-qr.jpg" alt="周边咨询微信二维码" width="888" height="1131" loading="lazy">
          </a>
          <span>微信扫码咨询</span>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
/* ---- products ---- */
.merch-group + .merch-group { margin-top: 48px; }
.merch-group h3 { margin-bottom: 16px; }

.merch-card {
  margin: 0;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  overflow: hidden;
  transition: transform 0.2s var(--ease), box-shadow 0.2s;
}
.merch-card:hover { transform: translateY(-3px); box-shadow: var(--shadow-md); }
.merch-card a { display: block; padding: 16px; }
.merch-card img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: contain; }
.merch-card figcaption { padding: 12px 16px; background: var(--pale); color: var(--brand-navy); font-weight: 600; text-align: center; }

/* a product with a single image takes the whole row */
.merch-card:only-child { grid-column: 1 / -1; }
.merch-card:only-child img { aspect-ratio: 21 / 9; }

/* ---- contact QR code ---- */
.contact-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  padding: 24px 16px 20px;
  background: var(--pale);
  border-radius: var(--radius);
  color: var(--brand-navy);
  font-weight: 600;
}
.contact-card a { display: block; max-width: 100%; padding: 10px; background: #fff; border-radius: var(--radius-sm); }
.contact-card img { display: block; width: 260px; height: auto; }

@media (max-width: 760px) {
  .merch-group + .merch-group { margin-top: 36px; }
  .merch-card a { padding: 12px; }
  .merch-card:only-child img { aspect-ratio: 3 / 2; }
}
</style>
