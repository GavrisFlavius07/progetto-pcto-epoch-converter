<script setup>
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap } from 'gsap'

const epoch = ref('')
const dateInput = ref('')
const currentEpoch = ref('')
const { t, locale } = useI18n()


onMounted(() => {
  currentEpoch.value = Math.floor(Date.now() / 1000)
  setInterval(() => {
    currentEpoch.value = Math.floor(Date.now() / 1000)
  }, 1000),

    gsap.from('.card-container', {
      y: 50,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out'
    })
})


const toggleLanguage = () => {
  locale.value = locale.value === 'it' ? 'en' : 'it'
}

const convertEpochToDate = (timestamp) => {
  const ts = Number(timestamp)
  if (!ts || ts < 0 || isNaN(ts)) return t('error1')
  const date = new Date(ts * 1000)
  return date.toLocaleString(locale.value === 'en' ? 'en-US' : 'it-IT', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
}

const convertDateToEpoch = (dateString) => {
  if (!dateString) return t('error2')
  const date = new Date(dateString)
  return Math.floor(date.getTime() / 1000)
}
</script>
<template>
  <div class="absolute top-4 right-4 z-50">
    <LanguageToggle />
  </div>
  <div
    class="min-h-screen bg-gradient-to-br from-[#0b0f2b] via-[#15193f] to-[#1e245b] text-white px-4 py-12 flex flex-col items-center justify-center">
    <div
      class="card-container max-w-4xl w-full bg-[#1f2235] rounded-2xl shadow-2xl border border-[#2f3250] p-10 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] transition">
      <header class="flex flex-row justify-between items-center mb-10 gap-4">
        <h1 class="text-lg sm:text-4xl font-extrabold text-indigo-100 select-none">
          {{ $t('title') }}
        </h1>
        <LanguageToggle />
      </header>

      <p class="text-center text-indigo-100 text-lg mb-10 select-text">
        {{ $t('currentTimestamp') }}:
        <span class="font-mono font-semibold text-indigo-400">{{ currentEpoch }}</span>
      </p>

      <section class="mb-14">
        <h2 class="text-lg sm:text-3xl font-semibold mb-6 border-b border-indigo-600 pb-2 text-indigo-100">
          {{ $t('epochToDate') }}
        </h2>
        <div class="mb-4 w-full max-w-lg">
          <label class="block text-indigo-200 text-sm font-bold mb-2">
            {{ $t('enterTimestamp') }}
          </label>
          <input type="number" v-model="epoch" :placeholder="$t('timestampPlaceholder')"
            class="border rounded w-full py-2 px-3 text-indigo-200 placeholder-indigo-400 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-transparent" />
          <p v-if="epoch" class="mt-2 text-indigo-300">
            {{ $t('convertedDate') }} {{ convertEpochToDate(epoch) }}
          </p>
        </div>
      </section>

      <section>
        <h2 class="text-lg sm:text-3xl font-semibold mb-6 border-b border-indigo-600 pb-2 text-indigo-100">
          {{ $t('dateToEpoch') }}
        </h2>
        <div class="mb-4 w-full max-w-lg">
          <label class="block text-indigo-200 text-sm font-bold mb-2">
            {{ $t('enterDate') }}
          </label>
          <input type="datetime-local" v-model="dateInput"
            class="border rounded w-full py-2 px-3 text-indigo-200 placeholder-indigo-400 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-transparent" />
          <p v-if="dateInput" class="mt-2 text-indigo-300">
            {{ $t('convertedTimestamp') }} {{ convertDateToEpoch(dateInput) }}
          </p>
        </div>
      </section>

      <footer class="mt-10 text-center text-sm text-indigo-400">
        <NuxtLink to="/users" class="hover:underline hover:text-white transition">
          {{ $t('goToUserList') }}
        </NuxtLink>
      </footer>
    </div>
  </div>
</template>
