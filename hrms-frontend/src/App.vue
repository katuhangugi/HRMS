<script setup>
import { RouterView } from 'vue-router'
import { useAuthStore } from '@/store/modules/auth.store'
import AppLayout from '@/layouts/AppLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import { computed, onMounted } from 'vue'
import { useNotification } from '@/composables/useNotification'

const authStore = useAuthStore()
const { showError } = useNotification()

// Check auth status on app initialization
onMounted(async () => {
  try {
    await authStore.initializeAuth()
  } catch (error) {
    showError('Failed to initialize application')
    console.error('Auth initialization error:', error)
  }
})

// Determine which layout to use based on auth status
const layout = computed(() => {
  return authStore.isAuthenticated ? AppLayout : AuthLayout
})
</script>

<template>
  <component :is="layout">
    <RouterView v-slot="{ Component }">
      <transition name="fade" mode="out-in">
        <component :is="Component" />
      </transition>
    </RouterView>
  </component>
</template>

<style scoped>
/* Base styles for the app container */
#app {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Transition effects */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

<style>
/* Global styles */
@import url('@/assets/scss/main.scss');

:root {
  --primary-color: #4361ee;
  --secondary-color: #3a0ca3;
  --success-color: #4cc9f0;
  --danger-color: #f72585;
  --warning-color: #f8961e;
  --light-color: #f8f9fa;
  --dark-color: #212529;
}

body {
  margin: 0;
  padding: 0;
  background-color: #f5f7fb;
}

/* Responsive base font size */
html {
  font-size: 14px;
}

@media (min-width: 768px) {
  html {
    font-size: 16px;
  }
}
</style>