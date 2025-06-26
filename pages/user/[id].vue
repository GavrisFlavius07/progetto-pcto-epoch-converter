<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { gsap } from 'gsap'
import LanguageToggle from '@/components/LanguageToggle.vue'

const { t } = useI18n()
const route = useRoute()
const userId = route.params.id

const user = ref(null)
const isLoading = ref(true)
const error = ref(null)
const userCard = ref(null)

onMounted(async () => {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
    if (!res.ok) throw new Error(t('errorUserNotFound') || 'Utente non trovato')
    user.value = await res.json()
  } catch (err) {
    error.value = err.message
  } finally {
    isLoading.value = false
    setTimeout(() => {
      if (userCard.value) {
        gsap.from(userCard.value, {
          opacity: 0,
          y: 60,
          duration: 0.7,
          ease: 'power3.out'
        })
      }
    }, 0)
  }
})
</script>

<template>
  <div class="absolute top-4 right-4 z-50">
      <LanguageToggle />
    </div>
  <div
    class="min-h-screen bg-gradient-to-br from-[#0b0f2b] via-[#15193f] to-[#1e245b] text-white p-6 flex flex-col items-center"
  >
    <NuxtLink
      to="/users"
      class="text-indigo-300 hover:text-white hover:underline mb-8 text-sm sm:text-base font-medium transition"
    >
      {{ $t('backToUserList') }}
    </NuxtLink>

    <div v-if="isLoading" class="text-indigo-200 text-center text-lg font-medium">
      {{ $t('loading') }}
    </div>
    <div v-else-if="error" class="text-red-400 text-center text-lg font-medium">
      {{ $t('error') }} {{ error }}
    </div>

    <div
      v-else
      ref="userCard"
      class="w-full max-w-2xl bg-[#1f2235] rounded-2xl shadow-2xl border border-[#2f3250] overflow-hidden transition hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
    >
      <div class="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 p-6 text-white">
        <h1 class="text-3xl font-bold">{{ user.name }}</h1>
        <p class="text-sm opacity-90">Username: {{ user.username }}</p>
      </div>

      <div class="p-6 space-y-4 text-indigo-100 text-sm sm:text-base">
        <p><span class="font-semibold">{{ $t('email') }}: </span> {{ user.email }}</p>
        <p><span class="font-semibold">{{ $t('phone') }}: </span> {{ user.phone }}</p>
        <p>
          <span class="font-semibold">{{ $t('website') }}: </span>
          <a
            :href="`http://${user.website}`"
            target="_blank"
            class="text-indigo-300 hover:underline"
          >
            {{ user.website }}
          </a>
        </p>
        <p><span class="font-semibold">{{ $t('company') }}: </span> {{ user.company.name }}</p>
        <p>
          <span class="font-semibold">{{ $t('address') }}: </span>
          {{ user.address.street }}, {{ user.address.suite }},
          {{ user.address.city }} ({{ user.address.zipcode }})
        </p>
      </div>
    </div>
  </div>
</template>
