import type { RouteRecordRaw } from 'vue-router'

export const authRoutes: RouteRecordRaw[] = [
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/authenticated/Dashboard.vue'),
    meta: { layout: 'auth', requiresAuth: true },
  },
  {
    path: '/todos',
    name: 'Todos',
    component: () => import('@/views/authenticated/todo/Index.vue'),
    meta: { layout: 'auth', requiresAuth: true },
  },
]
