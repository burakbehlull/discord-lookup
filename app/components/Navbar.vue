<template>
  <nav class="fixed top-2 sm:top-4 left-1/2 -translate-x-1/2 z-50 animate-slide-down w-[95%] sm:w-[90%] max-w-4xl px-2 sm:px-0">
    <div class="relative group">
      <!-- Glow effect -->
      <div class="absolute inset-0 bg-gradient-to-r from-discord-blurple/30 via-discord-fuchsia/30 to-discord-blurple/30 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <!-- Main navbar -->
      <div class="relative flex items-center justify-between px-3 sm:px-5 py-2 rounded-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl">
        <!-- Mobile Menu Button (Left on Mobile) -->
        <button
          @click="mobileMenuOpen = !mobileMenuOpen"
          class="sm:hidden flex items-center justify-center w-9 h-9 rounded-xl text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
          aria-label="Toggle menu"
        >
          <svg v-if="!mobileMenuOpen" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <svg v-else class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <!-- Empty Left Side for Balance (Desktop Only) -->
        <div class="hidden sm:block w-20"></div>

        <!-- Center: Navigation Links (Desktop) -->
        <div class="hidden sm:flex items-center gap-1">
          <NuxtLink
            to="/"
            class="px-4 py-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-discord-blurple dark:hover:text-discord-blurple rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
            active-class="text-discord-blurple bg-gray-100 dark:bg-gray-800/50"
          >
            Home
          </NuxtLink>

          <!-- Our Projects Dropdown -->
          <div class="relative" @mouseenter="showDropdown = true" @mouseleave="showDropdown = false">
            <button
              class="px-4 py-1.5 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-discord-blurple dark:hover:text-discord-blurple rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap"
              :class="{ 'text-discord-blurple bg-gray-100 dark:bg-gray-800/50': showDropdown }"
            >
              Our Projects
              <svg 
                class="w-3.5 h-3.5 transition-transform duration-200 flex-shrink-0" 
                :class="{ 'rotate-180': showDropdown }"
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>

            <!-- Dropdown Menu -->
            <Transition
              enter-active-class="transition duration-200 ease-out"
              enter-from-class="opacity-0 translate-y-1 scale-95"
              enter-to-class="opacity-100 translate-y-0 scale-100"
              leave-active-class="transition duration-150 ease-in"
              leave-from-class="opacity-100 translate-y-0 scale-100"
              leave-to-class="opacity-0 translate-y-1 scale-95"
            >
              <div
                v-show="showDropdown"
                class="absolute top-full mt-3 left-1/2 -translate-x-1/2 w-[280px] rounded-2xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl overflow-hidden"
              >
                <div class="p-3 space-y-1">
                  <!-- Syncord -->
                  <a
                    href="https://syncord.pro"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200 group/item"
                  >
                    <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                      <span class="text-lg">🎮</span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="font-bold text-gray-900 dark:text-white group-hover/item:text-discord-blurple transition-colors truncate">
                        Syncord
                      </div>
                      <div class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                        40+ plugins, security-first
                      </div>
                    </div>
                    <svg class="w-4 h-4 text-gray-400 opacity-0 group-hover/item:opacity-100 transition-opacity flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                  </a>

                  <!-- Discord NextGen -->
                  <a
                    href="https://discord-nextgen.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200 group/item"
                  >
                    <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-discord-blurple/20 to-purple-500/20 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                      <span class="text-lg">🤖</span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="font-bold text-gray-900 dark:text-white group-hover/item:text-discord-blurple transition-colors truncate">
                        Discord NextGen
                      </div>
                      <div class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                        Fast bot framework
                      </div>
                    </div>
                    <svg class="w-4 h-4 text-gray-400 opacity-0 group-hover/item:opacity-100 transition-opacity flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                  </a>

                  <!-- Public Bot -->
                  <a
                    href="https://miguelitybot.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200 group/item"
                  >
                    <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-green-500/20 to-emerald-500/20 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                      <span class="text-lg">🛡️</span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="font-bold text-gray-900 dark:text-white group-hover/item:text-discord-blurple transition-colors truncate">
                        Public Bot
                      </div>
                      <div class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                        Mod, Guard & Economy
                      </div>
                    </div>
                    <svg class="w-4 h-4 text-gray-400 opacity-0 group-hover/item:opacity-100 transition-opacity flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
                    </svg>
                  </a>

                  <!-- Discord Data Studio -->
                  <a
                    href="https://github.com/Paradox-Force/discord-data-studio/releases/download/v1.7.7/Discord.Data.Studio_1.7.7_x64-portable.exe"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200 group/item"
                  >
                    <div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform">
                      <span class="text-lg">📊</span>
                    </div>
                    <div class="flex-1 min-w-0">
                      <div class="font-bold text-gray-900 dark:text-white group-hover/item:text-discord-blurple transition-colors truncate">
                        Data Studio
                      </div>
                      <div class="text-xs text-gray-500 dark:text-gray-400 line-clamp-1">
                        Analyze & backup Discord data
                      </div>
                    </div>
                    <svg class="w-4 h-4 text-gray-400 opacity-0 group-hover/item:opacity-100 transition-opacity flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                    </svg>
                  </a>

                  <div class="h-px bg-gray-200 dark:bg-gray-800 my-2"></div>
                  
                  <NuxtLink
                    to="/projects"
                    class="flex items-center justify-between px-3 py-2 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-discord-blurple dark:hover:text-discord-blurple hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
                  >
                    <span>View All Projects</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </Transition>
          </div>
        </div>

        <!-- Right: Actions -->
        <div class="flex items-center gap-1.5">
          <!-- Theme Toggle -->
          <ThemeToggle />
          
          <!-- GitHub -->
          <a
            href="https://github.com/yourusername/discord-lookup"
            target="_blank"
            rel="noopener noreferrer"
            class="flex items-center justify-center w-9 h-9 rounded-xl text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
            title="GitHub"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
            </svg>
          </a>
        </div>
      </div>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div
          v-show="mobileMenuOpen"
          class="sm:hidden absolute top-full left-0 right-0 mt-2 rounded-2xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-2xl border border-gray-200/50 dark:border-gray-700/50 shadow-2xl overflow-hidden"
        >
          <div class="p-3 space-y-1">
            <NuxtLink
              to="/"
              @click="mobileMenuOpen = false"
              class="flex items-center px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-discord-blurple dark:hover:text-discord-blurple hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
              active-class="text-discord-blurple bg-gray-100 dark:bg-gray-800/50"
            >
              Home
            </NuxtLink>

            <div class="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Our Projects
            </div>

            <!-- Syncord -->
            <a
              href="https://syncord.pro"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
            >
              <span class="text-xl">🎮</span>
              <div class="flex-1">
                <div class="font-bold text-gray-900 dark:text-white">Syncord</div>
                <div class="text-xs text-gray-500 dark:text-gray-400">40+ plugins</div>
              </div>
            </a>

            <!-- Discord NextGen -->
            <a
              href="https://discord-nextgen.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
            >
              <span class="text-xl">🤖</span>
              <div class="flex-1">
                <div class="font-bold text-gray-900 dark:text-white">Discord Nextgen</div>
                <div class="text-xs text-gray-500 dark:text-gray-400">Bot framework</div>
              </div>
            </a>

            <!-- Public Bot -->
            <a
              href="https://miguelitybot.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
            >
              <span class="text-xl">🛡️</span>
              <div class="flex-1">
                <div class="font-bold text-gray-900 dark:text-white">Public Bot</div>
                <div class="text-xs text-gray-500 dark:text-gray-400">Mod, Guard & Economy</div>
              </div>
            </a>

            <!-- Discord Data Studio -->
            <a
              href="https://github.com/Paradox-Force/discord-data-studio/releases/download/v1.7.7/Discord.Data.Studio_1.7.7_x64-portable.exe"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-center gap-3 px-4 py-3 rounded-xl text-sm hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
            >
              <span class="text-xl">📊</span>
              <div class="flex-1">
                <div class="font-bold text-gray-900 dark:text-white">Discord Data Studio</div>
                <div class="text-xs text-gray-500 dark:text-gray-400">Analyze & backup</div>
              </div>
            </a>

            <div class="h-px bg-gray-200 dark:bg-gray-800 my-2"></div>

            <NuxtLink
              to="/projects"
              @click="mobileMenuOpen = false"
              class="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-discord-blurple dark:hover:text-discord-blurple hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-all duration-200"
            >
              <span>View All Projects</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
              </svg>
            </NuxtLink>
          </div>
        </div>
      </Transition>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ThemeToggle from './ThemeToggle.vue';

const showDropdown = ref(false);
const mobileMenuOpen = ref(false);
</script>

<style scoped>
@keyframes slide-down {
  from {
    opacity: 0;
    transform: translate(-50%, -20px);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

.animate-slide-down {
  animation: slide-down 0.5s ease-out;
}
</style>
