<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-discord-darkest dark:via-discord-darker dark:to-discord-dark relative overflow-hidden transition-colors duration-500">
    <!-- Background -->
    <div class="absolute inset-0 opacity-20 dark:opacity-10">
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 2px 2px, rgba(88,101,242,0.15) 1px, transparent 0); background-size: 50px 50px;"></div>
    </div>

    <div class="relative z-10 container mx-auto px-4 pt-32 pb-16 max-w-5xl">
      <!-- Back Button -->
      <NuxtLink
        to="/projects"
        class="inline-flex items-center gap-2 text-sm font-medium text-gray-600 dark:text-gray-400 hover:text-discord-blurple dark:hover:text-discord-blurple mb-8 transition-colors"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
        </svg>
        Projelere Dön
      </NuxtLink>

      <!-- Project Header -->
      <div class="text-center mb-12 animate-fade-in">
        <div class="inline-flex items-center justify-center mb-6">
          <div class="w-20 h-20 bg-gradient-to-br from-discord-blurple to-purple-600 rounded-2xl flex items-center justify-center shadow-glow">
            <svg class="w-11 h-11 text-white" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
          </div>
        </div>

        <h1 class="text-4xl md:text-5xl font-black mb-4">
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-discord-blurple via-purple-500 to-discord-fuchsia">
            Discord Lookup
          </span>
        </h1>
        
        <p class="text-lg text-gray-600 dark:text-gray-400 mb-6">
          Discord kullanıcı bilgilerini anında sorgulama aracı
        </p>

        <!-- Action Buttons -->
        <div class="flex items-center justify-center gap-4">
          <NuxtLink
            to="/"
            class="px-6 py-3 rounded-xl bg-gradient-to-r from-discord-blurple to-purple-600 text-white font-semibold hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-glow"
          >
            Uygulamayı Aç
          </NuxtLink>
          <a
            href="https://github.com/burakbehlull/discord-lookup"
            target="_blank"
            class="px-6 py-3 rounded-xl bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white font-semibold hover:scale-105 transition-all duration-200 flex items-center gap-2"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
            </svg>
            GitHub
          </a>
        </div>
      </div>

      <!-- Project Details -->
      <div class="space-y-6">
        <!-- Features -->
        <div class="rounded-3xl backdrop-blur-xl bg-white/50 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700/50 p-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Özellikler</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-discord-blurple/10 flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-discord-blurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Kullanıcı Bilgileri</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400">Avatar, banner, kullanıcı adı ve daha fazlası</p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-discord-blurple/10 flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-discord-blurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Rozetler</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400">Early Supporter, Nitro, Server Booster ve diğerleri</p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-discord-blurple/10 flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-discord-blurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Ortak Sunucular</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400">Kullanıcıyla ortak olduğunuz sunucuları görün</p>
              </div>
            </div>

            <div class="flex items-start gap-3">
              <div class="w-10 h-10 rounded-lg bg-discord-blurple/10 flex items-center justify-center flex-shrink-0">
                <svg class="w-5 h-5 text-discord-blurple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                </svg>
              </div>
              <div>
                <h3 class="font-semibold text-gray-900 dark:text-white mb-1">Modern Arayüz</h3>
                <p class="text-sm text-gray-600 dark:text-gray-400">Glassmorphism efektleri ve smooth animasyonlar</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Tech Stack -->
        <div class="rounded-3xl backdrop-blur-xl bg-white/50 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700/50 p-8">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">Teknolojiler</h2>
          <div class="flex flex-wrap gap-3">
            <span class="px-4 py-2 rounded-xl bg-gradient-to-br from-discord-blurple/10 to-purple-500/10 border border-discord-blurple/20 text-sm font-semibold text-discord-blurple">
              Nuxt 3
            </span>
            <span class="px-4 py-2 rounded-xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/20 text-sm font-semibold text-green-600 dark:text-green-400">
              Vue 3
            </span>
            <span class="px-4 py-2 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 text-sm font-semibold text-blue-600 dark:text-blue-400">
              TypeScript
            </span>
            <span class="px-4 py-2 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 text-sm font-semibold text-purple-600 dark:text-purple-400">
              Tailwind CSS
            </span>
            <span class="px-4 py-2 rounded-xl bg-gradient-to-br from-discord-blurple/10 to-purple-500/10 border border-discord-blurple/20 text-sm font-semibold text-discord-blurple">
              Discord API
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
useHead({
  title: 'Discord Lookup - Projelerimiz',
  meta: [
    { name: 'description', content: 'Discord kullanıcı bilgilerini anında sorgulama aracı' }
  ]
})
</script>
