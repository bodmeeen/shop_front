<template>
  <section class="text-gray-600 body-font bg-gray-50 min-h-screen">
    <div class="container px-4 sm:px-5 py-8 sm:py-14 mx-auto">
      <!-- Хлібні крихти -->
      <nav class="flex items-center gap-2 text-sm text-slate-500 mb-5 px-2">
        <router-link to="/" class="hover:text-blue-600 transition-colors">Головна</router-link>
        <span>/</span>
        <span class="text-slate-800 font-medium">{{ currentCategoryTitle }}</span>
      </nav>

      <div class="px-2 mb-6 flex flex-col gap-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h1 class="text-2xl sm:text-3xl font-bold text-slate-900">{{ currentCategoryTitle }}</h1>
          <span class="text-sm text-slate-500">
            Товарів: <strong class="text-slate-800">{{ filteredProducts.length }}</strong>
          </span>
        </div>

        <div class="bg-white border border-slate-200 rounded-2xl p-3 sm:p-4 shadow-sm flex flex-col md:flex-row gap-3 md:items-center">
          <input
            v-model="searchQuery"
            type="search"
            placeholder="Пошук у цій категорії..."
            class="flex-1 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200"
          />

          <div class="flex flex-wrap items-center gap-3">
            <select
              v-model="sortBy"
              class="border border-slate-200 rounded-xl px-3 py-2.5 text-sm bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200"
            >
              <option value="default">За замовчуванням</option>
              <option value="price_asc">Спочатку дешевші</option>
              <option value="price_desc">Спочатку дорожчі</option>
              <option value="discount">Спочатку зі знижкою</option>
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

      <div v-else-if="filteredProducts.length === 0" class="bg-white border border-dashed border-slate-300 rounded-2xl text-center py-14 px-6 mx-2">
        <h3 class="text-lg font-semibold text-slate-700 mb-2">
          {{ products.length === 0 ? 'У цій категорії поки немає товарів' : 'За вашим фільтром нічого не знайдено' }}
        </h3>
        <router-link v-if="products.length === 0" to="/" class="inline-block mt-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 text-sm">
          Повернутися на головну
        </router-link>
        <button v-else @click="resetFilters" class="mt-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2.5 text-sm">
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
import { useRoute } from 'vue-router'
import api from '@/axios'
import { setPageMeta } from '@/utils/seo'
import { useCart } from '../composables/userCart'
import { useToast } from '@/composables/useToast'
import ProductCard from '@/components/ProductCard.vue'
import type { Product } from '@/components/ProductCard.vue'

const route = useRoute()
const { addToCart } = useCart()
const { addToast } = useToast()

interface Category {
  id: number;
  title: string;
  image_url: string | null;
}

const categories = ref<Category[]>([])
const products = ref<Product[]>([])
const isLoading = ref(true)

const searchQuery = ref('')
const sortBy = ref<'default' | 'price_asc' | 'price_desc' | 'discount'>('default')
const onlyInStock = ref(false)

const currentCategory = computed(() => {
  const id = Number(route.params.id)
  return categories.value.find((c) => c.id === id) || null
})

const currentCategoryTitle = computed(() => currentCategory.value?.title || 'Категорія')

const getCategoryName = (categoryId: number) => {
  const category = categories.value.find(c => c.id === categoryId)
  return category ? category.title : 'Категорія'
}

const filteredProducts = computed(() => {
  const query = searchQuery.value.trim().toLowerCase()
  let list = products.value.filter((product) => {
    if (onlyInStock.value && product.quantity <= 0) return false
    if (!query) return true
    return (
      product.title.toLowerCase().includes(query) ||
      (product.body || '').toLowerCase().includes(query)
    )
  })

  if (sortBy.value === 'price_asc') {
    list = [...list].sort((a, b) => a.price - b.price)
  } else if (sortBy.value === 'price_desc') {
    list = [...list].sort((a, b) => b.price - a.price)
  } else if (sortBy.value === 'discount') {
    const discountOf = (p: Product) =>
      p.old_price && p.old_price > p.price ? (p.old_price - p.price) / p.old_price : 0
    list = [...list].sort((a, b) => discountOf(b) - discountOf(a))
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

const loadCategoryProducts = async () => {
  isLoading.value = true
  const categoryId = route.params.id
  try {
    const [resProducts, resCategories] = await Promise.all([
      api.get<Product[]>(`/products/category/${categoryId}`),
      api.get<Category[]>('/categories'),
    ])
    products.value = resProducts.data
    categories.value = resCategories.data

    const cat = categories.value.find((c) => c.id === Number(categoryId))
    if (cat) {
      setPageMeta({
        title: cat.title,
        description: `Купити товари категорії «${cat.title}» з швидкою доставкою по Україні.`,
      })
    }
  } catch (err) {
    console.error("Помилка завантаження товарів категорії:", err)
  } finally {
    isLoading.value = false
  }
}

onMounted(loadCategoryProducts)
watch(() => route.params.id, () => {
  resetFilters()
  loadCategoryProducts()
})
</script>
