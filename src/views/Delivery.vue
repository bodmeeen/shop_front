<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
      <div>
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Умови замовлення</span>
        <h1 class="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">Доставка та оплата</h1>
        <p class="text-slate-600 mt-3 leading-relaxed">
          Ми доставляємо замовлення по всій території України (крім тимчасово окупованих територій).
          Замовлення, оформлені до 15:00 у робочі дні, зазвичай відправляються того ж дня.
        </p>
      </div>

      <!-- Способи доставки -->
      <section class="space-y-4">
        <h2 class="text-xl font-bold text-slate-900">Способи доставки</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div class="rounded-2xl border border-slate-200 p-5">
            <h3 class="font-bold text-slate-900 mb-2">Нова Пошта</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Доставка у відділення або поштомат по Україні. Термін доставки — 1–3 робочих дні. Вартість — за тарифами перевізника.
            </p>
          </div>
          <div class="rounded-2xl border border-slate-200 p-5">
            <h3 class="font-bold text-slate-900 mb-2">Укрпошта</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Доставка у відділення Укрпошта Стандарт або Експрес. Термін доставки — 2–5 робочих днів. Вартість — за тарифами перевізника.
            </p>
          </div>
          <div class="rounded-2xl border border-slate-200 p-5">
            <h3 class="font-bold text-slate-900 mb-2">Самовивіз</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Безкоштовний самовивіз у {{ storeConfig.city }} за попередньою домовленістю з менеджером після підтвердження замовлення.
            </p>
          </div>
        </div>
      </section>

      <!-- Способи оплати -->
      <section class="space-y-4 pt-4 border-t border-slate-100">
        <h2 class="text-xl font-bold text-slate-900">Способи оплати</h2>
        <div class="space-y-3">
          <div class="rounded-2xl bg-slate-50 border border-slate-100 p-5">
            <h3 class="font-bold text-slate-900 mb-1">Післяплата (оплата при отриманні)</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Ви оглядаєте посилку у відділенні Нової Пошти або Укрпошти та оплачуєте її готівкою чи карткою.
              Зверніть увагу: поштовий оператор стягує додаткову комісію за переказ коштів згідно зі своїми тарифами.
            </p>
          </div>
          <div class="rounded-2xl bg-slate-50 border border-slate-100 p-5">
            <h3 class="font-bold text-slate-900 mb-1">Оплата за реквізитами (IBAN / ФОП)</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Після підтвердження наявності товару менеджер надішле вам офіційні реквізити IBAN для оплати через Приват24, Monobank або інший банк. При повній передоплаті ви не сплачуєте комісію пошти за післяплату.
            </p>
          </div>
        </div>
      </section>

      <div class="rounded-2xl bg-blue-50 border border-blue-100 p-5 text-sm text-blue-900">
        <strong>Важливо:</strong> завжди перевіряйте цілісність пакування та комплектацію товару безпосередньо у відділенні пошти. У разі пошкодження складіть акт разом із працівником пошти та одразу зв’яжіться з нами.
      </div>

      <div class="flex flex-wrap gap-3">
        <router-link to="/" class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 text-sm transition-colors">
          До каталогу
        </router-link>
        <router-link to="/returns" class="rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-6 py-2.5 text-sm transition-colors">
          Умови обміну та повернення
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeConfig } from '@/config/store'
</script>
