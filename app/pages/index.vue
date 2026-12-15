<script setup>
import LandingPageHeader from '~/components/landingPage/LandingPageHeader.vue';
import LandingPageHero from '~/components/landingPage/LandingPageHero.vue';
import LandingPageAbout from '~/components/landingPage/LandingPageAbout.vue';
import LandingPageFun0 from '~/components/landingPage/LandingPageFun0.vue';
import LandingPageFun1 from '~/components/landingPage/LandingPageFun1.vue';
import LandingPageFun2 from '~/components/landingPage/LandingPageFun2.vue';
import LandingPageFun3 from '~/components/landingPage/LandingPageFun3.vue';
import LandingPageLast from '~/components/landingPage/LandingPageLast.vue';
import LandingPageFooter from '~/components/landingPage/LandingPageFooter.vue';
</script>

<template>
  <LandingPageHeader />
  <LandingPageHero />

  <article class="about-container">
     <LandingPageAbout />
  </article>
 

  <article class="functions-article">
     <LandingPageFun0 />
     <LandingPageFun1 />
     <LandingPageFun2 />
     <LandingPageFun3 />
  </article>

  <LandingPageLast />
  
  <LandingPageFooter />
 
</template>