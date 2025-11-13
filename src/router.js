import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import LubricantesView from './views/LubricantesView.vue'
import MotorView from './views/MotorView.vue'
import DireccionSuspensionView from './views/DireccionSuspensionView.vue'
import CarroceriaView from './views/CarroceriaView.vue'
import LoginView from './views/LoginView.vue'
import CheckoutView from './views/CheckoutView.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomeView
  },
  {
    path: '/lubricantes',
    name: 'Lubricantes',
    component: LubricantesView
  },
  {
    path: '/motor',
    name: 'Motor',
    component: MotorView
  },
  {
    path: '/direccion-suspension',
    name: 'DireccionSuspension',
    component: DireccionSuspensionView
  },
  {
    path: '/carroceria',
    name: 'Carroceria',
    component: CarroceriaView
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginView
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: CheckoutView
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
