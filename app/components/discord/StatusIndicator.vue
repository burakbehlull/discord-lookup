<template>
  <div class="relative inline-flex items-center">
    <div
      :class="statusClasses"
      class="w-3 h-3 rounded-full relative"
    >
      <!-- DND (Do Not Disturb) Inner Circle -->
      <div
        v-if="status === 'dnd'"
        class="absolute inset-0 flex items-center justify-center"
      >
        <div class="w-1.5 h-0.5 bg-white rounded-full" />
      </div>

      <!-- Idle (Crescent Moon) -->
      <div
        v-if="status === 'idle'"
        class="absolute inset-0 flex items-center justify-center"
      >
        <div class="w-1 h-1 rounded-full bg-discord-dark dark:bg-white" />
      </div>

      <!-- Streaming (Triangle Play Icon) -->
      <div
        v-if="status === 'streaming'"
        class="absolute inset-0 flex items-center justify-center"
      >
        <svg class="w-1.5 h-1.5 text-white" viewBox="0 0 16 16" fill="currentColor">
          <path d="M3 2L3 14L13 8L3 2Z" />
        </svg>
      </div>
    </div>

    <!-- Tooltip -->
    <Tooltip v-if="showLabel" :content="statusLabel" position="top" />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Tooltip from '../ui/Tooltip.vue'

interface Props {
  status: 'online' | 'idle' | 'dnd' | 'offline' | 'streaming'
  showLabel?: boolean
  pulse?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  showLabel: false,
  pulse: false,
})

const statusClasses = computed(() => {
  const colors = {
    online: 'bg-status-online',
    idle: 'bg-status-idle',
    dnd: 'bg-status-dnd',
    offline: 'bg-status-offline',
    streaming: 'bg-status-streaming',
  }

  return [
    colors[props.status],
    props.pulse && props.status !== 'offline' && 'animate-pulse',
  ].filter(Boolean).join(' ')
})

const statusLabel = computed(() => {
  const labels = {
    online: 'Çevrimiçi',
    idle: 'Boşta',
    dnd: 'Rahatsız Etmeyin',
    offline: 'Çevrimdışı',
    streaming: 'Yayında',
  }
  return labels[props.status]
})
</script>
