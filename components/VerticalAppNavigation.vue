<template>
  <nav class="vertical-navigation" id="verticalNavigation" aria-label="Section navigation">
    <a
      v-for="nav in navigationLinks"
      :key="nav.name"
      :href="nav.href"
      class="vertical-navigation__item"
      :class="{ 'vertical-navigation__item--active': viewedSection === nav.href }"
      :aria-label="nav.name"
    >
      <img :src="viewedSection === nav.href ? nav.activeIcon : nav.icon" alt="" aria-hidden="true">
      <span class="vertical-navigation__label">{{ nav.name }}</span>
    </a>
  </nav>
</template>

<script setup>
import homeIcon from '~/assets/icons/home-icon.svg'
import homeActiveIcon from '~/assets/icons/home-active-icon.svg'
import servicesIcon from '~/assets/icons/services-icon.svg'
import servicesActiveIcon from '~/assets/icons/services-active-icon.svg'
import caseStudyIcon from '~/assets/icons/case-study-icon.svg'
import caseStudyActiveIcon from '~/assets/icons/case-study-active-icon.svg'
import projectIcon from '~/assets/icons/project-icon.svg'
import projectActiveIcon from '~/assets/icons/project-active-icon.svg'
import writeIcon from '~/assets/icons/write-icon.svg'
import writeActiveIcon from '~/assets/icons/write-active-icon.svg'
import contactIcon from '~/assets/icons/contact-icon.svg'
import activeContactIcon from '~/assets/icons/active-contact-icon.svg'

defineProps({ viewedSection: String })

const navigationLinks = [
  { href: '#about', name: 'Home', icon: homeIcon, activeIcon: homeActiveIcon },
  { href: '#services', name: 'Services', icon: servicesIcon, activeIcon: servicesActiveIcon },
  { href: '#caseStudies', name: 'Case Studies', icon: caseStudyIcon, activeIcon: caseStudyActiveIcon },
  { href: '#projects', name: 'Projects', icon: projectIcon, activeIcon: projectActiveIcon },
  { href: '#stories', name: 'Publications', icon: writeIcon, activeIcon: writeActiveIcon },
  { href: '#contact', name: 'Contact', icon: contactIcon, activeIcon: activeContactIcon }
]
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables';

.vertical-navigation {
  z-index: 1000;
  position: fixed;
  right: 0;
  top: 40px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 10px;
  background-color: $secondaryBackgroundColor;
  border-top-left-radius: 14px;
  border-bottom-left-radius: 14px;
  opacity: 0;
  transform: translateY(0px);
  transition: opacity 0.4s ease, transform 0.4s ease, padding 0.28s ease, box-shadow 0.28s ease;

  @media (max-width: 768px) {
    display: none;
  }

  &:hover {
    padding: 12px 14px 12px 12px;
    box-shadow: -8px 8px 24px rgba(0, 0, 0, 0.25);
  }

  &__item {
    display: flex;
    align-items: center;
    text-decoration: none;
    padding: 8px 10px;
    border-radius: 10px;
    color: $primaryColor;
    transition: background-color 0.2s ease;

    img {
      height: 20px;
      width: 20px;
      object-fit: contain;
      flex-shrink: 0;
    }

    &:hover {
      background-color: rgba(255, 255, 255, 0.04);
    }

    &--active .vertical-navigation__label {
      color: $orange;
    }
  }

  &__label {
    font-size: 13px;
    font-weight: 500;
    white-space: nowrap;
    max-width: 0;
    opacity: 0;
    overflow: hidden;
    transform: translateX(-6px);
    margin-left: 0;
    color: $primaryColor;
    transition:
      max-width 0.28s cubic-bezier(0.4, 0, 0.2, 1),
      opacity 0.2s ease,
      transform 0.28s cubic-bezier(0.4, 0, 0.2, 1),
      margin-left 0.28s cubic-bezier(0.4, 0, 0.2, 1),
      color 0.2s ease;
  }

  &:hover &__label {
    max-width: 160px;
    opacity: 1;
    transform: translateX(0);
    margin-left: 10px;
  }
}
</style>
