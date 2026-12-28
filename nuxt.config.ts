export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  
  tailwindcss: {
    cssPath: '~/app/main.css',
    configPath: 'tailwind.config.ts',
    exposeConfig: true,
    viewer: true,
    quiet: true, // Suppress serialization warnings
  },

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
  runtimeConfig: {
    discordToken: process.env.DISCORD_BOT_TOKEN,
    public: {
      ddsDownloadLink: process.env.DDS_DOWNLOAD_LINK,
    }
  },
})
