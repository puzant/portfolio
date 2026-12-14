export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('lazy-load', {
    mounted(el: HTMLImageElement, binding: { value: { url?: string } }) {
      el.style.opacity = '0'
      el.style.transition = 'opacity 0.5s'

      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          if (binding.value?.url) {
            el.src = binding.value.url
          }
          el.style.opacity = '1'
          observer.unobserve(el)
        }
      })

      observer.observe(el)
    },
    getSSRProps() {
      return {}
    }
  })
})
