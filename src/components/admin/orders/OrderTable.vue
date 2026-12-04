<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
    <div class="p-4 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
      <h1 class="text-lg font-bold text-gray-800">Таблиця замовлень ({{ orders.length }})</h1>
    </div>

    <div v-if="orders.length === 0" class="p-8 text-center text-gray-500">
      Замовлень поки немає.
    </div>

    <div v-else class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm">
        <thead>
          <tr class="bg-gray-100 text-gray-600 text-xs uppercase tracking-wider">
            <th class="p-3 border-b border-gray-200 font-semibold">ID / Дата</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Клієнт</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Доставка</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Оплата</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Сума</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Статус замовлення</th>
            <th class="p-3 border-b border-gray-200 font-semibold text-right">Дії</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="order in orders" :key="order.id" class="hover:bg-gray-50 transition-colors">
            <td class="p-3 align-top whitespace-nowrap">
              <div class="font-bold text-gray-900">#{{ order.id }}</div>
              <div class="text-xs text-gray-500">{{ formatOrderDate(order.created_at) }}</div>
            </td>
            <td class="p-3 align-top">
              <div class="font-medium text-gray-900">
                {{ order.customer_first_name }} {{ order.customer_last_name }}
              </div>
              <div class="text-xs font-semibold text-gray-700">{{ order.customer_phone }}</div>
              <div v-if="order.user_id" class="text-xs text-gray-400">User ID: {{ order.user_id }}</div>
              <div v-else class="text-xs text-gray-400">Гість</div>
            </td>
            <td class="p-3 align-top max-w-xs">
              <div class="font-medium text-gray-800">{{ getDeliveryMethodLabel(order.delivery_method) }}</div>
              <div class="text-xs text-gray-600 break-words">{{ order.delivery_info }}</div>
              <div v-if="order.comment" class="text-xs text-indigo-600 mt-1 italic">
                «{{ order.comment }}»
              </div>
            </td>
            <td class="p-3 align-top">
              <div class="text-xs text-gray-700 mb-1.5">{{ getPaymentMethodLabel(order.payment_method) }}</div>
              <select
                :value="order.payment_status || 'unpaid'"
                :disabled="updatingOrderId === order.id"
                @change="onPaymentStatusChange(order, ($event.target as HTMLSelectElement).value)"
                :class="[
                  'text-xs font-semibold rounded-md px-2 py-1 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300',
                  getPaymentStatusBadgeClass(order.payment_status)
                ]"
              >
                <option v-for="opt in PAYMENT_STATUS_OPTIONS" :key="opt.value" :value="opt.value">
                  {{ opt.label }}
                </option>
              </select>
            </td>
            <td class="p-3 align-top whitespace-nowrap font-bold text-gray-900">
              {{ (order.total_price / 100).toFixed(2) }} грн
            </td>
            <td class="p-3 align-top">
              <select
                :value="order.status"
                :disabled="updatingOrderId === order.id"
                @change="onOrderStatusChange(order, ($event.target as HTMLSelectElement).value, $event.target as HTMLSelectElement)"
                :class="[
                  'text-xs font-semibold rounded-md px-2.5 py-1.5 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-300',
                  getOrderStatusBadgeClass(order.status)
                ]"
              >
                <option v-for="opt in ORDER_STATUS_OPTIONS" :key="opt.value" :value="opt.value">
                  {{ opt.label }}
                </option>
              </select>
            </td>
            <td class="p-3 align-top text-right whitespace-nowrap">
              <button
                @click="openOrderDetails(order.id)"
                class="px-3 py-1.5 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 font-medium text-xs transition-colors"
              >
                Деталі
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Модалка деталей замовлення -->
  <div v-if="isModalOpen" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
    <div class="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
      <div class="flex justify-between items-center p-5 border-b border-gray-200">
        <h3 class="text-xl font-bold text-gray-900">
          Замовлення #{{ selectedOrderId }}
        </h3>
        <button @click="closeModal" class="text-gray-400 hover:text-gray-600 transition-colors">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="p-6 overflow-y-auto flex-1">
        <div v-if="isLoadingDetails" class="flex justify-center py-8">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>

        <div v-else-if="orderDetails">
          <div class="mb-5 bg-gray-50 p-4 rounded-lg text-sm text-gray-700 space-y-1.5">
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span :class="['px-2.5 py-0.5 rounded-full text-xs font-semibold', getOrderStatusBadgeClass(orderDetails.order.status)]">
                {{ getOrderStatusLabel(orderDetails.order.status) }}
              </span>
              <span :class="['px-2.5 py-0.5 rounded-full text-xs font-semibold', getPaymentStatusBadgeClass(orderDetails.order.payment_status)]">
                {{ getPaymentStatusLabel(orderDetails.order.payment_status) }}
              </span>
              <span class="text-xs text-gray-500 ml-auto">{{ formatOrderDate(orderDetails.order.created_at) }}</span>
            </div>
            <p><span class="font-semibold">Отримувач:</span> {{ orderDetails.order.customer_first_name }} {{ orderDetails.order.customer_last_name }}</p>
            <p><span class="font-semibold">Телефон:</span> {{ orderDetails.order.customer_phone }}</p>
            <p><span class="font-semibold">Доставка:</span> {{ getDeliveryMethodLabel(orderDetails.order.delivery_method) }} — {{ orderDetails.order.delivery_info }}</p>
            <p><span class="font-semibold">Оплата:</span> {{ getPaymentMethodLabel(orderDetails.order.payment_method) }}</p>
            <p v-if="orderDetails.order.comment"><span class="font-semibold">Коментар:</span> {{ orderDetails.order.comment }}</p>
          </div>

          <h4 class="font-bold text-gray-900 mb-3">Товари в замовленні:</h4>
          <ul class="divide-y divide-gray-200 border-t border-b border-gray-200">
            <li v-for="item in orderDetails.items" :key="item.product_id" class="py-3 flex justify-between items-center gap-4">
              <div>
                <p class="font-medium text-gray-900">{{ item.title }}</p>
                <p class="text-xs text-gray-500">
                  {{ item.quantity }} шт. × {{ (item.price_at_purchase / 100).toFixed(2) }} грн
                  <span class="mx-1">|</span>
                  Арт: {{ item.product_id }}
                </p>
              </div>
              <div class="font-bold text-gray-900 whitespace-nowrap">
                {{ ((item.price_at_purchase * item.quantity) / 100).toFixed(2) }} грн
              </div>
            </li>
          </ul>

          <div class="mt-5 flex justify-end items-baseline gap-2">
            <span class="text-gray-600">Разом:</span>
            <span class="font-bold text-2xl text-gray-900">{{ (orderDetails.order.total_price / 100).toFixed(2) }} грн</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import api from '@/axios'
