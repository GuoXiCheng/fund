<script setup lang="ts">
import { data as guides } from "./guide.data";

function hideFailedCover(event: Event) {
  const image = event.currentTarget;
  if (image instanceof HTMLImageElement) {
    image.hidden = true;
  }
}
</script>

# 使用指南

<div v-if="guides.length" class="guide-list">
  <a
    v-for="guide in guides"
    :key="guide.url"
    class="guide-card"
    :href="guide.url"
    target="_blank"
    rel="noopener noreferrer"
  >
    <img class="guide-card__cover" :src="guide.cover" :alt="guide.title" @error="hideFailedCover" />
    <h2 class="guide-card__title">{{ guide.title }}</h2>
    <p class="guide-card__summary">{{ guide.summary }}</p>
  </a>
</div>
<p v-else class="guide-list__empty">暂无使用指南</p>

<style scoped>
.guide-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.guide-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition:
    border-color 0.2s,
    background-color 0.2s;
}

.guide-card:hover {
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-bg-soft);
}

.guide-card__cover {
  width: 100%;
  height: auto;
  border-radius: 6px;
}

.guide-card__title {
  margin: 0;
  border-top: 0;
  padding-top: 0;
  font-size: 1.1rem;
}

.guide-card__summary {
  margin: 0;
}

.guide-list__empty {
  color: var(--vp-c-text-2);
}
</style>