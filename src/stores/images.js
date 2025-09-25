import { defineStore } from 'pinia'

export const useImageStore = defineStore('images', {
  state: () => ({
    list: [],
    infiniteList: [],
    selected: [],
    currentIndex: 0,
    cloneCount: 5,
  }),
  actions: {
    async fetchImages() {
      try {
        const res = await fetch('https://picsum.photos/v2/list?page=1&limit=20')
        const data = await res.json()
        this.list = data

        const startClones = this.list.slice(-this.cloneCount)
        const endClones = this.list.slice(0, this.cloneCount)

        this.infiniteList = [...startClones, ...this.list, ...endClones]

        // стартовый индекс на первый реальный слайд
        this.currentIndex = this.cloneCount
      } catch (e) {
        console.error('Error fetching images:', e)
      }
    },
    toggleSelect(url) {
      if (this.selected.includes(url)) {
        this.selected = this.selected.filter((u) => u !== url)
      } else {
        this.selected.push(url)
      }
    },
    next(totalSlides) {
      this.currentIndex++
      const maxIndex = this.cloneCount + totalSlides
      if (this.currentIndex >= maxIndex) {
        this.currentIndex = this.cloneCount
      }
    },
    prev(totalSlides) {
      this.currentIndex--
      if (this.currentIndex < this.cloneCount) {
        this.currentIndex = totalSlides + this.cloneCount - 1
      }
    },
  },
})
