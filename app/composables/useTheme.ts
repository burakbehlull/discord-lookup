import { ref, watch, onMounted } from 'vue'

export const useTheme = () => {
  const isDark = ref(false)
  const systemPreference = ref<'light' | 'dark' | 'auto'>('auto')

  const setTheme = (theme: 'light' | 'dark' | 'auto') => {
    systemPreference.value = theme

    if (theme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      isDark.value = mediaQuery.matches
    } else {
      isDark.value = theme === 'dark'
    }

    // DOM'a uygula
    if (isDark.value) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }

    // localStorage'a kaydet
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', theme)
    }
  }

  const toggleTheme = () => {
    setTheme(isDark.value ? 'light' : 'dark')
  }

  // İlk yüklemede tema ayarını kontrol et
  onMounted(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | 'auto' | null
      if (savedTheme) {
        setTheme(savedTheme)
      } else {
        setTheme('auto')
      }

      // System preference değişikliklerini dinle
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
      const handleChange = (e: MediaQueryListEvent) => {
        if (systemPreference.value === 'auto') {
          isDark.value = e.matches
          if (e.matches) {
            document.documentElement.classList.add('dark')
          } else {
            document.documentElement.classList.remove('dark')
          }
        }
      }

      mediaQuery.addEventListener('change', handleChange)

      // Cleanup
      return () => {
        mediaQuery.removeEventListener('change', handleChange)
      }
    }
  })

  return {
    isDark,
    systemPreference,
    setTheme,
    toggleTheme,
  }
}
