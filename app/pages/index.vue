<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-discord-darkest dark:via-discord-darker dark:to-discord-dark relative overflow-hidden transition-colors duration-500">
    <!-- Animated Background Pattern -->
    <div class="absolute inset-0 opacity-30 dark:opacity-10">
      <div class="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(88,101,242,0.1),transparent_50%)]"></div>
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 2px 2px, rgba(88,101,242,0.15) 1px, transparent 0); background-size: 50px 50px;"></div>
    </div>

    <!-- Floating Orbs -->
    <div class="absolute top-20 left-10 w-72 h-72 bg-discord-blurple/20 rounded-full blur-3xl animate-float"></div>
    <div class="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-float" style="animation-delay: 2s;"></div>

    <div class="relative z-10 flex flex-col items-center justify-start min-h-screen pt-24 sm:pt-32 pb-8 sm:pb-16 px-4">
      <!-- Başlık -->
      <div class="text-center mb-8 sm:mb-12 animate-fade-in">
        <h1 class="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-4 sm:mb-6 leading-tight">
          <span class="bg-clip-text text-transparent bg-gradient-to-r from-discord-blurple via-purple-500 to-discord-fuchsia animate-gradient">
            DISCORD LOOKUP
          </span>
        </h1>
        
        <p class="text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 font-medium px-4">
          Kullanıcı bilgilerini anında keşfet
        </p>
      </div>

      <!-- Arama Inputu -->
      <div class="w-full max-w-2xl mb-8 animate-slide-up">
        <Card variant="glass" padding="none" class="overflow-hidden hover:shadow-glow-lg transition-all duration-300 backdrop-blur-xl border-2 border-white/20 dark:border-white/10">
          <div class="relative flex items-center bg-white/60 dark:bg-discord-dark/60">
            <div class="flex items-center pl-6 pr-4 py-5 border-r-2 border-discord-blurple/20">
              <span class="px-3 py-1.5 rounded-lg bg-gradient-to-br from-discord-blurple to-purple-600 text-xs font-bold text-white tracking-wider shadow-lg">
                ID
              </span>
            </div>
            <input
              v-model="userId"
              type="text"
              placeholder="Kullanıcı ID girin... (örn: 123456789)"
              class="flex-1 px-5 py-5 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none text-base font-medium"
              @keyup.enter="lookupUser"
            />
            <Button
              variant="primary"
              size="lg"
              :loading="loading"
              :disabled="loading || !userId.trim()"
              @click="lookupUser"
              class="m-2 shadow-glow"
            >
              <svg v-if="!loading" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <path d="m21 21-4.35-4.35"/>
              </svg>
              <span v-if="!loading" class="ml-2 font-semibold">Ara</span>
            </Button>
          </div>
        </Card>

        <!-- Quick Tips -->
        <div class="mt-4 flex items-center justify-center gap-3 text-xs text-gray-500 dark:text-gray-400">
          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/50 dark:bg-discord-dark/50 backdrop-blur-sm">
            <kbd class="px-2 py-0.5 rounded bg-gray-200 dark:bg-gray-700 font-mono text-xs">Enter</kbd>
            <span>Ara</span>
          </div>
          <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/50 dark:bg-discord-dark/50 backdrop-blur-sm">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
            <span>Hızlı ve Güvenli</span>
          </div>
        </div>
      </div>

      <!-- Açıklama -->
      <div v-if="!user && !loading" class="max-w-3xl mx-auto mb-12 animate-fade-in">
        <Card variant="glass" padding="lg" class="text-center backdrop-blur-xl">
          <div class="flex items-start justify-center gap-3 mb-4">
            <div class="p-3 rounded-xl bg-discord-blurple/10 text-discord-blurple">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <div class="flex-1 text-left">
              <h3 class="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Nasıl Kullanılır?
              </h3>
              <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                Discord kullanıcı ID'sini yukarıdaki alana girin ve anında <span class="font-semibold text-discord-blurple">profil bilgileri, rozetler, sunucular</span> ve daha fazlasını görün. Giriş yapmaya veya bot token'a gerek yok!
              </p>
            </div>
          </div>
        </Card>
      </div>

      <!-- Hata -->
      <Card
        v-if="error"
        variant="glass"
        padding="lg"
        class="w-full max-w-2xl mb-8 animate-shake backdrop-blur-xl border-2 border-discord-red/30 bg-discord-red/5"
      >
        <div class="flex items-center gap-4">
          <div class="flex-shrink-0 p-3 rounded-xl bg-discord-red/20">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 text-discord-red" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div class="flex-1">
            <h3 class="text-sm font-bold text-discord-red mb-1">Hata Oluştu</h3>
            <p class="text-sm text-gray-700 dark:text-gray-300">{{ error }}</p>
          </div>
          <Button variant="ghost" size="sm" @click="error = ''">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </Button>
        </div>
      </Card>

      <!-- Yükleniyor -->
      <Card
        v-if="loading && !error"
        variant="glass"
        padding="lg"
        class="backdrop-blur-xl animate-pulse-slow"
      >
        <div class="flex flex-col items-center gap-6 py-12">
          <div class="relative">
            <div class="w-20 h-20 rounded-full border-4 border-discord-blurple/20 border-t-discord-blurple animate-spin"></div>
            <div class="absolute inset-0 w-20 h-20 rounded-full bg-discord-blurple/10 blur-xl"></div>
          </div>
          <div class="text-center">
            <p class="text-gray-900 dark:text-white text-lg font-semibold mb-2">
              Kullanıcı bilgileri alınıyor...
            </p>
            <p class="text-sm text-gray-600 dark:text-gray-400">
              Bu birkaç saniye sürebilir
            </p>
          </div>
          <div class="flex gap-2">
            <Skeleton variant="rounded" width="80px" height="30px" />
            <Skeleton variant="rounded" width="80px" height="30px" />
            <Skeleton variant="rounded" width="80px" height="30px" />
          </div>
        </div>
      </Card>

      <!-- Profil Kartı -->
      <div
        v-if="user && !loading"
        class="w-full flex justify-center py-6 animate-slide-up-slow"
      >
        <UserProfileCard :user="user" :guilds="guilds" @close="resetSearch" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import axios from "axios";
