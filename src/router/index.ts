import { createRouter, createWebHistory } from 'vue-router'

import PokedexLayout from '../components/PokedexLayout.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: PokedexLayout,
  },
  {
    path: '/pokemon/:id',
    name: 'PokemonDetails',
    component: PokedexLayout,
    props: true,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
