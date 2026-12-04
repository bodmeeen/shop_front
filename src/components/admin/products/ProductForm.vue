<template>
  <div class="mb-6">
    <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 class="text-lg font-bold text-gray-800 mb-4">Додати товар</h3>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Назва товару *</label>
          <input
            v-model="newProduct.title"
            placeholder="Напр. Плюшевий ведмедик"
            class="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Категорія *</label>
          <select
            v-model.number="newProduct.category_id"
            class="w-full border border-gray-300 rounded p-2 bg-white focus:outline-none focus:border-blue-500"
          >
            <option :value="null" disabled>Оберіть категорію</option>
            <option v-for="cat in categories" :key="cat.id" :value="cat.id">
              {{ cat.title }}
            </option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Статус</label>
          <select
            v-model="newProduct.status"
            class="w-full border border-gray-300 rounded p-2 bg-white focus:outline-none focus:border-blue-500"
          >
            <option value="active">Активний (видно на сайті)</option>
            <option value="hidden">Прихований</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Ціна (грн) *</label>
          <input
            v-model.number="newProduct.priceUah"
            type="number"
            min="0"
            step="0.01"
            placeholder="Напр. 850"
            class="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Стара ціна (грн, необов'язково)</label>
          <input
            v-model.number="newProduct.oldPriceUah"
            type="number"
            min="0"
            step="0.01"
            placeholder="Напр. 1000"
            class="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Кількість на складі *</label>
          <input
            v-model.number="newProduct.quantity"
            type="number"
            min="0"
            step="1"
            placeholder="Напр. 10"
            class="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div class="md:col-span-3">
          <label class="block text-xs font-medium text-gray-600 mb-1">Опис товару *</label>
          <textarea
            v-model="newProduct.body"
            rows="2"
            placeholder="Детальний опис, розміри, матеріали..."
            class="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
          ></textarea>
        </div>

        <div class="md:col-span-3">
          <label class="block text-xs font-medium text-gray-600 mb-1">Фото товару</label>
          <div class="flex flex-col sm:flex-row sm:items-center gap-3">
            <input
              ref="fileInputRef"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              @change="handleFileUpload"
              :disabled="isUploading"
              class="text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
            <span v-if="isUploading" class="text-sm text-blue-600">Завантаження фото...</span>
            <input
              v-model="newProduct.image_url"
              placeholder="або вставте URL (/images/products/...)"
              class="flex-1 border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
          <div v-if="newProduct.image_url" class="mt-3 flex items-center gap-3">
            <img
              :src="resolveImageUrl(newProduct.image_url)"
              alt="Прев'ю"
              class="w-20 h-20 object-cover rounded-lg border border-gray-200"
            />
            <button
              type="button"
              @click="clearImage"
              class="text-xs text-red-600 hover:underline"
            >
              Прибрати фото
            </button>
          </div>
        </div>
      </div>

      <button
        @click="addProduct"
        :disabled="isSubmitting || isUploading"
        class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition-colors disabled:bg-blue-300"
      >
        {{ isSubmitting ? 'Збереження...' : 'Зберегти товар' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import api from '@/axios'
import { resolveImageUrl } from '@/utils/media'
import { useToast } from '@/composables/useToast'

interface Category {
  id: number
  title: string
}

defineProps<{
  categories: Category[]
}>()

const emit = defineEmits(['productCreated'])
const { addToast } = useToast()

const fileInputRef = ref<HTMLInputElement | null>(null)
const isUploading = ref(false)
const isSubmitting = ref(false)

const newProduct = ref({
  title: '',
  category_id: null as number | null,
  body: '',
  oldPriceUah: null as number | null,
  priceUah: null as number | null,
  quantity: 1 as number | null,
  status: 'active',
  image_url: '',
})

async function handleFileUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  if (file.size > 5 * 1024 * 1024) {
    addToast('Максимальний розмір фото — 5 МБ', 'error')
    target.value = ''
    return
  }

  isUploading.value = true
  try {
    const response = await api.post('/admin/upload/products', file, {
      headers: { 'Content-Type': file.type || 'application/octet-stream' },
    })
    newProduct.value.image_url = response.data.data.image_url
    addToast('Фото успішно завантажено', 'success')
  } catch (err: any) {
    const msg = err.response?.data?.message || 'Не вдалося завантажити фото'
    addToast(msg, 'error')
  } finally {
    isUploading.value = false
  }
}

function clearImage() {
  newProduct.value.image_url = ''
  if (fileInputRef.value) fileInputRef.value.value = ''
}

async function addProduct() {
  if (!newProduct.value.title.trim()) {
    addToast('Введіть назву товару', 'error')
    return
  }
  if (!newProduct.value.category_id) {
    addToast('Оберіть категорію товару', 'error')
    return
  }
  if (!newProduct.value.body.trim()) {
    addToast('Введіть опис товару', 'error')
    return
  }
  if (newProduct.value.priceUah === null || newProduct.value.priceUah < 0) {
    addToast('Введіть коректну ціну товару', 'error')
    return
  }
  if (newProduct.value.quantity === null || newProduct.value.quantity < 0) {
    addToast('Введіть коректну кількість товару', 'error')
    return
  }

  isSubmitting.value = true
  try {
    const payload = {
      title: newProduct.value.title.trim(),
      category_id: newProduct.value.category_id,
      body: newProduct.value.body.trim(),
      old_price:
        newProduct.value.oldPriceUah !== null && newProduct.value.oldPriceUah > 0
          ? Math.round(newProduct.value.oldPriceUah * 100)
          : null,
      price: Math.round(newProduct.value.priceUah * 100),
      quantity: Math.floor(newProduct.value.quantity),
      status: newProduct.value.status,
      image_url: newProduct.value.image_url.trim() || null,
    }

    await api.post('/admin/products', payload)
    addToast('Товар успішно створено', 'success')
    newProduct.value = {
      title: '',
      category_id: null,
      body: '',
      oldPriceUah: null,
      priceUah: null,
      quantity: 1,
      status: 'active',
      image_url: '',
    }
    if (fileInputRef.value) fileInputRef.value.value = ''
    emit('productCreated')
  } catch (err: any) {
    const msg = err.response?.data?.message || 'Помилка при створенні товару'
    addToast(msg, 'error')
  } finally {
    isSubmitting.value = false
  }
}
</script>
