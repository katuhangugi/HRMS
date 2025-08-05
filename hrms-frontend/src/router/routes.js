import { h } from 'vue'
import { useAuthStore } from '@/store/modules/auth.store'

// Layouts
const AppLayout = () => import('@/layouts/AppLayout.vue')
const AuthLayout = () => import('@/layouts/AuthLayout.vue')

// Dynamically import views for code splitting
const lazyLoad = (view) => {
  return () => import(`@/views/${view}.vue`)
}

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/auth',
    component: AuthLayout,
    meta: { requiresAuth: false },
    children: [
      {
        path: 'login',
        name: 'Login',
        component: lazyLoad('auth/Login'),
        meta: { title: 'Login' }
      },
      {
        path: 'forgot-password',
        name: 'ForgotPassword',
        component: lazyLoad('auth/ForgotPassword'),
        meta: { title: 'Forgot Password' }
      },
      {
        path: 'reset-password/:token',
        name: 'ResetPassword',
        component: lazyLoad('auth/ResetPassword'),
        meta: { title: 'Reset Password' }
      }
    ]
  },
  {
    path: '/',
    component: AppLayout,
    meta: { requiresAuth: true },
    children: [
      // Dashboard
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: lazyLoad('dashboard/AdminDashboard'),
        meta: { 
          title: 'Dashboard',
          roles: ['admin', 'hr', 'manager']
        }
      },

      // Employee Management
      {
        path: 'employees',
        name: 'EmployeeList',
        component: lazyLoad('employees/EmployeeList'),
        meta: { 
          title: 'Employees',
          roles: ['admin', 'hr'] 
        }
      },
      {
        path: 'employees/:id',
        name: 'EmployeeDetail',
        component: lazyLoad('employees/EmployeeDetail'),
        meta: { 
          title: 'Employee Details',
          roles: ['admin', 'hr', 'manager'] 
        },
        props: true
      },

      // Recruitment
      {
        path: 'recruitment/jobs',
        name: 'JobPostings',
        component: lazyLoad('recruitment/JobPostings'),
        meta: { 
          title: 'Job Postings',
          roles: ['admin', 'hr'] 
        }
      },
      {
        path: 'recruitment/candidates',
        name: 'Candidates',
        component: lazyLoad('recruitment/Candidates'),
        meta: { 
          title: 'Candidates',
          roles: ['admin', 'hr'] 
        }
      },

      // Performance
      {
        path: 'performance/goals',
        name: 'PerformanceGoals',
        component: lazyLoad('performance/Goals'),
        meta: { 
          title: 'Performance Goals',
          roles: ['admin', 'hr', 'manager', 'employee'] 
        }
      },
      {
        path: 'performance/reviews',
        name: 'PerformanceReviews',
        component: lazyLoad('performance/Reviews'),
        meta: { 
          title: 'Performance Reviews',
          roles: ['admin', 'hr', 'manager'] 
        }
      },

      // Payroll
      {
        path: 'payroll/payslips',
        name: 'Payslips',
        component: lazyLoad('payroll/Payslips'),
        meta: { 
          title: 'Payslips',
          roles: ['admin', 'hr', 'employee'] 
        }
      },

      // Settings
      {
        path: 'settings/profile',
        name: 'ProfileSettings',
        component: lazyLoad('settings/ProfileSettings'),
        meta: { 
          title: 'Profile Settings',
          roles: ['admin', 'hr', 'manager', 'employee'] 
        }
      },

      // 404 Catch-all
      {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: lazyLoad('errors/NotFound'),
        meta: { title: 'Page Not Found' }
      }
    ]
  }
]

export default routes