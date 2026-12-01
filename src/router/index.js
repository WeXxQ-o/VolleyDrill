import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/drills', name: 'drills', component: () => import('@/views/DrillsView.vue') },
    {
      path: '/drills/:id',
      name: 'drill-detail',
      component: () => import('@/views/DrillDetailView.vue'),
      props: true,
    },
    { path: '/planner', name: 'planner', component: () => import('@/views/PlannerView.vue') },
    { path: '/sessions', name: 'sessions', component: () => import('@/views/SessionsView.vue') },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
})

export default router
