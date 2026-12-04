<template>
  <div 
    @click="goToProduct"
    class="border border-slate-200 rounded-2xl bg-white overflow-hidden h-full flex flex-col relative transition-all duration-300 shadow-soft hover:-translate-y-1 hover:shadow-lg cursor-pointer"
  >
    <div class="relative block overflow-hidden bg-slate-50">
      <div class="h-36 sm:h-40 md:h-44 lg:h-48 overflow-hidden">
        <img 
          :src="resolveImageUrl(product.image_url)" 
          :alt="product.title" 
          loading="lazy"
          class="w-full h-full object-cover hover:scale-105 transition-transform duration-300 bg-white"
        />
      </div>

      <span
        v-if="discountPercent > 0"
        class="absolute top-2.5 left-2.5 rounded-full bg-rose-600 text-white text-xs font-bold px-2.5 py-1 shadow-sm"
      >
        -{{ discountPercent }}%
      </span>

      <span
        v-if="product.quantity > 0 && product.quantity <= 3"
        class="absolute bottom-2 right-2 rounded-full bg-amber-100/95 text-amber-800 text-[11px] font-semibold px-2 py-0.5 border border-amber-200"
      >
        Залишилось {{ product.quantity }} шт.
      </span>
    </div>
    
    <div class="p-3 sm:p-4 md:p-5 flex flex-col flex-grow">
      <h3 class="text-slate-500 text-[10px] sm:text-xs tracking-[0.18em] uppercase mb-1">{{ categoryName }}</h3>
      <h2 class="text-slate-900 title-font text-base sm:text-lg font-semibold mb-2 line-clamp-2">{{ product.title }}</h2>

      <div class="mt-auto mb-3 sm:mb-4">
        <div v-if="hasDiscount" class="flex items-baseline gap-2 flex-wrap">
          <span class="text-lg sm:text-xl font-bold text-rose-600">{{ (product.price / 100).toFixed(2) }} грн</span>
          <span class="text-xs sm:text-sm text-slate-400 line-through">{{ ((product.old_price ?? 0) / 100).toFixed(2) }} грн</span>
        </div>
        <p v-else class="text-lg sm:text-xl font-bold text-slate-900">
          {{ (product.price / 100).toFixed(2) }} грн
        </p>
      </div>

      <button
        @click.stop="$emit('add-to-cart', product)"
        :disabled="product.quantity === 0"
        :class="[
          'w-full font-bold py-2 px-3 sm:px-4 rounded-xl transition-colors text-sm sm:text-base',
          product.quantity === 0 
            ? 'bg-slate-300 text-slate-600 cursor-not-allowed' 
            : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-sm'
        ]">
        {{ product.quantity === 0 ? 'Немає в наявності' : 'В кошик' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { resolveImageUrl } from '@/utils/media'

export interface Product {
  id: number;
  title: string;
  body?: string;
  price: number;
  old_price?: number | null;
  category_id: number;
  quantity: number;
  image_url?: string | null;
}

const props = defineProps<{
  product: Product;
  categoryName: string;
}>()

const router = useRouter()

const hasDiscount = computed(() =>
  typeof props.product.old_price === 'number' && props.product.old_price > props.product.price
)

const discountPercent = computed(() => {
  if (!hasDiscount.value || !props.product.old_price) return 0
  return Math.round(((props.product.old_price - props.product.price) / props.product.old_price) * 100)
})

const goToProduct = () => {
  router.push(`/product/${props.product.id}`)
}

defineEmits<{
  (e: 'add-to-cart', product: Product): void
}>()
</script>
