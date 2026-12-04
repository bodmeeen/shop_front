<template>
  <section class="text-gray-600 body-font bg-gray-50 min-h-screen">
    <div class="container px-4 sm:px-5 py-10 sm:py-14 mx-auto">
      
      <h2 class="text-2xl font-bold text-slate-900 mb-4 px-2">Категорії</h2>
      <div class="flex overflow-x-auto gap-4 mb-10 pb-4 px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <router-link 
          v-for="category in categories" 
          :key="category.id"
          :to="`/category/${category.id}`"
          class="flex-shrink-0 w-36 md:w-48 border border-slate-200 rounded-2xl bg-white overflow-hidden hover:shadow-soft transition-all duration-300 group block"
        >
          <div class="h-24 md:h-32 overflow-hidden bg-slate-100">
            <img 
              :src="resolveImageUrl(category.image_url)" 
              :alt="category.title" 
              loading="lazy"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div class="p-3 text-center bg-gradient-to-b from-white to-slate-50">
            <h3 class="text-sm md:text-base font-medium text-slate-800 group-hover:text-blue-600 transition-colors">
              {{ category.title }}
            </h3>
          </div>
        </router-link>
      </div>

      <!-- Заголовок + пошук і фільтри -->
      <div class="px-2 mb-6 flex flex-col gap-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h1 class="text-2xl sm:text-3xl font-bold text-slate-900">Каталог товарів</h1>
          <span class="text-sm text-slate-500">
            Знайдено: <strong class="text-slate-800">{{ filteredProducts.length }}</strong>
          </span>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-sm flex flex-col md:flex-row gap-3 md:items-center">
          <div class="relative flex-1">
            <svg class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 103.5 10.5a7.5 7.5 0 0013.15 6.15z" />
            </svg>
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Пошук іграшок за назвою або описом..."
              class="w-full pl-10 pr-8 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400"
            />
            <button
              v-if="searchQuery"
              type="button"
              @click="searchQuery = ''"
              class="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold px-1"
              aria-label="Очистити пошук"
            >
              ✕
            </button>
          </div>

          <div class="flex flex-wrap items-center gap-3">
            <select
              v-model="sortBy"
              class="border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              <option value="default">За замовчуванням</option>
              <option value="price_asc">Спочатку дешевші</option>
              <option value="price_desc">Спочатку дорожчі</option>
              <option value="discount">Спочатку зі знижкою</option>
              <option value="in_stock">Спочатку в наявності</option>
            </select>

            <label class="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer select-none px-1">
              <input v-model="onlyInStock" type="checkbox" class="rounded accent-blue-600 w-4 h-4" />
              <span>Лише в наявності</span>
            </label>
          </div>
        </div>
      </div>

      <div v-if="isLoading" class="text-center py-16 text-slate-500">
        Завантаження товарів...
      </div>

      <div v-else-if="filteredProducts.length === 0" class="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center mx-2">
        <p class="text-lg font-semibold text-slate-700 mb-2">За вашим запитом товарів не знайдено</p>
        <p class="text-sm text-slate-500 mb-5">Спробуйте змінити пошуковий запит або скинути фільтри.</p>
        <button
          @click="resetFilters"
          class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 text-sm transition-colors"
        >
          Скинути фільтри
        </button>
      </div>

      <div v-else class="flex flex-wrap -mx-2 sm:-mx-3">
        <div 
          v-for="product in filteredProducts" 
          :key="product.id" 
          class="px-2 sm:px-3 py-3 w-1/2 md:w-1/3 lg:w-1/4"
        >
          <ProductCard 
            :product="product" 
            :categoryName="getCategoryName(product.category_id)"
            @add-to-cart="handleAddToCart"
          />
        </div>
      </div>
      
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import api from '@/axios'
import { resolveImageUrl } from '@/utils/media'
import { useCart } from '../composables/userCart'
import { useToast } from '@/composables/useToast'
import ProductCard from '@/components/ProductCard.vue'
import type { Product } from '@/components/ProductCard.vue'

const route = useRoute()
const router = useRouter()
const { addToCart } = useCart()
const { addToast } = useToast()

interface Category {
  id: number;
  title: string;
  image_url: string | null;
}

const products = ref<Product[]>([])
const categories = ref<Category[]>([])
const isLoading = ref(true)

const searchQuery = ref(typeof route.query.q === 'string' ? route.query.q : '')
const sortBy = ref<'default' | 'price_asc' | 'price_desc' | 'discount' | 'in_stock'>('default')
const onlyInStock = ref(false)

watch(searchQuery, (newVal) => {
  const trimmed = newVal.trim()
  const currentQ = typeof route.query.q === 'string' ? route.query.q : ''
  if (trimmed !== currentQ) {
    router.replace({ query: trimmed ? { ...route.query, q: trimmed } : { ...route.query, q: undefined } })
  }
})

const getCategoryName = (categoryId: number) => {
  const category = categories.value.find(c => c.id === categoryId)
  return category ? category.title : 'Товари'
}

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()

  let list = products.value.filter((product) => {
    if (onlyInStock.value && product.quantity <= 0) return false
    if (!query) return true
    const inTitle = product.title.toLowerCase().includes(query)
    const inBody = (product.body || '').toLowerCase().includes(query)
    const inCategory = getCategoryName(product.category_id).toLowerCase().includes(query)
    return inTitle || inBody || inCategory
  })

  if (sortBy.value === 'price_asc') {
    list = [...list].sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price_desc') {
    list = [...list].sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'discount') {
    const discountOf = (p: Product) =>
      p.old_price && p.old_price > p.price ? (p.old_price - p.price) / p.old_price : 0
    list = [...list].sort((a, b) => discountOf(b) - discountOf(a))
  } else if (sortBy.value === 'in_stock') {
    list = [...list].sort((a, b) => Number(b.quantity > 0) - Number(a.quantity > 0))
  }

  return list
})

const resetFilters = () => {
  searchQuery.value = ''
  sortBy.value = 'default'
  onlyInStock.value = false
}

const handleAddToCart = (product: Product) => {
  const result = addToCart(product)
  if (result.added) {
    addToast(`"${product.title}" додано до кошика!`, 'success')
  } else if (result.reason === 'max_stock') {
    addToast(`У наявності лише ${result.stock} шт. товару "${product.title}"`, 'info')
  } else {
    addToast(`Товар "${product.title}" наразі відсутній`, 'error')
  }
}

onMounted(async () => {
  try {
    const [resProducts, resCategories] = await Promise.all([
      api.get<Product[]>('/products'),
      api.get<Category[]>('/categories'),
    ])
    products.value = resProducts.data
    categories.value = resCategories.data
  } catch (err) {
    console.error("Помилка завантаження вітрини:", err)
  } finally {
    isLoading.value = false
  }
})
</script>
