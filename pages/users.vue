<script setup>
import { ref, onMounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'
import { gsap } from 'gsap'
import LanguageToggle from '@/components/LanguageToggle.vue'
import UserCard from '@/components/UserCard.vue'


const { t } = useI18n()
const users = ref([])
const isLoading = ref(true)
const error = ref(null)
const userList = ref(null)
const container = ref(null)
const title = ref(null)

definePageMeta({
  layout: false  
})

onMounted(async () => {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!response.ok) throw new Error(t('error'))
    users.value = await response.json()
  } catch (err) {
    error.value = err.message
  } finally {
    isLoading.value = false

    await nextTick()

    if (container.value && title.value && userList.value) {
      const cards = userList.value.querySelectorAll('.user-card')

      const tl = gsap.timeline()

      tl.to(container.value, { opacity: 1, duration: 0.5 })
        .to(title.value, { y: 0, opacity: 1, duration: 0.5 }, '-=0.3')
        .to(cards, {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power2.out',
        }, '-=0.4')
    }
  }
})
</script>

<template>
<div class="fixed top-4 right-4 z-50">
      <LanguageToggle />
    </div>
  <div class=" bg-gradient-to-br from-[#0b0f2b] via-[#15193f] to-[#1e245b]">
    <div ref="container"
      class="card-container min-h-screen bg-gradient-to-br from-[#0b0f2b] via-[#15193f] to-[#1e245b] text-white py-10 px-4 opacity-0 flex flex-col items-center">
      <h1 ref="title"
        class="text-4xl font-extrabold text-center text-indigo-300 mb-10 tracking-tight drop-shadow-sm opacity-0 translate-y-5">
        {{ $t('userListTitle') }}
      </h1>

      <div v-if="isLoading" class="text-center text-indigo-200 text-lg">
        {{ $t('loading') }}
      </div>
      <div v-else-if="error" class="text-center text-red-400 text-lg font-medium">
        {{ $t('error') }} {{ error }}
      </div>

      <div v-else ref="userList" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <UserCard v-for="user in users" :key="user.id" :user="user" />
      </div>
    </div>
  </div>
  <footer class="pt-5 pb-5 text-center text-sm text-indigo-400 bg-[#1f2235]" >
        <NuxtLink to="/" class="hover:underline hover:text-white transition" >
          {{ $t('goToConverter') }}
        </NuxtLink>
    </footer>
</template>
