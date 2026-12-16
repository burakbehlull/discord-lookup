import axios from 'axios'

export default defineEventHandler(async (event) => {
  const id = event.context.params?.id
  const config = useRuntimeConfig()

  if (!id) {
    return { error: 'Kullanıcı ID gerekli.' }
  }

  try {
    // Discord'un profil endpoint'i (bazı ekstra veriler içerir)
    const res = await axios.get(
      `https://discord.com/api/v10/users/${id}/profile`,
      {
        headers: {
          Authorization: config.discordToken,
        },
      }
    )

    const profile = res.data

    // Avatar decoration verisi
    let avatarDecoration = null
    if (profile.user?.avatar_decoration_data) {
      const decorationData = profile.user.avatar_decoration_data
      avatarDecoration = {
        asset: decorationData.asset,
        skuId: decorationData.sku_id,
        url: `https://cdn.discordapp.com/avatar-decoration-presets/${decorationData.asset}.png`,
      }
    }

    // Profil badge'leri
    const profileBadges = profile.badges || []

    // Mutual guilds (ortak sunucular)
    const mutualGuilds = profile.mutual_guilds || []

    // Connected accounts (bağlı hesaplar)
    const connectedAccounts = (profile.connected_accounts || []).map((account: any) => ({
      type: account.type,
      id: account.id,
      name: account.name,
      verified: account.verified || false,
    }))

    // Premium info
    const premiumSince = profile.premium_since || null
    const premiumGuildSince = profile.premium_guild_since || null

    // Profile themes (tema renkleri)
    const themeColors = profile.theme_colors || null

    return {
      userId: profile.user?.id || id,
      avatarDecoration,
      profileBadges,
      mutualGuilds: mutualGuilds.map((guild: any) => ({
        id: guild.id,
        nick: guild.nick || null,
      })),
      connectedAccounts,
      premiumSince,
      premiumGuildSince,
      themeColors,
      bio: profile.user?.bio || '',
      pronouns: profile.user_profile?.pronouns || null,
    }
  } catch (err: any) {
    // Profil endpoint'i bazı kullanıcılarda çalışmayabilir
    if (err.response?.status === 404) {
      return { error: 'Profil bilgisi bulunamadı.' }
    }
    if (err.response?.status === 401) {
      return { error: 'Discord API yetkilendirme hatası.' }
    }
    return { error: 'Profil bilgisi alınamadı.', details: err.message }
  }
})
