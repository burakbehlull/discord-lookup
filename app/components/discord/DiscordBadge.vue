<template>
  <Tooltip :content="badge.name" position="top">
    <div
      class="inline-flex items-center justify-center w-6 h-6 rounded-lg transition-transform hover:scale-110 cursor-help"
      :style="{ backgroundColor: badge.color + '20' }"
    >
      <!-- SVG Icon -->
      <div
        v-if="badge.iconType === 'svg'"
        v-html="badge.icon"
        class="w-4 h-4"
        :style="{ color: badge.color }"
      />

      <!-- Emoji Icon -->
      <span
        v-else-if="badge.iconType === 'emoji'"
        class="text-sm"
      >
        {{ badge.icon }}
      </span>

      <!-- Image Icon -->
      <img
        v-else
        :src="badge.icon"
        :alt="badge.name"
        class="w-4 h-4 object-contain"
      />
    </div>
  </Tooltip>
</template>

<script setup lang="ts">
import Tooltip from '../ui/Tooltip.vue'

interface Badge {
  id: number
  name: string
  icon: string
  iconType: 'svg' | 'emoji' | 'png' | 'image'
  color: string
}

interface Props {
  badge: Badge
}

defineProps<Props>()
</script>
