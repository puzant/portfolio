<template>
  <article class="case-study-page">
    <div class="case-study-page__inner">
      <NuxtLink class="case-study-page__back" to="/#caseStudies">← Back to case studies</NuxtLink>
      <p class="case-study-page__eyebrow">CASE STUDY</p>
      <h1>{{ caseStudy.title }}</h1>
      <p class="case-study-page__date">{{ formattedDate(caseStudy.published) }}</p>
      <img class="case-study-page__cover" :src="caseStudy.cover" :alt="caseStudy.title">
      <div class="case-study-page__content">
        <ContentRenderer :value="caseStudy" />
      </div>
    </div>
  </article>
</template>

<script setup lang="ts">
const route = useRoute()
const slug = String(route.params.slug || '')
const contentPath = `/case-studies/${slug}`

const { data } = await useAsyncData(`case-study-${slug}`, () =>
  queryContent(contentPath).findOne()
)

const caseStudy = data.value
if (!caseStudy) {
  throw createError({ statusCode: 404, statusMessage: 'Case study not found' })
}

const pageUrl = `https://puzant.netlify.app/case-studies/${caseStudy.slug}`

useSeoMeta({
  title: `${caseStudy.title} | Case Study`,
  description: caseStudy.description,
  ogTitle: `${caseStudy.title} | Case Study`,
  ogDescription: caseStudy.description,
  ogImage: `https://puzant.netlify.app${caseStudy.cover}`,
  ogUrl: pageUrl,
  twitterCard: 'summary_large_image'
})

useHead({
  link: [{ rel: 'canonical', href: pageUrl }]
})

function formattedDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  })
}
</script>

<style scoped lang="scss">
@import '@/assets/styles/variables';

.case-study-page {
  color: $white;
  padding: 32px 18px 60px;

  @media (min-width: 768px) {
    padding: 60px 24px 80px;
  }

  &__inner {
    max-width: 900px;
    margin: 0 auto;
  }

  &__back {
    color: $primaryColor;
    text-decoration: none;
    display: inline-block;
    margin-bottom: 20px;
    transition: color .2s ease;

    &:hover {
      color: $orange;
    }
  }

  &__eyebrow {
    color: $secondaryColor;
    letter-spacing: 1.4px;
    font-size: 13px;
    margin-bottom: 8px;
  }

  h1 {
    font-size: clamp(32px, 5vw, 54px);
    line-height: 1.1;
    margin-bottom: 12px;
  }

  &__date {
    color: $primaryColor;
    margin-bottom: 22px;
  }

  &__cover {
    width: 100%;
    border-radius: 12px;
    object-fit: cover;
    margin-bottom: 24px;
    border: 1px solid #2a2726;
  }

  &__content {
    background-color: $secondaryBackgroundColor;
    border: 1px solid #2a2726;
    border-radius: 12px;
    padding: 18px;
  }
}

.case-study-page :deep(h1),
.case-study-page :deep(h2),
.case-study-page :deep(h3),
.case-study-page :deep(h4) {
  color: $white;
  line-height: 1.3;
  margin: 20px 0 10px;
}

.case-study-page :deep(h1) {
  font-size: clamp(28px, 4vw, 40px);
}

.case-study-page :deep(h2) {
  font-size: clamp(22px, 3vw, 30px);
}

.case-study-page :deep(p) {
  color: $primaryColor;
  line-height: 1.75;
}

.case-study-page :deep(p + p) {
  margin-top: 12px;
}

.case-study-page :deep(ul) {
  margin: 10px 0 0 18px;
  color: $primaryColor;
  line-height: 1.7;
}

.case-study-page :deep(li + li) {
  margin-top: 8px;
}

.case-study-page :deep(hr) {
  border: none;
  border-top: 1px solid #2a2726;
  margin: 20px 0;
}

.case-study-page :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin-top: 14px;
}

.case-study-page :deep(th),
.case-study-page :deep(td) {
  border: 1px solid #2a2726;
  padding: 10px;
  text-align: left;
  vertical-align: top;
  color: $primaryColor;
}

.case-study-page :deep(th) {
  color: $white;
  background: #1a1817;
}

.case-study-page :deep(a) {
  color: $white;
  text-underline-offset: 3px;
}
</style>
