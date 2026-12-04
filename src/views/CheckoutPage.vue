<template>
  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
    <h2 class="text-2xl sm:text-3xl font-bold text-slate-900 mb-6">Оформлення замовлення</h2>

    <!-- Екран успішного замовлення -->
    <div v-if="orderSuccess" class="max-w-xl mx-auto bg-white border border-green-200 rounded-2xl shadow-sm p-8 text-center">
      <div class="w-14 h-14 mx-auto mb-4 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
        <svg class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      <h3 class="text-2xl font-bold text-slate-900 mb-2">Дякуємо за замовлення!</h3>
      <p class="text-slate-600 mb-4">
        Ваше замовлення
        <span v-if="createdOrder" class="font-bold text-slate-900">#{{ createdOrder.id }}</span>
        успішно прийнято.
      </p>

      <div v-if="createdOrder" class="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-sm text-slate-700 space-y-1.5 mb-6">
        <p><span class="font-semibold">Сума до сплати:</span> {{ (createdOrder.totalPrice / 100).toFixed(2) }} грн</p>
        <p><span class="font-semibold">Доставка:</span> {{ getDeliveryMethodLabel(createdOrder.deliveryMethod) }}</p>
        <p><span class="font-semibold">Оплата:</span> {{ getPaymentMethodLabel(createdOrder.paymentMethod) }}</p>
      </div>

      <p class="text-sm text-slate-500 mb-6">
        Наш менеджер зв'яжеться з вами найближчим часом для підтвердження деталей та відправки.
      </p>

      <div class="flex flex-wrap justify-center gap-3">
        <router-link
          to="/"
          class="inline-block rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 transition-colors"
        >
          На головну
        </router-link>
        <router-link
          v-if="isLoggedIn"
          to="/profile"
          class="inline-block rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold px-6 py-2.5 transition-colors"
        >
          Мої замовлення
        </router-link>
      </div>
    </div>

    <!-- Порожній кошик -->
    <div v-else-if="cart.length === 0" class="bg-white border border-dashed border-slate-300 rounded-2xl p-8 text-center">
      <p class="text-slate-600 mb-4">Ваш кошик порожній. Немає чого оформлювати.</p>
      <router-link to="/" class="inline-block rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700">
        Перейти до каталогу
      </router-link>
    </div>

    <!-- Форма чекауту + підсумок замовлення -->
    <div v-else class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form @submit.prevent="submitOrder" class="lg:col-span-7 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-6">
        <!-- Контактні дані -->
        <div>
          <h3 class="text-lg font-bold text-slate-900 mb-3">1. Контактні дані</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Ім'я *</label>
              <input v-model="form.firstName" type="text" required class="w-full border border-slate-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200" />
            </div>

            <div>
              <label class="block text-sm font-medium text-slate-700 mb-1">Прізвище *</label>
              <input v-model="form.lastName" type="text" required class="w-full border border-slate-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200" />
            </div>

            <div class="sm:col-span-2">
              <label class="block text-sm font-medium text-slate-700 mb-1">Телефон *</label>
              <input v-model="form.phone" type="tel" required class="w-full border border-slate-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200" placeholder="+380..." />
            </div>
          </div>
        </div>

        <!-- Спосіб доставки -->
        <div class="pt-4 border-t border-slate-100">
          <h3 class="text-lg font-bold text-slate-900 mb-3">2. Доставка</h3>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-4">
            <label
              v-for="opt in DELIVERY_METHOD_OPTIONS"
              :key="opt.value"
              :class="[
                'flex items-center gap-2 p-3 rounded-xl border cursor-pointer transition-colors text-sm font-medium',
                form.deliveryMethod === opt.value
                  ? 'border-blue-600 bg-blue-50 text-blue-800'
                  : 'border-slate-200 hover:border-slate-300 text-slate-700'
              ]"
            >
              <input
                type="radio"
                :value="opt.value"
                v-model="form.deliveryMethod"
                class="accent-blue-600"
              />
              <span>{{ opt.label }}</span>
            </label>
          </div>

          <div>
            <label class="block text-sm font-medium text-slate-700 mb-1">
              {{ form.deliveryMethod === 'pickup' ? 'Побажання щодо самовивозу (необов\'язково)' : 'Місто та відділення / адреса *' }}
            </label>
            <input
              v-model="form.delivery"
              type="text"
              :required="form.deliveryMethod !== 'pickup'"
              :placeholder="currentDeliveryPlaceholder"
              class="w-full border border-slate-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
          </div>
        </div>

        <!-- Спосіб оплати -->
        <div class="pt-4 border-t border-slate-100">
          <h3 class="text-lg font-bold text-slate-900 mb-3">3. Оплата</h3>
          <div class="space-y-2.5">
            <label
              v-for="opt in PAYMENT_METHOD_OPTIONS"
              :key="opt.value"
              :class="[
                'flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors',
                form.paymentMethod === opt.value
                  ? 'border-blue-600 bg-blue-50'
                  : 'border-slate-200 hover:border-slate-300'
              ]"
            >
              <input
                type="radio"
                :value="opt.value"
                v-model="form.paymentMethod"
                class="mt-1 accent-blue-600"
              />
              <div>
                <div class="font-semibold text-sm text-slate-900">{{ opt.label }}</div>
                <div class="text-xs text-slate-500 mt-0.5">{{ opt.hint }}</div>
              </div>
            </label>
          </div>
        </div>

        <!-- Коментар -->
        <div class="pt-4 border-t border-slate-100">
          <label class="block text-sm font-medium text-slate-700 mb-1">Коментар до замовлення (необов'язково)</label>
          <textarea
            v-model="form.comment"
            rows="2"
            placeholder="Напр. подарункове пакування або не телефонувати, написати в Telegram"
            class="w-full border border-slate-300 p-2.5 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
          ></textarea>
        </div>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="w-full bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-white font-bold py-3.5 rounded-xl transition-colors disabled:opacity-50"
        >
          {{ isSubmitting ? 'Оформлення...' : `Підтвердити замовлення на ${(totalPrice / 100).toFixed(2)} грн` }}
        </button>
      </form>

      <!-- Підсумок кошика -->
      <aside class="lg:col-span-5 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 class="text-lg font-bold text-slate-900 mb-4">Ваше замовлення</h3>
        <ul class="divide-y divide-slate-100 mb-4">
          <li v-for="item in cart" :key="item.id" class="py-3 flex items-center gap-3">
            <img
              :src="resolveImageUrl(item.image_url)"
              :alt="item.title"
              class="w-12 h-12 rounded-lg object-cover border border-slate-200 bg-slate-50 flex-shrink-0"
            />
            <div class="min-w-0 flex-1">
              <p class="text-sm font-semibold text-slate-900 truncate">{{ item.title }}</p>
              <p class="text-xs text-slate-500">{{ item.quantity }} шт. × {{ (item.price / 100).toFixed(2) }} грн</p>
            </div>
            <div class="text-sm font-bold text-slate-900 whitespace-nowrap">
              {{ ((item.price * item.quantity) / 100).toFixed(2) }} грн
            </div>
          </li>
        </ul>

        <div class="pt-4 border-t border-slate-200 flex items-center justify-between">
          <span class="text-base font-semibold text-slate-700">Разом до сплати:</span>
          <span class="text-2xl font-bold text-slate-900">{{ (totalPrice / 100).toFixed(2) }} грн</span>
        </div>
        <p class="text-xs text-slate-400 mt-2">
          Вартість доставки розраховується за тарифами перевізника.
        </p>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useCart } from '../composables/userCart'
