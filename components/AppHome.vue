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
          <img
            class="feature-shot"
            :src="f.image"
            :alt="f.title"
            loading="lazy"
          />
        </div>
        <div class="feature-info">
          <h2>{{ f.title }}</h2>
          <p>{{ f.desc }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  color: #fff;
  position: relative;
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

.hero-content {
  background: rgba(0, 0, 0, 0.6);
  padding: 20px;
  border-radius: 16px;
}

.hero-content,
.hero-illustration {
  z-index: 10;
}

.title {
  font-size: clamp(28px, 5vw, 44px);
  line-height: 1.15;
  margin: 0 0 12px;
}
.subtitle {
  font-size: 16px;
  opacity: 0.8;
  margin: 0 0 24px;
}

.downloads {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 4px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  background: #fff;
  color: #1f2937;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.2s ease;
}
.btn small {
  opacity: 0.6;
  font-weight: 500;
}
.btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
}
.btn.primary {
  background: var(--vp-button-brand-bg);
  color: #fff;
  border-color: transparent;
  box-shadow: 0 6px 16px rgba(37, 99, 235, 0.3);
}
.btn.primary:hover {
  filter: brightness(1.05);
}

.meta {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 14px;
  font-size: 13px;
  opacity: 0.8;
}
.link {
  color: var(--vp-button-brand-bg);
  text-decoration: none;
}
.link:hover {
  text-decoration: underline;
}

.hero-illustration {
  display: flex;
  justify-content: center;
}
.hero-illustration .screenshot {
  width: 100%;
  max-width: 520px;
}

.feature-shot {
  transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease;
  will-change: transform;
}
.feature-shot:hover {
  transform: translateY(-4px) scale(1.02);
}

.features {
  padding: 32px 0 64px;
}

.feature-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  align-items: center;
  margin: 24px 0;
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
.feature-shot {
  width: 100%;
  max-width: 520px;
  height: auto;
  border-radius: 4px;
}

.feature-info h2 {
  margin: 8px 0 16px;
  font-size: 2rem;
}
.feature-info p {
  margin: 0;
  opacity: 0.85;
  font-size: 1.2rem;
  line-height: 1.2;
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
  .downloads {
    justify-content: center;
  }
  .meta {
    justify-content: center;
  }

  .feature-row {
    grid-template-columns: 1fr;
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
  }
  .feature-shot {
    width: 100%;
  }
}

@media (max-width: 520px) {
  .downloads {
    gap: 10px;
  }
  .btn {
    flex: 1 1 calc(50% - 10px);
    justify-content: center;
  }
}
</style>
