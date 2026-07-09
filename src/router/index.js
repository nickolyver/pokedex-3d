import { createRouter, createWebHistory } from 'vue-router'
import PokedexView from '../views/PokedexView.vue'
import PokemonDetail from '../views/PokemonDetail.vue'

const routes = [
  {
    path: '/',
    name: 'pokedex',
    component: PokedexView
  },
  {
    path: '/pokemon/:id',
    name: 'pokemon-detail',
    component: PokemonDetail,
    props: true
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
