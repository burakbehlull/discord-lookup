<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-discord-darkest dark:via-discord-darker dark:to-discord-dark relative overflow-hidden transition-colors duration-500">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-20 dark:opacity-10">
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 2px 2px, rgba(88,101,242,0.15) 1px, transparent 0); background-size: 50px 50px;"></div>
    </div>

    <!-- Floating Orbs -->
    <div class="absolute top-20 left-10 w-72 h-72 bg-discord-blurple/20 rounded-full blur-3xl animate-float"></div>
    <div class="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style="animation-delay: 2s;"></div>

    <div class="relative z-10 container mx-auto px-4 pt-32 pb-16">
      <!-- Header -->
      <div class="text-center mb-16 animate-fade-in">
        <h1 class="text-5xl md:text-6xl font-black mb-6">
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-discord-blurple via-purple-500 to-discord-fuchsia animate-gradient">
            Projelerimiz
          </span>
        </h1>
        <p class="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Geliştirdiğimiz modern web uygulamalarını keşfedin
        </p>
      </div>

      <!-- Projects Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto animate-slide-up">
        <!-- Discord Lookup Project Card -->
        <NuxtLink
          to="/"
          class="group relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/50 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700/50 hover:border-discord-blurple/50 transition-all duration-300 hover:scale-105 hover:shadow-glow-lg"
        >
          <!-- Project Icon/Image -->
          <div class="relative h-48 bg-gradient-to-br from-discord-blurple/20 to-purple-500/20 flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(88,101,242,0.3),transparent_70%)]"></div>
            <svg class="w-20 h-20 text-discord-blurple relative z-10 group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
            </svg>
            
            <!-- Active Badge -->
            <div class="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500/20 backdrop-blur-sm border border-green-500/30">
              <span class="text-xs font-semibold text-green-600 dark:text-green-400">Active</span>
            </div>
          </div>

          <!-- Project Info -->
          <div class="p-6">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-discord-blurple transition-colors">
              Discord Lookup
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              Discord kullanıcı bilgilerini anında sorgulama aracı. Modern UI, rozetler, sunucu bilgileri.
            </p>
            
            <!-- Tags -->
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 rounded-lg bg-discord-blurple/10 text-xs font-medium text-discord-blurple">
                Nuxt 3
              </span>
              <span class="px-2 py-1 rounded-lg bg-purple-500/10 text-xs font-medium text-purple-600 dark:text-purple-400">
                Discord API
              </span>
            </div>

            <!-- CTA -->
            <div class="flex items-center gap-2 text-sm font-medium text-discord-blurple group-hover:gap-3 transition-all">
              <span>View Project</span>
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </NuxtLink>

        <!-- Syncord -->
        <a
          href="https://syncord.pro"
          target="_blank"
          rel="noopener noreferrer"
          class="group relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/50 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:scale-105 hover:shadow-glow-lg"
        >
          <div class="relative h-48 bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.3),transparent_70%)]"></div>
            <span class="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-300">🎮</span>
            
            <div class="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500/20 backdrop-blur-sm border border-green-500/30">
              <span class="text-xs font-semibold text-green-600 dark:text-green-400">Active</span>
            </div>
            
            <!-- External link icon -->
            <div class="absolute top-4 left-4 w-8 h-8 rounded-lg bg-white/90 dark:bg-gray-900/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg class="w-4 h-4 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </div>
          </div>

          <div class="p-6">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 transition-colors">
              Syncord
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              40+ built-in plugins, a security-first core and a light footprint. Install once and keep using Discord.
            </p>
            
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 rounded-lg bg-purple-500/10 text-xs font-medium text-purple-600 dark:text-purple-400">
                Discord Mod
              </span>
              <span class="px-2 py-1 rounded-lg bg-pink-500/10 text-xs font-medium text-pink-600 dark:text-pink-400">
                Plugins
              </span>
            </div>

            <div class="flex items-center gap-2 text-sm font-medium text-purple-600 group-hover:gap-3 transition-all">
              <span>Visit Site</span>
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </a>

        <!-- Discord NextGen -->
        <a
          href="https://discord-nextgen.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          class="group relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/50 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 hover:scale-105 hover:shadow-glow-lg"
        >
          <div class="relative h-48 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.3),transparent_70%)]"></div>
            <span class="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-300">🤖</span>
            
            <div class="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500/20 backdrop-blur-sm border border-green-500/30">
              <span class="text-xs font-semibold text-green-600 dark:text-green-400">Active</span>
            </div>
            
            <div class="absolute top-4 left-4 w-8 h-8 rounded-lg bg-white/90 dark:bg-gray-900/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg class="w-4 h-4 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </div>
          </div>

          <div class="p-6">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 transition-colors">
              Discord NextGen
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              A simple, fast and modular Discord bot framework with modern ESM and CommonJS support.
            </p>
            
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 rounded-lg bg-blue-500/10 text-xs font-medium text-blue-600 dark:text-blue-400">
                Framework
              </span>
              <span class="px-2 py-1 rounded-lg bg-cyan-500/10 text-xs font-medium text-cyan-600 dark:text-cyan-400">
                ESM
              </span>
            </div>

            <div class="flex items-center gap-2 text-sm font-medium text-blue-600 group-hover:gap-3 transition-all">
              <span>Visit Site</span>
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </a>

        <!-- Public Bot -->
        <a
          href="https://miguelitybot.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          class="group relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/50 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700/50 hover:border-green-500/50 transition-all duration-300 hover:scale-105 hover:shadow-glow-lg"
        >
          <div class="relative h-48 bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,197,94,0.3),transparent_70%)]"></div>
            <span class="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-300">🛡️</span>
            
            <div class="absolute top-4 right-4 px-3 py-1 rounded-full bg-green-500/20 backdrop-blur-sm border border-green-500/30">
              <span class="text-xs font-semibold text-green-600 dark:text-green-400">Active</span>
            </div>
            
            <div class="absolute top-4 left-4 w-8 h-8 rounded-lg bg-white/90 dark:bg-gray-900/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg class="w-4 h-4 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </div>
          </div>

          <div class="p-6">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-600 transition-colors">
              Miguelity: Public Bot (Mod, Guard)
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              The most powerful bot ecosystem for your Discord server. Economy, games, and complete security.
            </p>
            
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 rounded-lg bg-green-500/10 text-xs font-medium text-green-600 dark:text-green-400">
                Moderation
              </span>
              <span class="px-2 py-1 rounded-lg bg-emerald-500/10 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                Security
              </span>
              <span class="px-2 py-1 rounded-lg bg-teal-500/10 text-xs font-medium text-teal-600 dark:text-teal-400">
                Economy
              </span>
            </div>

            <div class="flex items-center gap-2 text-sm font-medium text-green-600 group-hover:gap-3 transition-all">
              <span>Visit Site</span>
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </a>

        <!-- Discord Data Studio -->
        <a
          :href="ddsDownloadLink"
          target="_blank"
          rel="noopener noreferrer"
          class="group relative rounded-3xl overflow-hidden backdrop-blur-xl bg-white/50 dark:bg-gray-900/50 border border-gray-200/50 dark:border-gray-700/50 hover:border-indigo-500/50 transition-all duration-300 hover:scale-105 hover:shadow-glow-lg"
        >
          <div class="relative h-48 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center overflow-hidden">
            <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.3),transparent_70%)]"></div>
            <span class="text-7xl relative z-10 group-hover:scale-110 transition-transform duration-300">📊</span>
            
            <div class="absolute top-4 right-4 px-3 py-1 rounded-full bg-indigo-500/20 backdrop-blur-sm border border-indigo-500/30">
              <span class="text-xs font-semibold text-indigo-600 dark:text-indigo-400">Download</span>
            </div>
            
            <div class="absolute top-4 left-4 w-8 h-8 rounded-lg bg-white/90 dark:bg-gray-900/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <svg class="w-4 h-4 text-gray-700 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
              </svg>
            </div>
          </div>

          <div class="p-6">
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 transition-colors">
              Discord Data Studio
            </h3>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              Powerful desktop app to analyze, back up, and manage your Discord data with advanced tools.
            </p>
            
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-2 py-1 rounded-lg bg-indigo-500/10 text-xs font-medium text-indigo-600 dark:text-indigo-400">
                Desktop App
              </span>
              <span class="px-2 py-1 rounded-lg bg-violet-500/10 text-xs font-medium text-violet-600 dark:text-violet-400">
                Data Analysis
              </span>
              <span class="px-2 py-1 rounded-lg bg-purple-500/10 text-xs font-medium text-purple-600 dark:text-purple-400">
                Backup
              </span>
            </div>

            <div class="flex items-center gap-2 text-sm font-medium text-indigo-600 group-hover:gap-3 transition-all">
              <span>Download v1.8.0</span>
              <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const config = useRuntimeConfig();
const ddsDownloadLink = computed(() => config.public.ddsDownloadLink);

// SEO
useHead({
  title: 'Projelerimiz - Discord Lookup',
  meta: [
    { name: 'description', content: 'Geliştirdiğimiz modern web uygulamalarını keşfedin' }
  ]
})
</script>
