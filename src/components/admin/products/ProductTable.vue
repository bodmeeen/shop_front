<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
    <div class="p-4 bg-gray-50 border-b border-gray-200">
      <h1 class="text-lg font-bold text-gray-800">Таблиця товарів ({{ products.length }})</h1>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm">
        <thead>
          <tr class="bg-gray-100 text-gray-600 text-xs uppercase tracking-wider">
            <th class="p-3 border-b border-gray-200 font-semibold">ID</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Фото</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Назва / Опис</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Категорія</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Ціна</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Кількість</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Статус</th>
            <th class="p-3 border-b border-gray-200 font-semibold text-right">Дії</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="product in products" :key="product.id" class="hover:bg-gray-50 transition-colors">
            <td class="p-3 text-gray-500">{{ product.id }}</td>
            <td class="p-3">
              <img
                :src="resolveImageUrl(product.image_url)"
                :alt="product.title"
                class="w-12 h-12 rounded-lg object-cover border border-gray-200 bg-gray-50"
              />
            </td>
            <td class="p-3 max-w-xs">
              <div class="font-medium text-gray-900">{{ product.title }}</div>
              <div class="text-xs text-gray-500 line-clamp-2">{{ product.body }}</div>
            </td>
            <td class="p-3 text-gray-600 whitespace-nowrap">{{ getCategoryName(product.category_id) }}</td>
            <td class="p-3 whitespace-nowrap">
              <div class="font-bold text-gray-900">{{ (product.price / 100).toFixed(2) }} грн</div>
              <div v-if="product.old_price" class="text-xs text-gray-400 line-through">
                {{ (product.old_price / 100).toFixed(2) }} грн
              </div>
            </td>
            <td class="p-3 whitespace-nowrap">
              <div class="flex items-center gap-1.5">
                <button
                  @click="changeQuantity(product, product.quantity - 1)"
                  :disabled="product.quantity === 0"
                  class="bg-gray-200 hover:bg-gray-300 px-2.5 py-1 rounded font-bold disabled:opacity-50"
                >
                  -
                </button>
                <span class="w-8 text-center font-semibold">{{ product.quantity }}</span>
                <button
                  @click="changeQuantity(product, product.quantity + 1)"
                  class="bg-gray-200 hover:bg-gray-300 px-2.5 py-1 rounded font-bold"
                >
                  +
                </button>
              </div>
            </td>
            <td class="p-3 whitespace-nowrap">
              <span
                :class="[
                  'px-2.5 py-0.5 rounded-full text-xs font-semibold',
                  product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-700'
                ]"
              >
                {{ product.status === 'active' ? 'Активний' : 'Прихований' }}
              </span>
            </td>
            <td class="p-3 whitespace-nowrap text-right">
              <div class="flex justify-end gap-2">
                <button
                  @click="openEditModal(product)"
                  class="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-1.5 px-3 rounded text-xs transition-colors"
                >
                  Редагувати
                </button>

                <button
                  v-if="product.status === 'hidden'"
                  @click="restoreProduct(product.id)"
                  class="bg-green-500 hover:bg-green-600 text-white font-semibold py-1.5 px-3 rounded text-xs transition-colors"
                >
                  Відновити
                </button>
                <button
                  v-else
                  @click="softDeleteProduct(product.id)"
                  class="bg-red-500 hover:bg-red-600 text-white font-semibold py-1.5 px-3 rounded text-xs transition-colors"
                >
                  Приховати
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Модалка редагування товару -->
  <div v-if="editingProduct" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
    <div class="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden">
      <div class="flex justify-between items-center p-5 border-b border-gray-200">
        <h3 class="text-xl font-bold text-gray-900">Редагування товару #{{ editingProduct.id }}</h3>
        <button @click="closeEditModal" class="text-gray-400 hover:text-gray-600">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="p-6 overflow-y-auto space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Назва товару *</label>
            <input v-model="editForm.title" class="w-full border border-gray-300 rounded p-2" />
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Категорія *</label>
            <select v-model.number="editForm.category_id" class="w-full border border-gray-300 rounded p-2 bg-white">
              <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.title }}</option>
            </select>
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Ціна (грн) *</label>
            <input v-model.number="editForm.priceUah" type="number" min="0" step="0.01" class="w-full border border-gray-300 rounded p-2" />
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Стара ціна (грн, залиште порожнім щоб прибрати)</label>
            <input v-model="editForm.oldPriceUah" type="number" min="0" step="0.01" class="w-full border border-gray-300 rounded p-2" />
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Кількість *</label>
            <input v-model.number="editForm.quantity" type="number" min="0" step="1" class="w-full border border-gray-300 rounded p-2" />
          </div>

          <div>
            <label class="block text-xs font-medium text-gray-600 mb-1">Статус</label>
            <select v-model="editForm.status" class="w-full border border-gray-300 rounded p-2 bg-white">
              <option value="active">Активний</option>
              <option value="hidden">Прихований</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Опис</label>
          <textarea v-model="editForm.body" rows="3" class="w-full border border-gray-300 rounded p-2"></textarea>
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Фото товару</label>
          <div class="flex flex-col sm:flex-row sm:items-center gap-3">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              @change="handleEditFileUpload"
              :disabled="isUploadingEdit"
              class="text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            <span v-if="isUploadingEdit" class="text-xs text-blue-600">Завантаження...</span>
          </div>
          <input
            v-model="editForm.image_url"
            placeholder="URL зображення"
            class="w-full border border-gray-300 rounded p-2 text-sm mt-2"
          />
          <img
            v-if="editForm.image_url"
            :src="resolveImageUrl(editForm.image_url)"
            alt="Прев'ю"
            class="mt-3 w-24 h-24 object-cover rounded-lg border border-gray-200"
          />
        </div>
      </div>

      <div class="p-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
        <button @click="closeEditModal" class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-medium">
          Скасувати
        </button>
        <button
          @click="saveEditedProduct"
          :disabled="isSavingEdit || isUploadingEdit"
          class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold disabled:bg-blue-300"
        >
          {{ isSavingEdit ? 'Збереження...' : 'Зберегти зміни' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import api from '@/axios'
import { resolveImageUrl } from '@/utils/media'
import { useToast } from '@/composables/useToast'

interface Product {
  id: number
  title: string
  category_id: number
  body: string
  old_price: number | null
  quantity: number
  price: number
  status: string
  image_url?: string | null
}

interface Category {
  id: number
  title: string
}

const props = defineProps<{
  products: Product[]
  categories: Category[]
}>()

const emit = defineEmits(['productDeleted', 'productRestored', 'productUpdated'])
const { addToast } = useToast()

const editingProduct = ref<Product | null>(null)
const isSavingEdit = ref(false)
const isUploadingEdit = ref(false)
const editForm = ref({
  title: '',
  category_id: 0,
  body: '',
  oldPriceUah: '' as string | number,
  priceUah: 0,
  quantity: 0,
  status: 'active',
  image_url: '',
})

function openEditModal(product: Product) {
  editingProduct.value = product
  editForm.value = {
    title: product.title,
    category_id: product.category_id,
    body: product.body || '',
    oldPriceUah: product.old_price ? product.old_price / 100 : '',
    priceUah: product.price / 100,
    quantity: product.quantity,
    status: product.status || 'active',
    image_url: product.image_url || '',
  }
}

function closeEditModal() {
  editingProduct.value = null
}

async function handleEditFileUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  if (file.size > 5 * 1024 * 1024) {
    addToast('Максимальний розмір фото — 5 МБ', 'error')
    target.value = ''
    return
  }

  isUploadingEdit.value = true
  try {
    const response = await api.post('/admin/upload/products', file, {
      headers: { 'Content-Type': file.type || 'application/octet-stream' },
    })
    editForm.value.image_url = response.data.data.image_url
    addToast('Нове фото завантажено', 'success')
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Не вдалося завантажити фото', 'error')
  } finally {
    isUploadingEdit.value = false
  }
}

async function saveEditedProduct() {
  if (!editingProduct.value) return
  if (!editForm.value.title.trim()) {
    addToast('Назва товару не може бути порожньою', 'error')
    return
  }

  const parsedOldPrice =
    editForm.value.oldPriceUah === '' || editForm.value.oldPriceUah === null
      ? null
      : Number(editForm.value.oldPriceUah)

  isSavingEdit.value = true
  try {
    await api.put(`/admin/products/${editingProduct.value.id}`, {
      title: editForm.value.title.trim(),
      category_id: editForm.value.category_id,
      body: editForm.value.body.trim(),
      price: Math.round(Number(editForm.value.priceUah) * 100),
      old_price: parsedOldPrice !== null && parsedOldPrice > 0 ? Math.round(parsedOldPrice * 100) : null,
      clear_old_price: parsedOldPrice === null || parsedOldPrice <= 0,
      quantity: Math.floor(Number(editForm.value.quantity)),
      status: editForm.value.status,
      image_url: editForm.value.image_url.trim() || null,
    })
    addToast('Товар успішно оновлено', 'success')
    closeEditModal()
    emit('productUpdated')
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Не вдалося оновити товар', 'error')
  } finally {
    isSavingEdit.value = false
  }
}

const changeQuantity = async (product: Product, newQuantity: number) => {
  if (newQuantity < 0) return

  try {
    await api.patch(`/admin/products/${product.id}/quantity`, {
      quantity: newQuantity,
    })
    product.quantity = newQuantity
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Не вдалося оновити кількість', 'error')
  }
}

async function softDeleteProduct(id: number) {
  try {
    await api.patch(`/admin/products/${id}/archive`)
    addToast('Товар приховано', 'info')
    emit('productDeleted')
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Не вдалося приховати товар', 'error')
  }
}

async function restoreProduct(id: number) {
  try {
    await api.patch(`/admin/products/${id}/restore`)
    addToast('Товар відновлено', 'success')
    emit('productRestored')
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Не вдалося відновити товар', 'error')
  }
}

const getCategoryName = (id: number) => {
  const category = props.categories?.find((c) => c.id === id)
  return category ? category.title : 'Невідомо'
}
</script>
