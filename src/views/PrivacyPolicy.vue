<template>
  <div class="max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
    <article class="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
      <div>
        <span class="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Захист даних</span>
        <h1 class="text-2xl sm:text-3xl font-bold text-slate-900 mt-2">Політика конфіденційності</h1>
      </div>

      <p>
        Інтернет-магазин <strong>{{ storeConfig.name }}</strong> поважає право кожного користувача на приватність і обробляє персональні дані відповідно до Закону України «Про захист персональних даних».
      </p>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">1. Які дані ми збираємо</h2>
        <p>
          Під час реєстрації або оформлення замовлення ми можемо збирати ваше ім’я, прізвище, номер телефону, електронну пошту та дані для доставки (місто, відділення пошти чи адресу).
        </p>
      </section>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">2. Мета обробки даних</h2>
        <ul class="list-disc pl-5 space-y-1">
          <li>Оформлення, підтвердження та доставка ваших замовлень;</li>
          <li>Зв’язок із вами для уточнення деталей замовлення або вирішення питань повернення;</li>
          <li>Надання доступу до особистого кабінету та історії покупок.</li>
        </ul>
      </section>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">3. Передача даних третім особам</h2>
        <p>
          Ми не продаємо та не передаємо ваші персональні дані стороннім особам, за винятком служб доставки (Нова Пошта, Укрпошта) та платіжних сервісів виключно в обсязі, необхідному для виконання вашого замовлення, або у випадках, передбачених законодавством України.
        </p>
      </section>

      <section class="space-y-2">
        <h2 class="text-lg font-bold text-slate-900">4. Зберігання та видалення даних</h2>
        <p>
          Паролі користувачів зберігаються у зашифрованому (хешованому) вигляді. Ви можете у будь-який момент оновити свої дані в особистому кабінеті або звернутися на
          <a :href="`mailto:${storeConfig.email}`" class="text-blue-600 hover:underline font-medium">{{ storeConfig.email }}</a>
          із запитом на видалення вашого облікового запису та персональних даних.
        </p>
      </section>
    </article>
  </div>
</template>

<script setup lang="ts">
import { storeConfig } from '@/config/store'
</script>
