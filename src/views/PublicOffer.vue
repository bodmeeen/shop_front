<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
    <article class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
      <div>
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Юридична інформація</span>
        <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">Договір публічної оферти</h1>
      </div>

      <p>
        Цей договір є офіційною та публічною пропозицією Продавця — <strong>{{ storeConfig.legalName }}</strong>
        (РНОКПП/ЄДРПОУ: {{ storeConfig.edrpou }}, адреса: {{ storeConfig.legalAddress }}) укласти договір купівлі-продажу
        товарів дистанційним способом через інтернет-магазин <strong>{{ storeConfig.name }}</strong> відповідно до ст. 633, 641 Цивільного кодексу України.
      </p>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">1. Предмет договору</h2>
        <p>
          Продавець зобов’язується передати у власність Покупця товар, представлений на сайті інтернет-магазину, а Покупець зобов’язується оплатити та прийняти товар на умовах цього Договору.
        </p>
      </section>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">2. Оформлення замовлення та ціна</h2>
        <p>
          Покупець самостійно оформлює замовлення на сайті, зазначаючи коректні контактні дані, спосіб доставки та спосіб оплати.
          Ціни на товари вказані в національній валюті України — гривні (грн). Вартість доставки оплачується Покупцем окремо за тарифами обраної служби доставки, якщо інше не зазначено в умовах акції.
        </p>
      </section>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">3. Оплата та доставка</h2>
        <p>
          Оплата здійснюється одним із доступних на сайті способів (післяплата при отриманні або безготівковий переказ за реквізитами IBAN).
          Відправка товару здійснюється обраним перевізником (Нова Пошта, Укрпошта) або шляхом самовивозу після підтвердження замовлення.
        </p>
      </section>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">4. Повернення та обмін товару</h2>
        <p>
          Покупець має право на обмін або повернення товару належної якості протягом 14 календарних днів з моменту отримання відповідно до Закону України «Про захист прав споживачів».
          Детальні умови викладені на сторінці
          <router-link to="/returns" class="text-blue-600 hover:underline font-medium">«Обмін та повернення»</router-link>.
        </p>
      </section>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">5. Відповідальність та реквізити Продавця</h2>
        <p>
          Оформлюючи замовлення на сайті, Покупець підтверджує, що ознайомлений з умовами цієї Оферти та надає згоду на обробку персональних даних згідно з
          <router-link to="/privacy" class="text-blue-600 hover:underline font-medium">Політикою конфіденційності</router-link>.
        </p>
        <div class="rounded-xl bg-slate-50 border border-slate-100 p-4 text-sm space-y-1 mt-3">
          <p><strong>Продавець:</strong> {{ storeConfig.legalName }}</p>
          <p><strong>РНОКПП / ЄДРПОУ:</strong> {{ storeConfig.edrpou }}</p>
          <p><strong>Адреса:</strong> {{ storeConfig.legalAddress }}</p>
          <p><strong>Телефон:</strong> {{ storeConfig.phoneDisplay }}</p>
          <p><strong>Email:</strong> {{ storeConfig.email }}</p>
        </div>
      </section>
    </article>
  </div>
</template>

<script setup lang="ts">
import { storeConfig } from '@/config/store'
</script>