import api from '@/axios'
import { resolveImageUrl } from '@/utils/media'
import { useToast } from '@/composables/useToast'
import {
  DELIVERY_METHOD_OPTIONS,
  PAYMENT_METHOD_OPTIONS,
  getDeliveryMethodLabel,
  getPaymentMethodLabel,
} from '@/utils/orderLabels'

const { cart, clearCart } = useCart()
const { addToast } = useToast()

const isLoggedIn = ref(!!localStorage.getItem('token'))

const form = ref({
  firstName: '',
  lastName: '',
  phone: '',
  deliveryMethod: 'nova_poshta',
  delivery: '',
  paymentMethod: 'cod',
  comment: '',
})

const isSubmitting = ref(false)
const orderSuccess = ref(false)
const createdOrder = ref<{
  id: number
  totalPrice: number
  deliveryMethod: string
  paymentMethod: string
} | null>(null)

const totalPrice = computed(() => {
  return cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
})

const currentDeliveryPlaceholder = computed(() => {
  const found = DELIVERY_METHOD_OPTIONS.find((o) => o.value === form.value.deliveryMethod)
  return found ? found.placeholder : ''
})

async function prefillFromProfile() {
  const token = localStorage.getItem('token')
  const userId = localStorage.getItem('userId')
  if (!token || !userId) return

  try {
    const response = await api.get(`/users/${userId}`)
    const user = response.data?.data?.user
    if (user) {
      if (!form.value.firstName && user.first_name) form.value.firstName = user.first_name
      if (!form.value.lastName && user.last_name) form.value.lastName = user.last_name
      if (!form.value.phone && user.phone_number) form.value.phone = user.phone_number
    }
  } catch {
    // Ігноруємо помилку автозаповнення — користувач заповнить форму вручну
  }
}

onMounted(() => {
  prefillFromProfile()
})

async function submitOrder() {
  isSubmitting.value = true

  const payload = {
    customer_first_name: form.value.firstName.trim(),
    customer_last_name: form.value.lastName.trim(),
    customer_phone: form.value.phone.trim(),
    delivery_method: form.value.deliveryMethod,
    delivery_info: form.value.delivery.trim(),
    payment_method: form.value.paymentMethod,
    comment: form.value.comment.trim() || null,
    items: cart.value.map((item) => ({
      product_id: item.id,
      quantity: item.quantity,
    })),
  }

  try {
    const response = await api.post('/orders', payload)
    const data = response.data?.data
    createdOrder.value = {
      id: data?.order_id,
      totalPrice: data?.total_price ?? totalPrice.value,
      deliveryMethod: data?.delivery_method ?? form.value.deliveryMethod,
      paymentMethod: data?.payment_method ?? form.value.paymentMethod,
    }

    orderSuccess.value = true
    clearCart()
  } catch (error: any) {
    console.error('Помилка при створенні замовлення:', error)
    const errorMessage = error.response?.data?.message || "Помилка з'єднання з сервером"
    addToast(errorMessage, 'error', 5000)
  } finally {
    isSubmitting.value = false
  }
}
</script>
