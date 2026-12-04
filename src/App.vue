<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    
    <header class="bg-slate-900 text-white shadow-soft border-b border-slate-800">
      <div class="max-w-7xl mx-auto px-3 sm:px-5 py-3 sm:py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <router-link to="/" class="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
          <div class="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg shadow-md flex items-center justify-center font-extrabold text-sm">
            {{ storeConfig.name.charAt(0) }}
          </div>
          <span class="text-lg sm:text-xl font-bold tracking-tight">{{ storeConfig.name }}</span>
        </router-link>

        <nav class="flex flex-wrap items-center justify-end gap-2 sm:gap-4 md:gap-6">
          <router-link to="/" class="text-slate-200 hover:text-white font-semibold text-sm sm:text-base">Вітрина</router-link>
          <router-link to="/cart" class="relative inline-flex items-center gap-1.5 text-slate-200 hover:text-white font-semibold text-sm sm:text-base">
            <span>Кошик</span>
            <span
              v-if="cartCount > 0"
              class="inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs font-bold text-white bg-blue-600 rounded-full"
            >
              {{ cartCount }}
            </span>
          </router-link>
          
          <div class="relative" ref="dropdownRef">
            <button 
              @click="toggleDropdown"
              class="flex items-center gap-1.5 text-slate-200 hover:text-white font-semibold focus:outline-none py-1 text-sm sm:text-base"
            >
              <span>Акаунт</span>
              <svg 
                :class="['w-4 h-4 transition-transform duration-200', isDropdownOpen ? 'rotate-180' : '']" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div v-if="isDropdownOpen" class="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-soft py-2 z-50 border border-slate-200 overflow-hidden">
              <router-link to="/profile" @click="closeDropdown" class="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50">
                Кабінет користувача
              </router-link>
              
              <template v-if="!isLoggedIn">
                <router-link to="/login" @click="closeDropdown" class="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50">
                  Вхід
                </router-link>
                <router-link to="/register" @click="closeDropdown" class="block px-4 py-2 text-sm text-slate-700 hover:bg-blue-50">
                  Реєстрація
                </router-link>
              </template>

              <template v-else>
                <div class="border-t border-slate-200 my-1"></div>
                <button @click="logout" class="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium">
                  Вийти
                </button>
              </template>
            </div>
          </div>

          <router-link 
            v-if="isAdminUser" 
            to="/admin" 
            class="text-emerald-400 hover:text-emerald-300 font-semibold text-sm sm:text-base"
          >
            Адмінка
          </router-link>
        </nav>
      </div>
    </header>

    <main class="flex-grow">  
      <router-view />
    </main>

    <footer class="bg-slate-900 text-slate-300 py-10 mt-auto border-t border-slate-800">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
          <div>
            <div class="text-lg font-bold text-white mb-2">{{ storeConfig.name }}</div>
            <p class="text-sm text-slate-400 leading-relaxed mb-3">
              {{ storeConfig.tagline }}.
            </p>
            <a :href="`tel:${storeConfig.phoneHref}`" class="text-sm font-semibold text-blue-400 hover:text-blue-300">
              {{ storeConfig.phoneDisplay }}
            </a>
            <p class="text-xs text-slate-500 mt-1">{{ storeConfig.workingHours }}</p>
          </div>

          <div>
            <div class="text-sm font-semibold text-white uppercase tracking-wider mb-3">Покупцям</div>
            <ul class="space-y-2 text-sm">
              <li><router-link to="/about_us" class="text-slate-300 hover:text-white transition-colors">Про нас</router-link></li>
              <li><router-link to="/delivery" class="text-slate-300 hover:text-white transition-colors">Доставка та оплата</router-link></li>
              <li><router-link to="/returns" class="text-slate-300 hover:text-white transition-colors">Обмін та повернення</router-link></li>
              <li><router-link to="/contact" class="text-slate-300 hover:text-white transition-colors">Контакти</router-link></li>
            </ul>
          </div>

          <div>
            <div class="text-sm font-semibold text-white uppercase tracking-wider mb-3">Правова інформація</div>
            <ul class="space-y-2 text-sm">
              <li><router-link to="/offer" class="text-slate-300 hover:text-white transition-colors">Договір публічної оферти</router-link></li>
              <li><router-link to="/privacy" class="text-slate-300 hover:text-white transition-colors">Політика конфіденційності</router-link></li>
            </ul>
          </div>
        </div>

        <p class="text-xs sm:text-sm text-slate-500 text-center pt-6">
          &copy; {{ new Date().getFullYear() }} {{ storeConfig.name }}. Всі права захищено.
        </p>
      </div>
    </footer>
  </div>
  <ToastContainer />
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import ToastContainer from './ToastContainer.vue';
import { useCart } from '@/composables/userCart';
import { storeConfig } from '@/config/store';

const router = useRouter();
const { cartCount } = useCart();

const isLoggedIn = ref(false);
const userRole = ref<string | null>(null);

// Перевірка, чи є поточний користувач адміном
const isAdminUser = computed(() => userRole.value === 'admin');

const syncAuthState = () => {
  isLoggedIn.value = !!localStorage.getItem('token');
  userRole.value = localStorage.getItem('userRole');
};

const isDropdownOpen = ref(false);
const dropdownRef = ref<HTMLElement | null>(null);

const toggleDropdown = () => {
  syncAuthState();
  isDropdownOpen.value = !isDropdownOpen.value;
};

const closeDropdown = () => {
  isDropdownOpen.value = false;
};

// Закрити випадаюче меню якщо клікнути поза його межами
const handleClickOutside = (event: MouseEvent) => {
  if (dropdownRef.value && !dropdownRef.value.contains(event.target as Node)) {
    closeDropdown();
  }
};

const logout = () => {
  if (confirm('Ви впевнені, що хочете вийти?')) {
    localStorage.removeItem('token');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    localStorage.removeItem('userId'); 
    window.dispatchEvent(new Event('auth-changed'));
    syncAuthState();
    closeDropdown(); 
    router.push('/'); 
  }
};

onMounted(() => {
  syncAuthState();
  document.addEventListener('click', handleClickOutside);
  window.addEventListener('storage', syncAuthState);
  window.addEventListener('auth-changed', syncAuthState);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
  window.removeEventListener('storage', syncAuthState);
  window.removeEventListener('auth-changed', syncAuthState);
});
</script>