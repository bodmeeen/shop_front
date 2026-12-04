<template>
    <div style="margin-bottom: 20px;">
      <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-200 mb-8">
        <h3 class="text-lg font-semibold mb-4">Додати користувача</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <input v-model="newUser.first_name" placeholder="Ім'я користувача" class="border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500" />
          <input v-model="newUser.last_name" placeholder="Прізвище користувача" class="border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500" />
          <select v-model="newUser.role" class="border border-gray-300 rounded p-2 bg-white focus:outline-none focus:border-blue-500">
            <option value="customer">customer</option>
            <option value="admin">admin</option>
          </select>
          <input v-model="newUser.email" type="email" placeholder="Електронна адреса" class="border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500" />
          <input v-model="newUser.password" type="password" placeholder="Пароль (мін. 6 символів)" class="border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500" />
          <input v-model="newUser.phone_number" placeholder="Номер телефону" class="border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500" />
        </div>
        
        <button @click="addUser" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded transition-colors">
          Зберегти
        </button>
      </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import api from '@/axios'

const emit = defineEmits(['userCreated'])

const newUser = ref({
    first_name: '',
    last_name: '',
    role: 'customer',
    email: '',
    password: '',
    phone_number: ''
})

async function addUser() {
    if (!newUser.value.first_name.trim()) {
      alert("Введіть ім'я користувача");
      return;
    }
    if (!newUser.value.email.trim()) {
      alert("Введіть електронну адресу");
      return;
    }
    if (newUser.value.password.length < 6) {
      alert("Пароль повинен містити щонайменше 6 символів");
      return;
    }
  try {
    const response = await api.post('/admin/users', newUser.value)

    if (response.status >= 200 && response.status < 300) {
      newUser.value = { first_name: '', last_name: '', role: 'customer', email: '', password: '', phone_number: '' }
      emit('userCreated')
    }
  } catch (err: any) {
      console.error("Помилка мережі: ", err)
      alert(err.response?.data?.message || "Не вдалося створити користувача")
  }
}
</script>