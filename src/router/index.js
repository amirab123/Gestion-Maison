import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../stores/userStore'


import Home from '../pages/Home.vue'
import Signup from '../pages/Signup.vue'
import Login from '../pages/Login.vue'
import AddHouse from '../pages/AddHouse.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/signup', name: 'Signup', component: Signup },
  { path: '/login', name: 'Login', component: Login },
  { 
    path: '/add-house', 
    name: 'AddHouse', 
    component: AddHouse, 
    meta: { requiresAuth: true } 
  },
  { path: '/:catchAll(.*)', redirect: '/' } 
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guard pour vérifier si l'utilisateur est connecté
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()
  if(to.meta.requiresAuth && !userStore.user){
    next('/login')
  } else {
    next()
  }
})

export default router
