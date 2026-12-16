<template>
  <Card variant="glass" padding="md" class="overflow-hidden">
    <!-- Activity Header -->
    <div class="flex items-center gap-3 mb-3">
      <div class="relative">
        <!-- Large Image -->
        <div v-if="activity.largeImage" class="w-16 h-16 rounded-xl overflow-hidden bg-discord-darker">
          <img
            :src="getImageUrl(activity.largeImage)"
            :alt="activity.name"
            class="w-full h-full object-cover"
          />
        </div>
        <div v-else class="w-16 h-16 rounded-xl bg-discord-darker flex items-center justify-center">
          <svg class="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
          </svg>
        </div>

        <!-- Small Image (Badge) -->
        <div
          v-if="activity.smallImage"
          class="absolute -bottom-1 -right-1 w-6 h-6 rounded-full overflow-hidden border-2 border-white dark:border-discord-dark bg-discord-darker"
        >
          <img
            :src="getImageUrl(activity.smallImage)"
            :alt="activity.smallImageText || 'Badge'"
            class="w-full h-full object-cover"
          />
        </div>
      </div>

      <div class="flex-1 min-w-0">
        <!-- Activity Type -->
        <div class="flex items-center gap-1.5 mb-1">
          <StatusIndicator :status="getActivityStatus(activity.type)" :pulse="true" />
          <span class="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
            {{ getActivityTypeLabel(activity.type) }}
          </span>
        </div>

        <!-- Activity Name -->
        <h3 class="text-sm font-bold text-gray-900 dark:text-white truncate">
          {{ activity.name }}
        </h3>
      </div>
    </div>

    <!-- Activity Details -->
    <div class="space-y-1.5">
      <p v-if="activity.details" class="text-sm text-gray-700 dark:text-gray-300 truncate">
        {{ activity.details }}
      </p>
      <p v-if="activity.state" class="text-sm text-gray-600 dark:text-gray-400 truncate">
        {{ activity.state }}
      </p>

      <!-- Timestamps -->
      <div v-if="activity.timestamps" class="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-500">
        <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>{{ formatTimestamp(activity.timestamps) }}</span>
      </div>

      <!-- Party Info -->
      <div v-if="activity.party" class="flex items-center gap-2">
        <div class="flex-1 bg-gray-200 dark:bg-discord-darker rounded-full h-1.5 overflow-hidden">
          <div
            class="bg-discord-blurple h-full transition-all duration-300"
            :style="{ width: `${(activity.party.currentSize / activity.party.maxSize) * 100}%` }"
          />
        </div>
        <span class="text-xs text-gray-500 dark:text-gray-400 font-medium">
          {{ activity.party.currentSize }} / {{ activity.party.maxSize }}
        </span>
      </div>
    </div>

    <!-- Buttons -->
    <div v-if="activity.buttons && activity.buttons.length" class="mt-4 flex gap-2">
      <Button
        v-for="(button, index) in activity.buttons"
        :key="index"
        variant="outline"
        size="sm"
        full-width
        @click="handleButtonClick(button.url)"
      >
        {{ button.label }}
      </Button>
    </div>
  </Card>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Card from '../ui/Card.vue'
import Button from '../ui/Button.vue'
import StatusIndicator from './StatusIndicator.vue'

interface Activity {
  type: number // 0=Playing, 1=Streaming, 2=Listening, 3=Watching, 5=Competing
  name: string
  details?: string
  state?: string
  timestamps?: {
    start?: number
    end?: number
  }
  party?: {
    currentSize: number
    maxSize: number
  }
  assets?: {
    large_image?: string
    large_text?: string
    small_image?: string
    small_text?: string
  }
  buttons?: Array<{
    label: string
    url: string
  }>
  applicationId?: string
  largeImage?: string
  smallImage?: string
  smallImageText?: string
}

interface Props {
  activity: Activity
}

const props = defineProps<Props>()

const { getActivityAssetUrl, CDN_BASE } = useDiscordAssets()

const getActivityTypeLabel = (type: number): string => {
  const labels: Record<number, string> = {
    0: 'Oynuyor',
    1: 'Yayınlıyor',
    2: 'Dinliyor',
    3: 'İzliyor',
    5: 'Yarışıyor',
  }
  return labels[type] || 'Aktivite'
}

const getActivityStatus = (type: number): 'online' | 'streaming' => {
  return type === 1 ? 'streaming' : 'online'
}

const getImageUrl = (image: string): string => {
  // Spotify image
  if (image.startsWith('spotify:')) {
    const spotifyId = image.replace('spotify:', '')
    return `https://i.scdn.co/image/${spotifyId}`
  }

  // External URL
  if (image.startsWith('http')) {
    return image
  }

  // Discord asset
  if (image.startsWith('mp:')) {
    return `${CDN_BASE}/app-assets/${image.replace('mp:', '')}`
  }

  // Application asset
  if (props.activity.applicationId) {
    return getActivityAssetUrl(props.activity.applicationId, image)
  }

  return image
}

const formatTimestamp = (timestamps: { start?: number; end?: number }): string => {
  if (!timestamps.start && !timestamps.end) return ''

  const now = Date.now()

  if (timestamps.start) {
    const elapsed = now - timestamps.start
    const hours = Math.floor(elapsed / 3600000)
    const minutes = Math.floor((elapsed % 3600000) / 60000)
    const seconds = Math.floor((elapsed % 60000) / 1000)

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} geçti`
    }
    return `${minutes}:${seconds.toString().padStart(2, '0')} geçti`
  }

  if (timestamps.end) {
    const remaining = timestamps.end - now
    if (remaining < 0) return 'Bitti'

    const hours = Math.floor(remaining / 3600000)
    const minutes = Math.floor((remaining % 3600000) / 60000)

    if (hours > 0) {
      return `${hours} saat ${minutes} dakika kaldı`
    }
    return `${minutes} dakika kaldı`
  }

  return ''
}

const handleButtonClick = (url: string) => {
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer')
  }
}
</script>
