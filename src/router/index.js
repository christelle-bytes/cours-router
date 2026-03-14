import { createRouter, createWebHistory } from 'vue-router'
import Accueil from '@/views/Accueil.vue'
import APropos from '@/views/APropos.vue'
import Services from '@/views/Services.vue'
import Blog from '@/views/Blog.vue'
import Contact from '@/views/Contact.vue'
import PageDetail from '@/views/PageDetail.vue'
import Connexion from '@/views/Connexion.vue'
import Inscription from '@/views/Inscription.vue'
import InfoBenin from '@/views/BlogViews/InfoBenin.vue'
import InfoNationale from '@/views/BlogViews/InfoNationale.vue'
import Info from '@/views/BlogViews/Info.vue'


const routes = [
  {
    path: '/Home',
    component: Accueil
  },
  {
    path: '/a-Propos',
    component: APropos
  },
  {
    path: '/services',
    component: Services
  },
  {
    path: '/blog',
    name: 'blogName',
    component: Blog,
    children: [
      {
        path: 'infobenin',
        name: 'benin',
        component: InfoBenin
      },
      {
        path: 'infonationale',
        name: 'nationale',
        component: InfoNationale
      },
      {
        path: '',
        name: 'inf',
        component: Info

      }
    ]
  },
  {
    path: '/contact',
    component: Contact
  },
  {
    path: '/post/:postId',
    name: 'myBlog',
    component: PageDetail
  },
  {
    path: '/',
    name: 'conection',
    component: Connexion
  },
  {
    path: '/inscript',
    name: 'inscri',
    component: Inscription
  }
]
const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
