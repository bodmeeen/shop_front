<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
    <article class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
      <div>
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Гарантії покупця</span>
        <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">Обмін та повернення товару</h1>
      </div>

      <p>
        Відповідно до Закону України «Про захист прав споживачів», ви можете обміняти або повернути придбаний товар належної якості протягом <strong>14 календарних днів</strong> з моменту його отримання.
      </p>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">Умови повернення товару належної якості</h2>
        <ul class="list-disc pl-5 space-y-1">
          <li>Товар не був у використанні та не має слідів експлуатації, забруднень чи пошкоджень;</li>
          <li>Збережено товарний вигляд, оригінальне пакування, пломби та ярлики;</li>
          <li>Збережено підтвердження покупки (номер замовлення / накладна пошти).</li>
        </ul>
      </section>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">Товар неналежної якості або помилка комплектації</h2>
        <p>
          Якщо ви виявили виробничий брак або отримали не той товар, усі витрати на зворотну доставку та обмін бере на себе інтернет-магазин <strong>{{ storeConfig.name }}</strong>.
        </p>
      </section>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">Як оформити повернення</h2>
        <ol class="list-decimal pl-5 space-y-1">
          <li>Зв’яжіться з нами за телефоном <a :href="`tel:${storeConfig.phoneHref}`" class="text-blue-600 hover:underline font-medium">{{ storeConfig.phoneDisplay }}</a> або на пошту <a :href="`mailto:${storeConfig.email}`" class="text-blue-600 hover:underline font-medium">{{ storeConfig.email }}</a> та вкажіть номер замовлення.</li>
          <li>Менеджер повідомить дані для зворотної відправки товару.</li>
          <li>Після отримання та перевірки товару ми повернемо кошти на вашу банківську картку або рахунок протягом 3–5 робочих днів (або надішлемо товар на заміну).</li>
        </ol>
      </section>

      <p class="text-xs text-slate-500 pt-2 border-t border-slate-100">
        Зверніть увагу: відповідно до Постанови КМУ №172, окремі категорії дитячих м’яких та гумових надувних іграшок можуть підпадати під обмеження повернення, проте ми завжди йдемо назустріч клієнтам, якщо збережено неушкоджене заводське пакування та товарний вигляд.
      </p>
    </article>
  </div>
</template>

<script setup lang="ts">
import { storeConfig } from '@/config/store'
</script>
