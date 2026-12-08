<template>
  <div class="outer-container">
    <VerticalAppNavigation ref="verticalNavigationRef" :viewed-section="viewedSection" />
    <AppNavigation ref="navigationRef" />

    <TravelImages :images="placeholderOrImages" />

    <div class="main-container">
      <!-- <div class="sidebar-items-container"> -->
        <!-- <SideBar ref="sidebarRef" /> -->
      
        <div class="main-sections">
          <AboutMe ref="aboutMeRef" />
          <ConsultingServices ref="servicesRef" />
          <CaseStudies ref="caseStudiesRef" :caseStudies="caseStudies" />
          <RecentProjects ref="projectsRef" :projects="projects" />
          <MyPublications ref="publicationsRef" :publications="publications" />
          <!-- <TechSkills ref="skillsRef" /> -->
          <ContactForm ref="contactFormRef" />
        </div>
      <!-- </div> -->
      <AppFooter />
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue'
import AppNavigation from '@/components/AppNavigation.vue'
import VerticalAppNavigation from '@/components/VerticalAppNavigation.vue'
// import SideBar from '@/components/Sidebar.vue'
import ContactForm from '@/components/ContactForm.vue'
import AboutMe from '@/components/AboutMe.vue'
import RecentProjects from '@/components/RecentProjects.vue'
import AppFooter from '@/components/AppFooter.vue'
// import TechSkills from '@/components/TechSkills.vue'
import MyPublications from '@/components/MyPublications.vue'
import TravelImages from '@/components/TravelImages.vue'
import CaseStudies from '@/components/CaseStudies.vue'
import ConsultingServices from '@/components/ConsultingServices.vue'
import { applyContentBlocks } from '@/cms/contentAdapter'

const navigationRef = ref(null)
const verticalNavigationRef = ref(null)
const sidebarRef = ref(null)
const projectsRef = ref(null)
const aboutMeRef = ref(null)
const servicesRef = ref(null)
const skillsRef = ref(null)
const caseStudiesRef = ref(null)
const publicationsRef = ref(null)
const contactFormRef = ref(null)
const loading = ref(false)

const refs = [sidebarRef, projectsRef, aboutMeRef, servicesRef, skillsRef, caseStudiesRef, publicationsRef, contactFormRef, navigationRef, verticalNavigationRef]
// used to check which scetion is the user currently is on
let viewedSection = ref(null)

let projects = ref([])
let publications = ref([])
let travelImages = ref([])
let caseStudies = ref([])

let observer = null

async function fetchData() {
  try {
    loading.value = true
    const [projectsRes, publicationsRes, travelImagesRes, caseStudiesRes] = await Promise.all([
      fetch(`${process.env.VUE_APP_API_URL}/v1/projects`).then(res => res.json()),
      fetch(`${process.env.VUE_APP_API_URL}/v1/publications`).then(res => res.json()),
      fetch(`${process.env.VUE_APP_API_URL}/v1/travel-images`).then(res => res.json()),
      fetch(`${process.env.VUE_APP_API_URL}/v1/case-studies`).then(res => res.json())
    ])

    travelImages.value = travelImagesRes.data
    projects.value = projectsRes.data
    publications.value = publicationsRes.data
    caseStudies.value = caseStudiesRes.data
  } catch (err) {
    console.log(err)
  } finally {
    loading.value = false
  }
}

let navObserver = null

function setupObserver() {
  if (observer) observer.disconnect()
  if (navObserver) navObserver.disconnect()

  navObserver = new IntersectionObserver(([entry]) => {
    if (!entry) return
    if (!entry.isIntersecting) {
      verticalNavigationRef.value?.$el.classList.remove('hidden')
      verticalNavigationRef.value?.$el.classList.add('fade-in')
    } else {
      verticalNavigationRef.value?.$el.classList.remove('fade-in', 'no-translate')
      verticalNavigationRef.value?.$el.classList.add('hidden')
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

  refs.forEach(ref => {
    const el = ref.value?.$el ?? ref.value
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

    // Reveal anything currently on screen so it's visible on first paint
    if (rect.top < viewportHeight && rect.bottom > 0) {
      el.classList.add('fade-in')
    }

    // Last section whose top has crossed the reference line is the active one
    if (rect.top <= line) activeId = el.id
  })

  viewedSection.value = '#' + (activeId || sectionIds[0])
}

onMounted(async () => {
  setupObserver()
  await Promise.all([
    fetchData(),
    applyContentBlocks({ url: `${process.env.VUE_APP_API_URL}/v1/content` })
  ])
  syncSectionState()
})

onUnmounted(() => {
  observer?.disconnect()
  navObserver?.disconnect()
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
