<script setup>
import { RouterView } from 'vue-router'
import AppNavbar from '@/components/AppNavbar.vue'
import { useTrainingStore } from '@/stores/trainingStore'

const trainingStore = useTrainingStore()
</script>

<template>
  <AppNavbar :draft-count="trainingStore.draftItemsCount" />
  <main class="container">
    <RouterView />
  </main>
</template>
