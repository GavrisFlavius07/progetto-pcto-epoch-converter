<template>
  <div>
    <div class="fixed top-4 right-4 z-50">
      <LanguageToggle />
    </div>
    <main>
      <slot />
    </main>
    <footer class="pt-5 pb-5 text-center text-sm text-indigo-400 bg-[#1f2235]" >
        <NuxtLink to="/users" class="hover:underline hover:text-white transition" >
          {{ $t('goToUserList') }}
        </NuxtLink>
    </footer>
  </div>
</template>

