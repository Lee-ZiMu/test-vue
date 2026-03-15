import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('./views/Dashboard.vue')
  },
  {
    path: '/product',
    name: 'Product',
    component: () => import('./views/Product.vue')
  },
  {
    path: '/supplier',
    name: 'Supplier',
    component: () => import('./views/Supplier.vue')
  },
  {
    path: '/customer',
    name: 'Customer',
    component: () => import('./views/Customer.vue')
  },
  {
    path: '/purchase',
    name: 'Purchase',
    component: () => import('./views/Purchase.vue')
  },
  {
    path: '/sales',
    name: 'Sales',
    component: () => import('./views/Sales.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
