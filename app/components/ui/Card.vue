<template>
  <div :class="cardClasses">
    <slot />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'default' | 'glass' | 'elevated' | 'bordered' | 'gradient'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hover?: boolean
  clickable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  padding: 'md',
  hover: false,
  clickable: false,
})

const cardClasses = computed(() => {
  const base = 'rounded-2xl transition-all duration-300'
  
  const variants = {
    default: 'bg-white dark:bg-discord-dark border border-gray-200 dark:border-gray-700',
    glass: 'glassmorphism',
    elevated: 'bg-white dark:bg-discord-dark shadow-discord hover:shadow-discord-lg',
    bordered: 'bg-white dark:bg-discord-dark border-2 border-gray-300 dark:border-gray-600',
    gradient: 'gradient-discord text-white',
  }

  const paddings = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  return [
    base,
    variants[props.variant],
    paddings[props.padding],
    props.hover && 'hover-lift hover-glow',
    props.clickable && 'cursor-pointer',
  ].filter(Boolean).join(' ')
})
</script>
