<script setup>
import { onErrorCaptured, ref, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import AppNavbar from '@/components/AppNavbar.vue'
import ErrorFallback from '@/components/ErrorFallback.vue'
import { useTrainingStore } from '@/stores/trainingStore'

const route = useRoute()
const router = useRouter()
const trainingStore = useTrainingStore()

const runtimeError = ref('')

onErrorCaptured((error) => {
  console.error('Captured component error:', error)
  runtimeError.value =
    error instanceof Error && error.message
      ? error.message
      : 'An unexpected error occurred while rendering this page.'
  return false
})

watch(
  () => route.fullPath,
  () => {
    runtimeError.value = ''
  },
)

function handleNewSession() {
  if (
    trainingStore.hasUnsavedDraft &&
    !window.confirm('Start a new session? Your current draft will be cleared.')
  ) {
    return
  }
  runtimeError.value = ''
  trainingStore.clearDraft()
  router.push({ name: 'planner' })
}

function handleRetry() {
  runtimeError.value = ''
}

function handleGoHome() {
  runtimeError.value = ''
  router.push({ name: 'home' })
}
</script>

<template>
  <AppNavbar :draft-count="trainingStore.draftItemsCount" @new-session="handleNewSession" />
  <main class="container">
    <ErrorFallback
      v-if="runtimeError"
      :message="runtimeError"
      @retry="handleRetry"
      @go-home="handleGoHome"
    />
    <RouterView v-else />
  </main>
</template>
