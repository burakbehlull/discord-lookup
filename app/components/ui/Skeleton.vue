<template>
  <div :class="skeletonClasses" />
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'text' | 'circular' | 'rectangular' | 'rounded'
  width?: string
  height?: string
  className?: string
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'text',
  width: '100%',
  height: undefined,
  className: '',
})

const skeletonClasses = computed(() => {
  const base = 'skeleton animate-pulse'
  
  const variants = {
    text: 'rounded h-4',
    circular: 'rounded-full',
    rectangular: 'rounded-none',
    rounded: 'rounded-2xl',
  }

  const style = `width: ${props.width}; ${props.height ? `height: ${props.height}` : ''}`

  return [
    base,
    variants[props.variant],
    props.className,
  ].filter(Boolean).join(' ')
})
</script>
