<template>
  <div :class="containerClasses" class="relative inline-block">
    <!-- Avatar Image -->
    <div :class="avatarClasses" class="relative overflow-hidden">
      <img
        v-if="src"
        :src="src"
        :alt="alt"
        class="w-full h-full object-cover"
        @error="handleError"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center bg-discord-blurple text-white font-bold"
      >
        {{ fallback }}
      </div>

      <!-- Decoration Overlay -->
      <div v-if="decoration" class="absolute inset-0 pointer-events-none">
        <img
          :src="decoration"
          alt="Avatar Decoration"
          class="w-full h-full object-cover"
        />
      </div>
    </div>

    <!-- Status Indicator -->
    <div
      v-if="status"
      :class="statusClasses"
      class="absolute bottom-0 right-0 rounded-full border-2 border-white dark:border-discord-dark"
    >
      <div v-if="status === 'streaming'" class="w-full h-full flex items-center justify-center">
        <svg class="w-2 h-2" viewBox="0 0 16 16" fill="currentColor">
          <path d="M2 0L2 16L14 8L2 0Z" />
        </svg>
      </div>
    </div>

    <!-- Presence Ring -->
    <div
      v-if="status && presenceRing"
      class="absolute inset-0 rounded-full"
      :class="presenceRingClass"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

interface Props {
  src?: string | null
  alt?: string
  fallback?: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  status?: 'online' | 'idle' | 'dnd' | 'offline' | 'streaming' | null
  decoration?: string | null
  presenceRing?: boolean
  shape?: 'circle' | 'rounded' | 'square'
}

const props = withDefaults(defineProps<Props>(), {
  src: null,
  alt: 'Avatar',
  fallback: '?',
  size: 'md',
  status: null,
  decoration: null,
  presenceRing: false,
  shape: 'circle',
})

const imageError = ref(false)

const handleError = () => {
  imageError.value = true
}

const containerClasses = computed(() => {
  const sizes = {
    xs: 'w-8 h-8',
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
    xl: 'w-24 h-24',
    '2xl': 'w-32 h-32',
  }
  return sizes[props.size]
})

const avatarClasses = computed(() => {
  const shapes = {
    circle: 'rounded-full',
    rounded: 'rounded-2xl',
    square: 'rounded-lg',
  }
  
  return ['w-full h-full', shapes[props.shape]].join(' ')
})

const statusClasses = computed(() => {
  if (!props.status) return ''

  const statusColors = {
    online: 'bg-status-online',
    idle: 'bg-status-idle',
    dnd: 'bg-status-dnd',
    offline: 'bg-status-offline',
    streaming: 'bg-status-streaming',
  }

  const statusSizes = {
    xs: 'w-2 h-2',
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
    xl: 'w-5 h-5',
    '2xl': 'w-6 h-6',
  }

  return [
    statusColors[props.status],
    statusSizes[props.size],
  ].join(' ')
})

const presenceRingClass = computed(() => {
  if (!props.status) return ''

  const ringColors = {
    online: 'ring-2 ring-status-online ring-opacity-50 animate-pulse-slow',
    idle: 'ring-2 ring-status-idle ring-opacity-50 animate-pulse-slow',
    dnd: 'ring-2 ring-status-dnd ring-opacity-50 animate-pulse-slow',
    offline: '',
    streaming: 'ring-2 ring-status-streaming ring-opacity-50 animate-pulse-slow',
  }

  return ringColors[props.status]
})
</script>
