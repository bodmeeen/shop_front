<template>
  <div class="mb-6">
    <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <h3 class="text-lg font-bold text-gray-800 mb-4">Додати категорію</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Назва категорії *</label>
          <input
            v-model="newCategory.title"
            placeholder="Напр. Плюшеві ведмедики"
            class="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Фото категорії</label>
          <input
            ref="fileInputRef"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            @change="handleFileUpload"
            :disabled="isUploading"
            class="w-full text-sm text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>

        <div class="md:col-span-2">
          <input
            v-model="newCategory.image_url"
            placeholder="Посилання на фото категорії (заповниться автоматично після завантаження)"
            class="w-full border border-gray-300 rounded p-2 text-sm focus:outline-none focus:border-blue-500"
          />
          <div v-if="newCategory.image_url" class="mt-3 flex items-center gap-3">
            <img
              :src="resolveImageUrl(newCategory.image_url)"
              alt="Прев'ю"
              class="w-20 h-14 object-cover rounded-lg border border-gray-200"
            />
            <button type="button" @click="clearImage" class="text-xs text-red-600 hover:underline">
              Прибрати фото
            </button>
          </div>
        </div>
      </div>

      <button
        @click="addCategory"
        :disabled="isSubmitting || isUploading"
        class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition-colors disabled:bg-blue-300"
      >
        {{ isSubmitting ? 'Збереження...' : 'Зберегти категорію' }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import api from '@/axios'
import { resolveImageUrl } from '@/utils/media'
import { useToast } from '@/composables/useToast'

const emit = defineEmits(['categoryCreated'])
const { addToast } = useToast()

const fileInputRef = ref<HTMLInputElement | null>(null)
const isUploading = ref(false)
const isSubmitting = ref(false)

const newCategory = ref({
  title: '',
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
    const response = await api.post('/admin/upload/categories', file, {
      headers: { 'Content-Type': file.type || 'application/octet-stream' },
    })
    newCategory.value.image_url = response.data.data.image_url
    addToast('Фото категорії завантажено', 'success')
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Не вдалося завантажити фото', 'error')
  } finally {
    isUploading.value = false
  }
}

function clearImage() {
  newCategory.value.image_url = ''
  if (fileInputRef.value) fileInputRef.value.value = ''
}

async function addCategory() {
  if (!newCategory.value.title.trim()) {
    addToast('Введіть назву категорії', 'error')
    return
  }

  isSubmitting.value = true
  try {
    await api.post('/admin/categories', {
      title: newCategory.value.title.trim(),
      image_url: newCategory.value.image_url.trim() || null,
    })
    addToast('Категорію успішно створено', 'success')
    newCategory.value = { title: '', image_url: '' }
    if (fileInputRef.value) fileInputRef.value.value = ''
    emit('categoryCreated')
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Помилка створення категорії', 'error')
  } finally {
    isSubmitting.value = false
  }
}
</script>
