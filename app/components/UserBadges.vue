<template>
  <div v-if="badges && badges.length" class="flex flex-wrap items-center gap-2">
    <Tooltip
      v-for="badge in badges"
      :key="badge.id"
      :content="badge.name"
      position="top"
    >
      <div class="relative group">
        <div class="absolute inset-0 rounded-lg blur-sm opacity-0 group-hover:opacity-100 transition-opacity" :style="{ backgroundColor: badge.color + '40' }"></div>
        <div class="relative p-1.5 rounded-lg bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:scale-110 transition-transform duration-200">
          <img
            v-if="badge.iconType === 'svg' || badge.iconType === 'png'"
            :src="badge.icon"
            :alt="badge.name"
            class="w-6 h-6 object-contain"
            loading="lazy"
            @error="handleImageError"
          />
          <span
            v-else
            class="inline-flex items-center justify-center w-6 h-6 text-base"
            :title="badge.name"
          >
            {{ badge.icon }}
          </span>
        </div>
      </div>
    </Tooltip>
  </div>
  <div v-else class="text-sm text-gray-500 dark:text-gray-400 italic">
    Kullanıcının rozeti yok
  </div>
</template>

<script setup lang="ts">
import Tooltip from './ui/Tooltip.vue'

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

defineProps<{
  badges: Badge[];
  nitro?: Nitro | null;
}>();

const handleImageError = (event: Event) => {
  const target = event.target as HTMLImageElement
  console.error('Badge icon yüklenemedi:', target.src)
  // Fallback: Hide the image on error
  target.style.display = 'none'
}
</script>
