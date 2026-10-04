<script setup>
import { ref, onMounted } from 'vue'
import { defineClientComponent, useData } from 'vitepress'
import detectOs from 'licia/detectOs'

const t = (en, zh) => (useData().lang.value === 'zh' ? zh : en)

const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, required: true },
  version: { type: String, required: true },
  downloads: { type: Array, required: true },
  features: { type: Array, required: true },
  screenshot: { type: String, default: '/screenshot.png' },
  code: { type: String, required: true },
  changelogUrl: { type: String, required: true },
})

const lunaShaderToyPlayerRef = ref(null)
const LunaShaderToyPlayer = defineClientComponent(
  () => import('luna-shader-toy-player/vue'),
  [
    {
      ref: lunaShaderToyPlayerRef,
    },
  ]
)

const renderPass = ref([
  {
    inputs: [],
    outputs: [],
    code: props.code,
    name: 'Image',
    description: '',
    type: 'image',
  },
])

const recommended = ref('')

function trackDownload(d) {
  if (typeof window.gtag !== 'function') return
  window.gtag('event', 'download', {
    platform: d.key,
    file_extension: d.ext,
    link_url: d.href,
  })
}

onMounted(() => {
  let os = detectOs()
  if (os === 'os x') {
    os = 'mac'
  }
  recommended.value = os
})
</script>

<template>
  <section class="hero">
    <luna-shader-toy-player
      class="background-canvas"
      :controls="false"
      :renderPass="renderPass"
    />
    <div class="hero-scrim" aria-hidden="true"></div>
    <div class="container">
      <div class="hero-content">
        <h1 class="title">{{ props.title }}</h1>
        <p class="subtitle">{{ props.subtitle }}</p>

        <div class="downloads">
          <a
            v-for="d in props.downloads"
            :key="d.key"
            class="btn"
            :class="{ primary: recommended === d.key }"
            :href="d.href"
            target="_blank"
            rel="noopener"
            @click="trackDownload(d)"
          >
            <span>{{ d.name }}</span>
            <small>{{ d.ext }}</small>
          </a>
        </div>

        <div class="meta">
          <span class="version"
            >{{ t('Latest version', '最新版本') }} v{{ props.version }}</span
          >
          <a
            class="link"
            :href="props.changelogUrl"
            target="_blank"
            rel="noopener"
            >{{ t('View changelog', '查看更新日志') }}</a
          >
        </div>
      </div>

      <div class="hero-illustration">
        <img class="screenshot" :src="props.screenshot" loading="lazy" />
      </div>
    </div>
  </section>

  <section class="features" id="features">
    <div class="container">
      <div
        v-for="(f, i) in props.features"
        :key="f.title"
        class="feature-row"
        :class="{ reverse: i % 2 === 1 }"
      >
        <div class="feature-media">
          <div class="feature-frame">
            <img
              class="feature-shot"
              :src="f.image"
              :alt="f.title"
              loading="lazy"
            />
          </div>
        </div>
        <div class="feature-info">
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
          <span class="feature-rule"></span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  color: #fff;
  position: relative;
  overflow: hidden;
}

.container {
  max-width: 1152px;
  margin: 0 auto;
  padding: 48px 20px;
}
.hero .container {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: 40px;
}

.background-canvas {
  background-color: #000;
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
}

/* Left-anchored scrim: fades the shader behind the text for legibility
   without boxing it in. The shader stays visible on the right where the
   screenshot sits, so the background remains part of the design. */
.hero-scrim {
  position: absolute;
  inset: 0;
  z-index: 5;
  pointer-events: none;
  background: linear-gradient(
    100deg,
    rgba(8, 8, 10, 0.88) 0%,
    rgba(8, 8, 10, 0.62) 38%,
    rgba(8, 8, 10, 0.18) 62%,
    rgba(8, 8, 10, 0.42) 100%
  );
}

.hero-content,
.hero-illustration {
  position: relative;
  z-index: 10;
}

.hero-content {
  padding: 28px 24px;
  border-radius: 14px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(10, 10, 12, 0.42);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.title {
  font-size: clamp(30px, 5.2vw, 46px);
  line-height: 1.08;
  letter-spacing: -0.02em;
  font-weight: 700;
  margin: 0 0 12px;
}
.subtitle {
  font-size: 16px;
  line-height: 1.55;
  opacity: 0.78;
  margin: 0 0 26px;
  max-width: 38ch;
}

.downloads {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 9px 13px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  background: rgba(255, 255, 255, 0.06);
  color: #f3f4f6;
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
  transition: transform 0.18s ease, background 0.18s ease,
    border-color 0.18s ease, box-shadow 0.18s ease;
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}
.btn small {
  opacity: 0.55;
  font-weight: 500;
  font-family: var(
    --vp-font-family-mono,
    ui-monospace,
    SFMono-Regular,
    Menlo,
    Consolas,
    monospace
  );
  font-size: 11px;
}
.btn:hover {
  transform: translateY(-1px);
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.26);
}
.btn:focus-visible {
  outline: 2px solid #f5a623;
  outline-offset: 2px;
}
/* Recommended CTA stays brand-green so it reads as the clear default pick
   against the quieter glass secondaries. */
