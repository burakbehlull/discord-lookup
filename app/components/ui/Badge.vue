<template>
  <span :class="badgeClasses">
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'purple'
  size?: 'sm' | 'md' | 'lg'
  dot?: boolean
  pulse?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  size: 'md',
  dot: false,
  pulse: false,
})

const badgeClasses = computed(() => {
  const base = 'inline-flex items-center gap-1.5 font-medium rounded-full transition-all duration-200'
  
  const variants = {
    default: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300',
    primary: 'bg-discord-blurple/10 text-discord-blurple dark:bg-discord-blurple/20',
    success: 'bg-status-online/10 text-status-online dark:bg-status-online/20',
    warning: 'bg-status-idle/10 text-status-idle dark:bg-status-idle/20',
    danger: 'bg-discord-red/10 text-discord-red dark:bg-discord-red/20',
    info: 'bg-blue-500/10 text-blue-500 dark:bg-blue-500/20',
    purple: 'bg-purple-500/10 text-purple-500 dark:bg-purple-500/20',
  }

  const sizes = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  }

  return [
    base,
    variants[props.variant],
    sizes[props.size],
    props.pulse && 'animate-pulse',
  ].filter(Boolean).join(' ')
})
</script>
