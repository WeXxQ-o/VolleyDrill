import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const APP_TITLE = 'VolleyDrill'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Practice Overview' },
    },
    {
      path: '/drills',
      name: 'drills',
      component: () => import('@/views/DrillsView.vue'),
      meta: { title: 'Drill Library' },
    },
    {
      path: '/drills/:id',
      name: 'drill-detail',
      component: () => import('@/views/DrillDetailView.vue'),
      props: true,
      meta: { title: 'Drill Details' },
    },
    {
      path: '/planner',
      name: 'planner',
      component: () => import('@/views/PlannerView.vue'),
      meta: { title: 'Training Planner' },
    },
    {
      path: '/sessions',
      name: 'sessions',
      component: () => import('@/views/SessionsView.vue'),
      meta: { title: 'Saved Sessions' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: '404 Not Found' },
    },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} – ${APP_TITLE}` : APP_TITLE
})

export default router
