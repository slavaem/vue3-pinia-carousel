<template>
  <div class="carousel-container">
    <div class="carousel-wrapper">
      <button class="nav prev" @click="prevSlide">&lt;</button>

      <div class="carousel-viewport" ref="viewport">
        <div class="carousel-track">
          <div
            v-for="(img, index) in store.infiniteList"
            :key="img.id + '-clone-' + index"
            class="carousel-item"
            :class="{ selected: store.selected.includes(img.download_url) }"
            @click="store.toggleSelect(img.download_url)"
          >
            <img :src="img.download_url" :alt="img.author" />
            <div class="overlay" v-if="store.selected.includes(img.download_url)">✓</div>
          </div>
        </div>
      </div>

      <button class="nav next" @click="nextSlide">&gt;</button>
    </div>
    <div class="selected-images" v-if="store.selected.length">
      <h3>Selected images:</h3>
      <transition-group name="fade" tag="div" class="selected-list">
        <div v-for="url in store.selected" :key="url" class="selected-item">
          <img :src="url" class="selected-img" />
          <p class="selected-url">{{ url }}</p>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useImageStore } from '@/stores/images'

const store = useImageStore()
const viewport = ref(null)
const visibleCount = ref(4)

const updateVisibleCount = () => {
  const w = window.innerWidth
  let count = 4
  if (w < 600) count = 1
  else if (w < 700) count = 2
  else if (w < 1000) count = 3

  visibleCount.value = count
  if (viewport.value) viewport.value.style.setProperty('--visible-count', visibleCount.value)
}

const slideWidth = () => (viewport.value ? viewport.value.offsetWidth / visibleCount.value : 0)

const nextSlide = () => {
  if (!viewport.value) return
  store.next(store.list.length)
  viewport.value.scrollTo({
    left: store.currentIndex * slideWidth(),
    behavior: 'smooth',
  })
  setTimeout(checkClone, 300)
}

const prevSlide = () => {
  if (!viewport.value) return
  store.prev(store.list.length)
  viewport.value.scrollTo({
    left: store.currentIndex * slideWidth(),
    behavior: 'smooth',
  })
  setTimeout(checkClone, 300)
}

const checkClone = () => {
  if (!viewport.value) return
  const total = store.list.length
  const cloneCount = store.cloneCount
  const slide = slideWidth()

  if (store.currentIndex >= total + cloneCount) {
    store.currentIndex = cloneCount
    viewport.value.scrollLeft = store.currentIndex * slide
  }
  if (store.currentIndex < cloneCount) {
    store.currentIndex = total + cloneCount - 1
    viewport.value.scrollLeft = store.currentIndex * slide
  }
}

onMounted(() => {
  window.addEventListener('resize', updateVisibleCount)
  store.fetchImages().then(() => {
    updateVisibleCount()
    if (viewport.value) viewport.value.scrollLeft = store.currentIndex * slideWidth()
  })
})
onUnmounted(() => window.removeEventListener('resize', updateVisibleCount))
</script>

<style scoped>
.carousel-container {
  width: 100%;
  margin: 0 auto;
  font-family: sans-serif;
}

.carousel-wrapper {
  display: flex;
  align-items: center;
  position: relative;
  margin-bottom: 1rem;
}

.carousel-wrapper button {
  margin: 1vw;
}

.carousel-viewport {
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  flex: 1;
  --visible-count: 4;
  scrollbar-width: none;
  -ms-overflow-style: none;
}
.carousel-viewport::-webkit-scrollbar {
  display: none;
}

.carousel-track {
  display: flex;
  gap: 1vw;
}

.carousel-item {
  flex: 0 0 calc((100% - ((var(--visible-count) - 1) * 1vw)) / var(--visible-count));
  scroll-snap-align: start;
  cursor: pointer;
  transition:
    transform 0.3s,
    border 0.3s;
  position: relative;
}
.carousel-item img {
  width: 100%;
  display: block;
  border-radius: 5px;
}
.carousel-item.selected {
  border: none;
  box-shadow: 0 0 5px 5px #111111;
  transform: scale(1.02);
  transition:
    box-shadow 0.3s ease-in-out,
    transform 0.3s ease-in-out;
}
.overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  font-size: 3rem;
  color: #fff;
  background-color: rgba(255, 77, 79, 0.7);
  border-radius: 50%;
  width: 50px;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
  transition: opacity 0.3s ease;
}

.nav {
  background: #fff;
  border: 1px solid #ccc;
  padding: 0.5rem 1rem;
  cursor: pointer;
  z-index: 2;
  font-size: 1.2rem;
  user-select: none;
}

/* Список выбранных изображений */
.selected-images {
  margin-top: 1rem;
}
.selected-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1vw;
}
.selected-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 0.7rem;
}
.selected-img {
  width: 100px;
  border-radius: 5px;
  transition: transform 0.3s;
}
.selected-img:hover {
  transform: scale(1.05);
}
.selected-url {
  word-break: break-all;
  text-align: center;
  margin-top: 0.2rem;
}

/* Адаптивность */
@media (max-width: 1000px) {
  .carousel-item {
    flex: 0 0 calc((100% - (2 * 1vw)) / 3);
  }
}
@media (max-width: 700px) {
  .carousel-item {
    flex: 0 0 calc((100% - (1 * 1vw)) / 2);
  }
}
@media (max-width: 600px) {
  .carousel-item {
    flex: 0 0 100%;
    margin: 0;
  }
}
</style>
