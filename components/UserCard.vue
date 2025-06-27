<script setup>
defineProps({
  user: Object
})
</script>

<template>
  <NuxtLink
    class="user-card user-item bg-[#1f2235] text-white rounded-3xl border border-[#2f3250] shadow-md hover:shadow-xl transition-all duration-200 transform hover:scale-105 px-6 py-5 flex flex-col gap-2 opacity-0 translate-y-10"
    :to="`/user/${user.id}`"
  >
    <div class="flex items-center gap-3 mb-3">
      <div
        class="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold text-sm shadow"
      >
        {{ user.name.charAt(0) }}
      </div>
      <h2 class="text-lg font-semibold text-indigo-300 truncate">{{ user.name }}</h2>
    </div>
    <p class="text-sm text-indigo-200">
      <span class="font-medium">{{ $t('email') }}: </span> {{ user.email }}
    </p>
    <p class="text-sm text-indigo-200">
      <span class="font-medium">{{ $t('phone') }}: </span> {{ user.phone }}
    </p>
    <p class="text-sm text-indigo-200">
      <span class="font-medium">{{ $t('city') }}: </span> {{ user.address.city }}
    </p>
  </NuxtLink>
</template>
