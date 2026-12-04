import { createRouter, createWebHistory } from 'vue-router'
import HomePage from './views/HomePage.vue'
import AdminPage from './views/admin/AdminPage.vue'
import CartPage from './views/CartPage.vue'
import CheckoutPage from './views/CheckoutPage.vue'
import ProductPage from './views/ProductPage.vue'
import Page404 from './views/Page404.vue'
import AboutUs from './views/AboutUs.vue'
import Delivery from './views/Delivery.vue'
import Contacts from './views/Contacts.vue'
import PublicOffer from './views/PublicOffer.vue'
import PrivacyPolicy from './views/PrivacyPolicy.vue'
import Returns from './views/Returns.vue'
import RegistrationPage from './views/RegistrationPage.vue'
import LoginPage from './views/LoginPage.vue'
import CategoryView from './views/CategoryView.vue'
import UserAccount from './views/UserAccount.vue'
import { setPageMeta } from './utils/seo'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomePage,
    meta: { title: 'Каталог іграшок' }
  },
  {
    path: '/admin',
    name: 'admin',
    component: AdminPage,
    meta: { requiresAuth: true, requiresAdmin: true, title: 'Адмін-панель' }
  },
  {
    path: '/cart',
    name: 'cart',
    component: CartPage,
    meta: { title: 'Кошик' }
  },
  {
    path: '/checkout',
    name: 'checkout',
    component: CheckoutPage,
    meta: { title: 'Оформлення замовлення' }
  },
  {
    path: '/product/:id',
    alias: ['/products/:id'],
    name: 'ProductPage',
    component: ProductPage,
    meta: { title: 'Товар' }
  },
  {
    path: '/about_us',
    name: 'about_us',
    component: AboutUs,
    meta: { title: 'Про нас', description: 'Дізнайтесь більше про наш інтернет-магазин іграшок та наші гарантії якості.' }
  },
  {
    path: '/delivery',
    name: 'delivery_info',
    component: Delivery,
    meta: { title: 'Доставка та оплата', description: 'Умови доставки Новою Поштою, Укрпоштою, самовивозу та способи оплати.' }
  },
  {
    path: '/contact',
    name: 'contacts',
    component: Contacts,
    meta: { title: 'Контакти', description: 'Телефон, Telegram, Instagram та графік роботи нашого магазину.' }
  },
  {
    path: '/offer',
    name: 'public_offer',
    component: PublicOffer,
    meta: { title: 'Договір публічної оферти' }
  },
  {
    path: '/privacy',
    name: 'privacy_policy',
    component: PrivacyPolicy,
    meta: { title: 'Політика конфіденційності' }
  },
  {
    path: '/returns',
    name: 'returns',
    component: Returns,
    meta: { title: 'Обмін та повернення', description: 'Умови обміну та повернення товарів протягом 14 днів.' }
  },
  {
    path: '/register',
    name: 'registration',
    component: RegistrationPage,
    meta: { title: 'Реєстрація' }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginPage,
    meta: { title: 'Вхід' }
  },
  {
    path: '/profile',
    name: 'profile',
    component: UserAccount,
    meta: { requiresAuth: true, title: 'Особистий кабінет' }
  },
  {
    path: '/category/:id',
    name: 'category',
    component: CategoryView,
    alias: ['/products/category/:id'],
    meta: { title: 'Категорія' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'Page404',
    component: Page404,
    meta: { title: 'Сторінку не знайдено' }
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.beforeEach((to, _from, next) => {
  const hasToken = !!localStorage.getItem('token')
  const userRole = localStorage.getItem('userRole')

  if (to.meta.requiresAuth && !hasToken) {
    next('/login')
  } else if (to.meta.requiresAdmin && userRole !== 'admin') {
    next('/')
  } else {
    next()
  }
})

router.afterEach((to) => {
  setPageMeta({
    title: typeof to.meta.title === 'string' ? to.meta.title : undefined,
    description: typeof to.meta.description === 'string' ? to.meta.description : undefined,
  })
})

export default router
