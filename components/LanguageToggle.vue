<script setup>
import { useI18n } from 'vue-i18n'

const { locale } = useI18n()

const toggleLanguage = () => {
  locale.value = locale.value === 'it' ? 'en' : 'it'
}
</script>

<template>
  <button
    @click="toggleLanguage"
    class="px-3 py-1 sm:px-5 sm:py-2 border border-indigo-500 rounded-lg text-indigo-400 hover:bg-indigo-600 hover:text-white transition"
  >
    {{ locale === 'it' ? 'EN' : 'IT' }}
  </button>
</template>
