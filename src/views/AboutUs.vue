<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
    <div class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
      <div>
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Про магазин</span>
        <h1 class="text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
          Ласкаво просимо до {{ storeConfig.name }}
        </h1>
        <p class="text-slate-600 mt-4 leading-relaxed text-base sm:text-lg">
          {{ storeConfig.name }} — це інтернет-магазин іграшок та подарунків, де кожну позицію ми відбираємо вручну.
          Наша мета — щоб ви могли швидко обрати безпечну, якісну та приємну на дотик іграшку для дитини чи близької людини без зайвих сумнівів.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="rounded-2xl bg-slate-50 border border-slate-100 p-5">
          <h2 class="font-bold text-slate-900 mb-1.5">Перевірена якість</h2>
          <p class="text-sm text-slate-600 leading-relaxed">
            Працюємо лише з гіпоалергенними та безпечними матеріалами. Перед відправкою кожен товар проходить візуальний огляд.
          </p>
        </div>
        <div class="rounded-2xl bg-slate-50 border border-slate-100 p-5">
          <h2 class="font-bold text-slate-900 mb-1.5">Швидка відправка</h2>
          <p class="text-sm text-slate-600 leading-relaxed">
            Усі товари, позначені як «В наявності», фізично знаходяться на нашому складі та відправляються впродовж 1–2 робочих днів.
          </p>
        </div>
        <div class="rounded-2xl bg-slate-50 border border-slate-100 p-5">
          <h2 class="font-bold text-slate-900 mb-1.5">Охайне пакування</h2>
          <p class="text-sm text-slate-600 leading-relaxed">
            Надійно пакуємо замовлення, щоб іграшка або коробка конструктора приїхала в ідеальному стані — одразу готовою до вручення.
          </p>
        </div>
        <div class="rounded-2xl bg-slate-50 border border-slate-100 p-5">
          <h2 class="font-bold text-slate-900 mb-1.5">Чесний сервіс</h2>
          <p class="text-sm text-slate-600 leading-relaxed">
            Оплата при отриманні або за реквізитами, а також простий обмін та повернення протягом 14 днів згідно із законодавством України.
          </p>
        </div>
      </div>

      <div class="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
        <div class="text-sm text-slate-600">
          Залишились питання? Зв’яжіться з нами за номером
          <a :href="`tel:${storeConfig.phoneHref}`" class="font-semibold text-blue-600 hover:underline">
            {{ storeConfig.phoneDisplay }}
          </a>
        </div>
        <router-link
          to="/"
          class="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2.5 text-sm transition-colors"
        >
          Перейти до каталогу
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeConfig } from '@/config/store'
</script>