.btn.primary {
  background: var(--vp-button-brand-bg);
  color: #04140a;
  border-color: transparent;
  box-shadow: 0 6px 18px rgba(15, 194, 94, 0.32);
}
.btn.primary small {
  opacity: 0.7;
  color: #04140a;
}
.btn.primary:hover {
  filter: brightness(1.06);
  background: var(--vp-button-brand-hover-bg);
}

.meta {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 16px;
  font-size: 13px;
  opacity: 0.8;
  font-variant-numeric: tabular-nums;
}
.link {
  color: #f5a623;
  text-decoration: none;
  border-bottom: 1px solid rgba(245, 166, 35, 0.3);
  padding-bottom: 1px;
  transition: border-color 0.18s ease;
}
.link:hover {
  border-color: #f5a623;
}

.hero-illustration {
  display: flex;
  justify-content: center;
}
.hero-illustration .screenshot {
  width: 100%;
  max-width: 520px;
  border-radius: 8px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.5);
}

/* Feature section: editorial zigzag with a display headline, framed
   screenshots that lift on hover, and oversized index numerals as the
   structural device tying the rows together. */
.features {
  padding: 40px 0 80px;
  background: var(--vp-c-bg, #fff);
}

.feature-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 56px;
  align-items: center;
  margin: 0;
}
/* Hairline divider between rows — structural, not decorative. */
.feature-row + .feature-row {
  margin-top: 72px;
  padding-top: 72px;
  border-top: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.08));
}
.feature-row.reverse .feature-media {
  order: 2;
}
.feature-row.reverse .feature-info {
  order: 1;
}

.feature-media {
  display: flex;
  justify-content: center;
  align-items: center;
}
/* Frame gives the screenshot a layered stage: a tinted backplate offset
   behind the image + a soft glow on hover. The image lifts slightly. */
.feature-frame {
  position: relative;
  width: 100%;
  max-width: 520px;
  border-radius: 14px;
  padding: 14px;
  background: var(--vp-c-bg-alt, #f6f6f7);
  border: 1px solid var(--vp-c-divider, rgba(0, 0, 0, 0.08));
  box-shadow: 0 20px 50px -20px rgba(0, 0, 0, 0.25);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}
.feature-frame::before {
  content: '';
  position: absolute;
  inset: 14px;
  border-radius: 8px;
  background: radial-gradient(
    120% 80% at 50% 0%,
    rgba(15, 194, 94, 0.1),
    transparent 70%
  );
  pointer-events: none;
}
.feature-frame:hover {
  transform: translateY(-6px);
  box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.32);
}
.feature-shot {
  position: relative;
  display: block;
  width: 100%;
  height: auto;
  border-radius: 6px;
  z-index: 1;
}

.feature-info {
  position: relative;
  max-width: 44ch;
  padding: 8px 0;
}
.feature-info h3 {
  margin: 0 0 14px;
  font-size: clamp(1.6rem, 2.6vw, 2.1rem);
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: -0.015em;
}
.feature-info p {
  margin: 0 0 24px;
  opacity: 0.72;
  font-size: 1.05rem;
  line-height: 1.65;
}
/* A short brand-colored rule under the text closes each row and echoes
   the hero accent. */
.feature-rule {
  display: block;
  width: 48px;
  height: 3px;
  border-radius: 2px;
  background: var(--vp-c-brand-1, #0fc25e);
}

@media (max-width: 960px) {
  .hero .container {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .hero-illustration {
    order: -1;
    justify-content: center;
  }
  .hero-illustration .screenshot {
    width: 100%;
  }
  .hero-content {
    text-align: center;
  }
  .subtitle {
    margin-left: auto;
    margin-right: auto;
  }
  .downloads {
    justify-content: center;
  }
  .meta {
    justify-content: center;
  }

  .feature-row {
    grid-template-columns: 1fr;
    gap: 28px;
  }
  .feature-row.reverse .feature-media,
  .feature-row.reverse .feature-info {
    order: initial;
  }
  .feature-media {
    justify-content: center;
  }
  .feature-info {
    text-align: center;
    max-width: none;
  }
  .feature-rule {
    margin-left: auto;
    margin-right: auto;
  }
  .feature-shot {
    width: 100%;
  }
}

@media (max-width: 520px) {
  .downloads {
    gap: 8px;
  }
  .btn {
    flex: 1 1 calc(50% - 8px);
    justify-content: center;
  }
}
</style>
