<template>
  <div class="container px-4 sm:px-5 py-8 sm:py-14 mx-auto">
    <!-- Хлібні крихти -->
    <nav v-if="product && category" class="lg:w-4/5 mx-auto flex flex-wrap items-center gap-2 text-sm text-slate-500 mb-6">
      <router-link to="/" class="hover:text-blue-600 transition-colors">Головна</router-link>
      <span>/</span>
      <router-link :to="`/category/${category.id}`" class="hover:text-blue-600 transition-colors">{{ category.title }}</router-link>
      <span>/</span>
      <span class="text-slate-800 font-medium truncate">{{ product.title }}</span>
    </nav>

    <div v-if="product && category">
      <!-- Основна картка товару -->
      <div class="lg:w-4/5 mx-auto flex flex-wrap bg-white rounded-3xl shadow-soft border border-slate-200 p-4 sm:p-6 lg:p-8">
        <div class="relative lg:w-1/2 w-full">
          <img
            :alt="product.title"
            class="w-full lg:h-[420px] h-72 object-cover object-center rounded-2xl bg-slate-50"
            :src="resolveImageUrl(product.image_url)"
          />
          <span
            v-if="discountPercent > 0"
            class="absolute top-3 left-3 rounded-full bg-rose-600 text-white text-sm font-bold px-3 py-1 shadow"
          >
            -{{ discountPercent }}%
          </span>
        </div>
        
        <div class="lg:w-1/2 w-full lg:pl-10 lg:py-4 mt-6 lg:mt-0 flex flex-col">
          <router-link
            :to="`/category/${category.id}`"
            class="text-blue-600 hover:underline text-xs tracking-[0.18em] uppercase font-semibold mb-1.5"
          >
            {{ category.title }}
          </router-link>
          
          <h1 class="text-slate-900 text-2xl sm:text-3xl title-font font-bold mb-3">{{ product.title }}</h1>

          <!-- Наявність -->
          <div class="mb-4">
            <span
              v-if="product.quantity > 3"
              class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-1 text-xs font-semibold"
            >
              <span class="w-2 h-2 rounded-full bg-emerald-500"></span>
              В наявності
            </span>
            <span
              v-else-if="product.quantity > 0"
              class="inline-flex items-center gap-1.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1 text-xs font-semibold"
            >
              <span class="w-2 h-2 rounded-full bg-amber-500"></span>
              Закінчується: залишилось {{ product.quantity }} шт.
            </span>
            <span
              v-else
              class="inline-flex items-center gap-1.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 px-3 py-1 text-xs font-semibold"
            >
              Немає в наявності
            </span>
          </div>
          
          <p class="leading-relaxed text-slate-600 whitespace-pre-line">{{ product.body || 'Опис для цього товару відсутній.' }}</p>
          
          <div class="my-6 border-b border-slate-100"></div>
          
          <div class="flex flex-wrap items-center gap-4">
            <div>
              <div v-if="hasDiscount" class="flex items-baseline gap-2.5 flex-wrap">
                <span class="font-bold text-3xl text-rose-600">{{ (product.price / 100).toFixed(2) }} грн</span>
                <span class="text-base text-slate-400 line-through">{{ ((product.old_price ?? 0) / 100).toFixed(2) }} грн</span>
              </div>
              <span v-else class="font-bold text-3xl text-slate-900">{{ (product.price / 100).toFixed(2) }} грн</span>
              <p v-if="hasDiscount && product.old_price" class="text-xs text-emerald-700 font-medium mt-0.5">
                Економія {{ ((product.old_price - product.price) / 100).toFixed(2) }} грн
              </p>
            </div>
            
            <button
              @click="handleAddToCart(product)"
              :disabled="product.quantity === 0"
              :class="[
                'flex ml-auto border-0 py-3 px-7 focus:outline-none rounded-xl font-bold transition-colors',
                product.quantity === 0 
                  ? 'bg-slate-300 text-slate-600 cursor-not-allowed' 
                  : 'text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-sm'
              ]">
              {{ product.quantity === 0 ? 'Немає в наявності' : 'Додати в кошик' }}
            </button>
          </div>

          <!-- Переваги / довіра -->
          <div class="mt-6 pt-5 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-slate-600">
            <div class="bg-slate-50 rounded-xl p-2.5">
              <div class="font-semibold text-slate-800">Швидка доставка</div>
              <div>Нова Пошта та Укрпошта</div>
            </div>
            <div class="bg-slate-50 rounded-xl p-2.5">
              <div class="font-semibold text-slate-800">Зручна оплата</div>
              <div>Післяплата або IBAN</div>
            </div>
            <div class="bg-slate-50 rounded-xl p-2.5">
              <div class="font-semibold text-slate-800">Гарантія повернення</div>
              <div>Обмін та повернення 14 днів</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Секція "Схожі товари" -->
      <div v-if="similarProducts.length > 0" class="lg:w-4/5 mx-auto mt-16 pt-10 border-t border-gray-200">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Схожі товари</h2>

        <div class="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 md:overflow-visible md:snap-none">
          <div 
            v-for="simProduct in similarProducts" 
            :key="simProduct.id"
            class="bg-white border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-shadow min-w-[220px] md:min-w-0 flex-shrink-0 snap-start md:snap-none"
          >
            <router-link :to="`/product/${simProduct.id}`" class="block group">
              <div class="relative">
                <img 
                  :alt="simProduct.title" 
                  loading="lazy"
                  class="w-full h-40 object-cover object-center rounded-lg mb-3" 
                  :src="resolveImageUrl(simProduct.image_url)"
                >
                <span
                  v-if="simProduct.old_price && simProduct.old_price > simProduct.price"
                  class="absolute top-2 left-2 rounded-full bg-rose-600 text-white text-[11px] font-bold px-2 py-0.5"
                >
                  -{{ Math.round(((simProduct.old_price - simProduct.price) / simProduct.old_price) * 100) }}%
                </span>
              </div>
              <h3 class="text-gray-900 font-medium text-base group-hover:text-indigo-600 transition-colors line-clamp-2">
                {{ simProduct.title }}
              </h3>
            </router-link>

            <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
              <div>
                <div class="font-bold text-gray-900">{{ (simProduct.price / 100).toFixed(2) }} грн</div>
                <div v-if="simProduct.old_price && simProduct.old_price > simProduct.price" class="text-xs text-gray-400 line-through">
                  {{ (simProduct.old_price / 100).toFixed(2) }} грн
                </div>
              </div>
              
              <button
                @click="handleAddToCart(simProduct)"
                :disabled="simProduct.quantity === 0"
                :class="[
                  'text-sm py-1.5 px-3 rounded-lg transition-colors font-medium',
                  simProduct.quantity === 0
                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                    : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-500 hover:text-white'
                ]"
              >
                {{ simProduct.quantity === 0 ? 'Немає' : 'Купити' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Стан помилки / товар не знайдено -->
    <div v-else-if="notFound" class="text-center py-20">
      <h2 class="text-2xl font-bold text-slate-800 mb-3">Товар не знайдено</h2>
      <p class="text-slate-500 mb-6">Можливо, його видалили або приховали з каталогу.</p>
      <router-link to="/" class="inline-block rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold px-6 py-2.5 transition-colors">
        Повернутися до каталогу
      </router-link>
    </div>

    <!-- Завантаження -->
    <div v-else class="text-center text-xl mt-20 text-gray-500">
      Завантаження товару...
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import api from '@/axios'
import { resolveImageUrl } from '@/utils/media'
import { setPageMeta } from '@/utils/seo'
import { useToast } from '@/composables/useToast'
import { useCart } from '../composables/userCart'

const { addToCart } = useCart()
const { addToast } = useToast()

const route = useRoute()

const product = ref<Product | null>(null)
const category = ref<Category | null>(null)
const similarProducts = ref<Product[]>([])
const notFound = ref(false)

interface Product {
  id: number;
  title: string;
  category_id: number;
  body: string;
  old_price: number | null;
  price: number;
  quantity: number;
  status: string;
  image_url?: string | null;
}

interface Category {
  id: number;
  title: string;
  image_url: string | null;
}

const hasDiscount = computed(() =>
  !!product.value &&
  typeof product.value.old_price === 'number' &&
  product.value.old_price > product.value.price
)

const discountPercent = computed(() => {
  if (!hasDiscount.value || !product.value?.old_price) return 0
  return Math.round(((product.value.old_price - product.value.price) / product.value.old_price) * 100)
})

const loadCategory = async (categoryId: number) => {
  try {
    const response = await api.get<Category>(`/categories/${categoryId}`)
    category.value = response.data
  } catch (err) {
    console.error("Помилка завантаження категорії:", err)
  }
}

const normalizeProductId = (value: string | string[] | undefined): string | null => {
  const rawId = Array.isArray(value) ? value[0] : value
  if (!rawId) return null

  const normalized = Number(rawId)
  return Number.isFinite(normalized) && normalized > 0 ? String(normalized) : null
}

const loadSimilarProducts = async (productId: string | string[] | undefined) => {
  const normalizedId = normalizeProductId(productId)
  if (!normalizedId) {
    similarProducts.value = []
    return
  }

  try {
    const response = await api.get<Product[]>(`/products/${normalizedId}/similar`)
    similarProducts.value = response.data
  } catch (err) {
    console.error("Помилка завантаження схожих товарів:", err)
  }
}

const loadProduct = async () => {
  notFound.value = false
  product.value = null
  category.value = null
  similarProducts.value = []

  try {
    const id = normalizeProductId(route.params.id)
    if (!id) {
      notFound.value = true
      return
    }

    const response = await api.get<Product>(`/products/${id}`)
    product.value = response.data

    setPageMeta({
      title: product.value.title,
      description: product.value.body
        ? `${product.value.body.slice(0, 150)} — ${(product.value.price / 100).toFixed(2)} грн`
        : `${product.value.title} — купити за ${(product.value.price / 100).toFixed(2)} грн з доставкою по Україні`,
      image: resolveImageUrl(product.value.image_url),
      type: 'product',
    })

    if (product.value && product.value.category_id) {
      await Promise.all([
        loadCategory(product.value.category_id),
        loadSimilarProducts(id)
      ])
    }
  } catch (err) {
    console.error("Помилка завантаження товару:", err)
    notFound.value = true
    setPageMeta({ title: 'Товар не знайдено' })
  }
}

const handleAddToCart = (item: Product) => {
  const result = addToCart(item)
  if (result.added) {
    addToast(`"${item.title}" додано до кошика!`, 'success')
  } else if (result.reason === 'max_stock') {
    addToast(`У наявності лише ${result.stock} шт. товару "${item.title}"`, 'info')
  } else {
    addToast(`Товар "${item.title}" наразі відсутній`, 'error')
  }
}

onMounted(() => {
  loadProduct()
})

watch(
  () => route.params.id,
  (newId) => {
    if (newId) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      loadProduct()
    }
  }
)
</script>
