<template>
  <div>
    <Navbar />
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'

// Initialize theme on app mount
onMounted(() => {
  const { setTheme } = useTheme()
  setTheme('auto')
})
</script>
