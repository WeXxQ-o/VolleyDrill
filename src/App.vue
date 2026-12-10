<script setup>
import { RouterView, useRouter } from 'vue-router'
import AppNavbar from '@/components/AppNavbar.vue'
import { useTrainingStore } from '@/stores/trainingStore'

const router = useRouter()
const trainingStore = useTrainingStore()

function handleNewSession() {
  if (
    trainingStore.hasUnsavedDraft &&
    !window.confirm('Start a new session? Your current draft will be cleared.')
  ) {
    return
  }
  trainingStore.clearDraft()
  router.push({ name: 'planner' })
}
</script>

<template>
  <AppNavbar :draft-count="trainingStore.draftItemsCount" @new-session="handleNewSession" />
  <main class="container">
    <RouterView />
  </main>
</template>
