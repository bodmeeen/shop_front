<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
    <div class="p-4 bg-gray-50 border-b border-gray-200">
      <h1 class="text-lg font-bold text-gray-800">Таблиця категорій ({{ categories.length }})</h1>
    </div>

    <div class="overflow-x-auto">
      <table class="w-full text-left border-collapse text-sm">
        <thead>
          <tr class="bg-gray-100 text-gray-600 text-xs uppercase tracking-wider">
            <th class="p-3 border-b border-gray-200 font-semibold">ID</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Фото</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Назва категорії</th>
            <th class="p-3 border-b border-gray-200 font-semibold">Шлях до фото</th>
            <th class="p-3 border-b border-gray-200 font-semibold text-right">Дії</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="category in categories" :key="category.id" class="hover:bg-gray-50 transition-colors">
            <td class="p-3 text-gray-500">{{ category.id }}</td>
            <td class="p-3">
              <img
                :src="resolveImageUrl(category.image_url)"
                :alt="category.title"
                class="w-16 h-11 rounded-lg object-cover border border-gray-200 bg-gray-50"
              />
            </td>
            <td class="p-3 font-medium text-gray-900">{{ category.title }}</td>
            <td class="p-3 text-gray-500 text-xs">{{ category.image_url || '—' }}</td>
            <td class="p-3 text-right whitespace-nowrap">
              <div class="flex justify-end gap-2">
                <button
                  @click="openEditModal(category)"
                  class="bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-1.5 px-3 rounded text-xs transition-colors"
                >
                  Редагувати
                </button>
                <button
                  @click="deleteCategory(category)"
                  class="bg-red-500 hover:bg-red-600 text-white font-semibold py-1.5 px-3 rounded text-xs transition-colors"
                >
                  Видалити
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>

  <!-- Модалка редагування категорії -->
  <div v-if="editingCategory" class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
    <div class="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden">
      <div class="flex justify-between items-center p-5 border-b border-gray-200">
        <h3 class="text-lg font-bold text-gray-900">Редагування категорії #{{ editingCategory.id }}</h3>
        <button @click="closeEditModal" class="text-gray-400 hover:text-gray-600">
          <svg class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="p-6 space-y-4">
        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Назва категорії *</label>
          <input v-model="editForm.title" class="w-full border border-gray-300 rounded p-2" />
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-600 mb-1">Фото категорії</label>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            @change="handleEditFileUpload"
            :disabled="isUploading"
            class="w-full text-sm text-gray-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
          <input
            v-model="editForm.image_url"
            placeholder="URL зображення"
            class="w-full border border-gray-300 rounded p-2 text-sm mt-2"
          />
          <img
            v-if="editForm.image_url"
            :src="resolveImageUrl(editForm.image_url)"
            alt="Прев'ю"
            class="mt-3 w-28 h-20 object-cover rounded-lg border border-gray-200"
          />
        </div>
      </div>

      <div class="p-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
        <button @click="closeEditModal" class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg text-sm font-medium">
          Скасувати
        </button>
        <button
          @click="saveCategory"
          :disabled="isSaving || isUploading"
          class="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-semibold disabled:bg-blue-300"
        >
          {{ isSaving ? 'Збереження...' : 'Зберегти' }}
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

interface Category {
  id: number
  title: string
  image_url: string | null
}

defineProps<{
  categories: Category[]
}>()

const emit = defineEmits(['categoryUpdated', 'categoryDeleted'])
const { addToast } = useToast()

const editingCategory = ref<Category | null>(null)
const isSaving = ref(false)
const isUploading = ref(false)
const editForm = ref({
  title: '',
  image_url: '',
})

function openEditModal(category: Category) {
  editingCategory.value = category
  editForm.value = {
    title: category.title,
    image_url: category.image_url || '',
  }
}

function closeEditModal() {
  editingCategory.value = null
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

  isUploading.value = true
  try {
    const response = await api.post('/admin/upload/categories', file, {
      headers: { 'Content-Type': file.type || 'application/octet-stream' },
    })
    editForm.value.image_url = response.data.data.image_url
    addToast('Нове фото завантажено', 'success')
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Не вдалося завантажити фото', 'error')
  } finally {
    isUploading.value = false
  }
}

async function saveCategory() {
  if (!editingCategory.value) return
  if (!editForm.value.title.trim()) {
    addToast('Назва категорії не може бути порожньою', 'error')
    return
  }

  isSaving.value = true
  try {
    await api.put(`/admin/categories/${editingCategory.value.id}`, {
      title: editForm.value.title.trim(),
      image_url: editForm.value.image_url.trim(),
    })
    addToast('Категорію оновлено', 'success')
    closeEditModal()
    emit('categoryUpdated')
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Не вдалося оновити категорію', 'error')
  } finally {
    isSaving.value = false
  }
}

async function deleteCategory(category: Category) {
  if (!window.confirm(`Видалити категорію "${category.title}"?`)) return

  try {
    await api.delete(`/admin/categories/${category.id}`)
    addToast('Категорію видалено', 'info')
    emit('categoryDeleted')
  } catch (err: any) {
    addToast(err.response?.data?.message || 'Не вдалося видалити категорію', 'error')
  }
}
</script>
