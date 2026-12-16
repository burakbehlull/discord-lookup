import axios from 'axios'

export default defineEventHandler(async (event) => {
  const id = event.context.params?.id
  const config = useRuntimeConfig()

  if (!id) {
    return { error: 'Kullanıcı ID gerekli.' }
  }

  try {
    // Not: Bu endpoint normalde bot ile presence bilgisi almayı gerektirir
    // Gateway üzerinden gelen presence updates ile çalışır
    // REST API üzerinden direkt activity bilgisi almak mümkün değil
    // Bu endpoint sadece demonstration amaçlıdır

    // Gerçek bir uygulamada:
    // 1. Discord Gateway'e bağlanıp PRESENCE_UPDATE eventlerini dinlemek gerekir
    // 2. Veya kullanıcı bilgisi alındığında cache'lenmiş presence datasını döndürmek gerekir

    return {
      message: 'Activity bilgisi almak için Discord Gateway entegrasyonu gereklidir.',
      activities: [],
      status: 'unknown',
      note: 'REST API üzerinden direkt activity bilgisi alınamaz. Bu özellik için WebSocket (Gateway) bağlantısı gerekir.',
    }
  } catch (err: any) {
    return {
      error: 'Activity bilgisi alınamadı.',
      details: err.message,
    }
  }
})
