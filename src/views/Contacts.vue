<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
      <div>
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Зворотний зв’язок</span>
        <h1 class="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">Контакти</h1>
        <p class="text-slate-600 mt-3 leading-relaxed">
          Маєте запитання щодо товару, доставки чи оформленого замовлення? Напишіть або зателефонуйте нам — ми радо допоможемо з вибором.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <a
          :href="`tel:${storeConfig.phoneHref}`"
          class="rounded-2xl border border-slate-200 p-5 hover:border-blue-400 hover:bg-blue-50/40 transition-colors block"
        >
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Телефон</div>
          <div class="text-xl font-bold text-slate-900">{{ storeConfig.phoneDisplay }}</div>
          <div class="text-xs text-slate-500 mt-1">{{ storeConfig.workingHours }}</div>
        </a>

        <a
          :href="`mailto:${storeConfig.email}`"
          class="rounded-2xl border border-slate-200 p-5 hover:border-blue-400 hover:bg-blue-50/40 transition-colors block"
        >
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Електронна пошта</div>
          <div class="text-xl font-bold text-slate-900 break-all">{{ storeConfig.email }}</div>
          <div class="text-xs text-slate-500 mt-1">Для запитань, співпраці та звернень щодо повернень</div>
        </a>

        <a
          :href="storeConfig.telegramUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-2xl border border-slate-200 p-5 hover:border-blue-400 hover:bg-blue-50/40 transition-colors block"
        >
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Telegram</div>
          <div class="text-lg font-bold text-blue-600">{{ storeConfig.telegramHandle }}</div>
          <div class="text-xs text-slate-500 mt-1">Швидка відповідь менеджера та додаткові фото</div>
        </a>

        <a
          :href="storeConfig.instagramUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="rounded-2xl border border-slate-200 p-5 hover:border-blue-400 hover:bg-blue-50/40 transition-colors block"
        >
          <div class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">Instagram</div>
          <div class="text-lg font-bold text-pink-600">{{ storeConfig.instagramHandle }}</div>
          <div class="text-xs text-slate-500 mt-1">Новинки, відеоогляди та акції</div>
        </a>
      </div>

      <div class="rounded-2xl bg-slate-50 border border-slate-100 p-5 text-sm text-slate-700 space-y-1">
        <p><span class="font-semibold">Місто відправки / самовивозу:</span> {{ storeConfig.city }}</p>
        <p><span class="font-semibold">Графік обробки замовлень:</span> {{ storeConfig.workingHours }}</p>
        <p><span class="font-semibold">Продавець:</span> {{ storeConfig.legalName }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeConfig } from '@/config/store'
</script>