import { useToast } from '@/composables/useToast'
import {
  ORDER_STATUS_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
  getOrderStatusLabel,
  getOrderStatusBadgeClass,
  getPaymentStatusLabel,
  getPaymentStatusBadgeClass,
  getDeliveryMethodLabel,
  getPaymentMethodLabel,
  formatOrderDate,
} from '@/utils/orderLabels'

export interface Order {
  id: number
  user_id: number | null
  customer_first_name: string
  customer_last_name: string
  customer_phone: string
  delivery_method: string
  delivery_info: string
  payment_method: string
  payment_status: string
  comment: string | null
  total_price: number
  status: string
  created_at: string | null
}

interface OrderItemDetail {
  product_id: number
  quantity: number
  price_at_purchase: number
  title: string
}

defineProps<{
  orders: Order[]
}>()

const emit = defineEmits<{
  (e: 'orderUpdated', payload: { stockChanged: boolean }): void
}>()

const { addToast } = useToast()
const updatingOrderId = ref<number | null>(null)

const isModalOpen = ref(false)
const isLoadingDetails = ref(false)
const selectedOrderId = ref<number | null>(null)
const orderDetails = ref<{ order: Order; items: OrderItemDetail[] } | null>(null)

async function onOrderStatusChange(order: Order, newStatus: string, selectEl: HTMLSelectElement) {
  if (newStatus === order.status) return

  if (newStatus === 'cancelled' && order.status !== 'cancelled') {
    const confirmed = window.confirm(
      `Скасувати замовлення #${order.id}? Товари з цього замовлення будуть автоматично повернуті на склад.`
    )
    if (!confirmed) {
      selectEl.value = order.status
      return
    }
  }

  updatingOrderId.value = order.id
  try {
    const response = await api.patch(`/admin/orders/${order.id}/status`, {
      status: newStatus,
    })
    const stockChanged = !!response.data?.data?.stock_changed
    order.status = newStatus
    addToast(
      stockChanged
        ? `Статус замовлення #${order.id} оновлено, залишки на складі скориговано`
        : `Статус замовлення #${order.id} оновлено`,
      'success'
    )
    emit('orderUpdated', { stockChanged })
  } catch (err: any) {
    selectEl.value = order.status
    const msg = err.response?.data?.message || 'Не вдалося оновити статус замовлення'
    addToast(msg, 'error')
  } finally {
    updatingOrderId.value = null
  }
}

async function onPaymentStatusChange(order: Order, newPaymentStatus: string) {
  if (newPaymentStatus === order.payment_status) return

  updatingOrderId.value = order.id
  try {
    await api.patch(`/admin/orders/${order.id}/status`, {
      payment_status: newPaymentStatus,
    })
    order.payment_status = newPaymentStatus
    addToast(`Статус оплати замовлення #${order.id} оновлено`, 'success')
    emit('orderUpdated', { stockChanged: false })
  } catch (err: any) {
    const msg = err.response?.data?.message || 'Не вдалося оновити статус оплати'
    addToast(msg, 'error')
  } finally {
    updatingOrderId.value = null
  }
}

async function openOrderDetails(orderId: number) {
  selectedOrderId.value = orderId
  isModalOpen.value = true
  isLoadingDetails.value = true
  orderDetails.value = null

  try {
    const response = await api.get(`/orders/${orderId}`)
    orderDetails.value = response.data.data
  } catch (err: any) {
    const msg = err.response?.data?.message || 'Не вдалося завантажити деталі замовлення'
    addToast(msg, 'error')
    isModalOpen.value = false
  } finally {
    isLoadingDetails.value = false
  }
}

function closeModal() {
  isModalOpen.value = false
  selectedOrderId.value = null
}
</script>
