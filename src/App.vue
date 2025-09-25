<template>
  <h1>Vue 3 and Pinia Store Image Carousel</h1>
  <transition name="fade">
    <ImageCarousel v-if="store.list.length" />
    <p v-else>Loading images...</p>
  </transition>
</template>

<script setup>
import { onMounted } from 'vue'
import { useImageStore } from '@/stores/images'
import ImageCarousel from '@/components/ImageCarousel.vue'

const store = useImageStore()

onMounted(() => {
  store.fetchImages()
})
</script>

<style>
#app {
  margin: 0 auto;
  padding: 1rem;
  text-align: center;
}

#app h1 {
  margin: 1vw;
  padding: 1vw;
}

.fade-enter-active,
.fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
.fade-enter-to,
.fade-leave-from {
  opacity: 1;
}
</style>
