<template>
    <AppHeader />
    <router-view />
    <AppFooter />
</template>

<script>
import AppHeader from '@/components/AppHeader.vue'
import AppFooter from '@/components/AppFooter.vue'

export default {
  name: 'App',
  components: {
    AppHeader,
    AppFooter
  }
}
</script>

<style>
/* App-specific styles can go here */
/* The existing CSS files are already linked in index.html */
</style>
