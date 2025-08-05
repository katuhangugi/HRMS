import { useAuthStore } from '@/store/modules/auth.store'
import { useNotification } from '@/composables/useNotification'

const guards = [
  {
    before: async (to, from, next) => {
      const authStore = useAuthStore()
      const { showError } = useNotification()
      
      // Check if route requires authentication
      if (to.meta.requiresAuth && !authStore.isAuthenticated) {
        // Redirect to login if not authenticated
        next({ name: 'Login', query: { redirect: to.fullPath } })
        return
      }

      // If already authenticated and trying to access auth pages
      if (to.meta.requiresAuth === false && authStore.isAuthenticated) {
        next({ name: 'Dashboard' })
        return
      }

      // Check user roles if route has specific role requirements
      if (to.meta.roles) {
        const hasPermission = to.meta.roles.some(role => 
          authStore.user?.roles?.includes(role)
        )
        
        if (!hasPermission) {
          showError('You do not have permission to access this page')
          next(from.fullPath || '/dashboard')
          return
        }
      }

      // Set document title from route meta
      if (to.meta.title) {
        document.title = `${to.meta.title} | HRMS`
      }

      next()
    },
    after: (to) => {
      // Analytics tracking could be added here
      console.log(`Navigated to: ${to.fullPath}`)
    }
  }
]

export default guards