import { ref, onMounted } from "vue";
import Card from "../components/ui/Card.vue";
import Button from "../components/ui/Button.vue";
import Badge from "../components/ui/Badge.vue";
import Skeleton from "../components/ui/Skeleton.vue";
import ThemeToggle from "../components/ThemeToggle.vue";
import UserProfileCard from "../components/UserProfileCard.vue";

interface Badge {
  id: number;
  name: string;
  icon: string;
  iconType: "svg" | "emoji" | "png";
  color: string;
}

interface Nitro {
  level: number;
  name: string;
  icon: string | null;
  iconType: "svg" | "emoji" | "png" | null;
  subscription: boolean;
}

interface Clan {
  tag: string;
  badge: string | null;
  guild_id: string | null;
}

interface UserData {
  id: string;
  username: string;
  global_name: string;
  display_name: string;
  discriminator: string;
  avatar: string;
  avatar_gif: string | null;
  banner: string | null;
  banner_gif: string | null;
  banner_color: string | null;
  accent_color: string | null;
  bio: string;
  locale: string | null;
  verified: boolean;
  bot: boolean;
  system: boolean;
  mfa_enabled: boolean;
  badges: Badge[];
  nitro: Nitro;
  clan: Clan | null;
  premium_since?: string | null;
  premium_guild_since?: string | null;
  createdAt: string;
  createdAtTimestamp: number;
}

interface Guild {
  id: string;
  name: string;
  icon: string | null;
  banner: string | null;
  description: string | null;
  member_count: number;
  online_count: number;
  boost_count: number;
  accent_color: string | null;
  owner: boolean;
  clan?: Clan | null;
}

const userId = ref("");
const user = ref<UserData | null>(null);
const guilds = ref<Guild[]>([]);
const loading = ref(false);
const error = ref("");

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  const idParam = params.get("id");
  if (idParam) {
    userId.value = idParam;
    lookupUser();
  }
});

async function pasteFromClipboard() {
  try {
    const text = await navigator.clipboard.readText();
    userId.value = text.trim();
  } catch (err) {
    console.error("Pano hatası:", err);
  }
}

function resetSearch() {
  user.value = null;
  guilds.value = [];
  error.value = "";
}

async function lookupUser() {
  const id = userId.value.trim();
  if (!id) return;

  resetSearch();
  loading.value = true;

  if (window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set("id", id);
    window.history.replaceState({}, "", url.toString());
  }

  try {
    const res = await axios.get(`/api/user/${id}`);
    if (res.data.error) throw new Error(res.data.error);
    user.value = res.data;

    try {
      const guildsRes = await axios.get(`/api/user/${id}/guilds`);
      if (guildsRes.data && !guildsRes.data.error) {
        guilds.value = guildsRes.data;
      }
    } catch (_) {
      guilds.value = [];
    }
  } catch (err: any) {
    error.value = err.message || "Bir hata oluştu.";
  } finally {
    loading.value = false;
  }
}

useHead({
  title: "Discord Lookup",
  meta: [
    { name: "description", content: "Discord kullanıcılarını, rozetlerini, guildlarını ve daha fazlasını anında keşfedin." },
    { name: "author", content: "@burakbehlull" },
    { property: "og:title", content: "Discord Lookup" },
    { property: "og:description", content: "Discord kullanıcılarını, rozetlerini, guildlarını ve daha fazlasını anında keşfedin." },
    { property: "og:type", content: "website" },
  ],
});
</script>

<style>
@keyframes fade-in {
  from { opacity: 0; transform: translateY(-8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slide-up {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes slide-up-slow {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.animate-fade-in {
  animation: fade-in 0.5s ease-out both;
}

.animate-slide-up {
  animation: slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both;
  animation-delay: 0.1s;
}

.animate-slide-up-slow {
  animation: slide-up-slow 0.7s cubic-bezier(0.16, 1, 0.3, 1) both;
}

.animate-shake {
  animation: shake 0.4s ease-in-out both;
}
</style>
