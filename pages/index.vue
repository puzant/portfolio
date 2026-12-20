<template>
  <div class="outer-container">
    <VerticalAppNavigation ref="verticalNavigationRef" :viewed-section="viewedSection" />
    <AppNavigation ref="navigationRef" />

    <TravelImages :images="placeholderOrImages" />

    <div class="main-container">
      <div class="main-sections">
        <AboutMe ref="aboutMeRef" />
        <ConsultingServices ref="servicesRef" />
        <CaseStudies ref="caseStudiesRef" :case-studies="caseStudies" />
        <RecentProjects ref="projectsRef" :projects="projects" />
        <MyPublications ref="publicationsRef" :publications="publications" />
        <ContactForm ref="contactFormRef" />
      </div>
      <AppFooter />
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, computed, nextTick } from 'vue'

const { data: caseStudiesData } = await useAsyncData('case-studies-list', () =>
  queryContent('/case-studies')
    .where({ _extension: 'md' })
    .only(['id', 'slug', 'title', 'description', 'cover', 'published', 'order'])
    .sort({ order: 1 })
    .find()
)

const navigationRef = ref(null)
const verticalNavigationRef = ref(null)
const projectsRef = ref(null)
const aboutMeRef = ref(null)
const servicesRef = ref(null)
const caseStudiesRef = ref(null)
const publicationsRef = ref(null)
const contactFormRef = ref(null)
const loading = ref(false)

const refs = [projectsRef, aboutMeRef, servicesRef, caseStudiesRef, publicationsRef, contactFormRef, navigationRef, verticalNavigationRef]
const viewedSection = ref('#about')

const projects = ref([])
const publications = ref([])
const travelImages = ref([])
const caseStudies = computed(() => caseStudiesData.value || [])

let observer = null
let navObserver = null

const config = useRuntimeConfig()

async function fetchData() {
  const base = (config.public.apiUrl || '').replace(/\/$/, '')
  if (!base) {
    console.warn('NUXT_PUBLIC_API_URL is not set')
    loading.value = false
    return
  }

  loading.value = true
  const [projectsRes, publicationsRes, travelImagesRes] = await Promise.allSettled([
    $fetch(`${base}/v1/projects`),
    $fetch(`${base}/v1/publications`),
    $fetch(`${base}/v1/travel-images`)
  ])

  if (projectsRes.status === 'fulfilled') projects.value = projectsRes.value?.data || []
  else console.error('Failed to fetch projects', projectsRes.reason)

  if (publicationsRes.status === 'fulfilled') publications.value = publicationsRes.value?.data || []
  else console.error('Failed to fetch publications', publicationsRes.reason)

  if (travelImagesRes.status === 'fulfilled') travelImages.value = travelImagesRes.value?.data || []
  else console.error('Failed to fetch travel images', travelImagesRes.reason)

  loading.value = false
}

function setupObserver() {
  if (observer) observer.disconnect()
  if (navObserver) navObserver.disconnect()

  navObserver = new IntersectionObserver(([entry]) => {
    if (!entry) return
    const verticalEl = verticalNavigationRef.value?.$el ?? verticalNavigationRef.value
    if (!verticalEl) return
    if (!entry.isIntersecting) {
      verticalEl.classList.remove('hidden')
      verticalEl.classList.add('fade-in')
    } else {
      verticalEl.classList.remove('fade-in', 'no-translate')
      verticalEl.classList.add('hidden')
    }
  }, { threshold: 0 })

  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue
      entry.target.classList.add('fade-in')
      viewedSection.value = '#' + entry.target.id
    }
  }, { rootMargin: '-20% 0px -55% 0px', threshold: 0 })

  const navEl = navigationRef.value?.$el ?? navigationRef.value
  if (navEl && navEl.nodeType === 1) navObserver.observe(navEl)

  refs.forEach(r => {
    const el = r.value?.$el ?? r.value
    if (!el || el.nodeType !== 1) return
    if (el.id === 'navbar' || el.id === 'verticalNavigation') return
    observer.observe(el)
  })

  syncSectionState()
}

const sectionIds = ['about', 'services', 'caseStudies', 'projects', 'stories', 'contact']

function getSections() {
  return sectionIds.map(id => document.getElementById(id)).filter(Boolean)
}

function syncSectionState() {
  const viewportHeight = window.innerHeight
  const line = viewportHeight * 0.4
  let activeId = null

  getSections().forEach(el => {
    const rect = el.getBoundingClientRect()

    if (rect.top < viewportHeight && rect.bottom > 0) {
      el.classList.add('fade-in')
    }

    if (rect.top <= line) activeId = el.id
  })

  viewedSection.value = '#' + (activeId || sectionIds[0])
}

function onScroll() {
  syncSectionState()
}

onMounted(async () => {
  await nextTick()
  setupObserver()
  window.addEventListener('scroll', onScroll, { passive: true })
  await fetchData()
  syncSectionState()
})

onUnmounted(() => {
  observer?.disconnect()
  navObserver?.disconnect()
  window.removeEventListener('scroll', onScroll)
})

const placeholderOrImages = computed(() => {
  if (loading.value) {
    return Array.from({ length: 8 }, () => ({
      isPlaceholder: true
    }))
  }

  return travelImages.value.map((image) => ({ ...image, isPlaceholder: false }))
})
</script>
