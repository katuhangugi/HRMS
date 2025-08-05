import { createRouter, createWebHistory } from 'vue-router'
import routes from './routes'
import guards from './guard'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Return to saved position if exists, otherwise top of page
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Apply navigation guards
guards.forEach(guard => {
  router.beforeEach(guard.before)
  router.afterEach(guard.after)
})

// Error handling
router.onError(error => {
  console.error('Router error:', error)
  // You could redirect to an error page here if needed
})

export default router