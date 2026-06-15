import { createRouter, createWebHistory } from 'vue-router'

import CommunicationCenter from '@/pages/CommunicationCenter.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      redirect: '/converations',
    },
    {
      path: '/converations',
      name: 'conversations',
      component: CommunicationCenter
    }
  ],
})

export default router
