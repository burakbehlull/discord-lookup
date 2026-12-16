export const useDiscordAssets = () => {
  const CDN_BASE = 'https://cdn.discordapp.com'

  /**
   * Avatar URL'i oluşturur
   */
  const getAvatarUrl = (userId: string, avatarHash: string | null, size = 256): string => {
    if (!avatarHash) {
      // Default avatar
      const defaultIndex = parseInt(userId) % 5
      return `${CDN_BASE}/embed/avatars/${defaultIndex}.png`
    }

    const extension = avatarHash.startsWith('a_') ? 'gif' : 'png'
    return `${CDN_BASE}/avatars/${userId}/${avatarHash}.${extension}?size=${size}`
  }

  /**
   * Banner URL'i oluşturur
   */
  const getBannerUrl = (userId: string, bannerHash: string | null, size = 600): string | null => {
    if (!bannerHash) return null

    const extension = bannerHash.startsWith('a_') ? 'gif' : 'png'
    return `${CDN_BASE}/banners/${userId}/${bannerHash}.${extension}?size=${size}`
  }

  /**
   * Guild icon URL'i oluşturur
   */
  const getGuildIconUrl = (guildId: string, iconHash: string | null, size = 256): string | null => {
    if (!iconHash) return null

    const extension = iconHash.startsWith('a_') ? 'gif' : 'png'
    return `${CDN_BASE}/icons/${guildId}/${iconHash}.${extension}?size=${size}`
  }

  /**
   * Guild banner URL'i oluşturur
   */
  const getGuildBannerUrl = (guildId: string, bannerHash: string | null, size = 600): string | null => {
    if (!bannerHash) return null
    return `${CDN_BASE}/banners/${guildId}/${bannerHash}.png?size=${size}`
  }

  /**
   * Avatar decoration URL'i oluşturur
   */
  const getAvatarDecorationUrl = (decorationAsset: string): string => {
    return `${CDN_BASE}/avatar-decoration-presets/${decorationAsset}.png`
  }

  /**
   * Badge icon URL'i oluşturur
   */
  const getBadgeIconUrl = (badgeId: string): string => {
    return `${CDN_BASE}/badge-icons/${badgeId}.png`
  }

  /**
   * Clan badge URL'i oluşturur
   */
  const getClanBadgeUrl = (clanHash: string): string => {
    return `${CDN_BASE}/clan-badges/${clanHash}.png`
  }

  /**
   * Activity asset URL'i oluşturur
   */
  const getActivityAssetUrl = (applicationId: string, assetId: string): string => {
    return `${CDN_BASE}/app-assets/${applicationId}/${assetId}.png`
  }

  /**
   * Emoji URL'i oluşturur
   */
  const getEmojiUrl = (emojiId: string, animated = false): string => {
    const extension = animated ? 'gif' : 'png'
    return `${CDN_BASE}/emojis/${emojiId}.${extension}`
  }

  /**
   * Sticker URL'i oluşturur
   */
  const getStickerUrl = (stickerId: string): string => {
    return `${CDN_BASE}/stickers/${stickerId}.png`
  }

  /**
   * Role icon URL'i oluşturur
   */
  const getRoleIconUrl = (roleId: string, iconHash: string): string => {
    return `${CDN_BASE}/role-icons/${roleId}/${iconHash}.png`
  }

  /**
   * Dominant rengi hex'ten RGB'ye çevirir
   */
  const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16),
        }
      : null
  }

  /**
   * RGB'den hex'e çevirir
   */
  const rgbToHex = (r: number, g: number, b: number): string => {
    return '#' + [r, g, b].map((x) => {
      const hex = x.toString(16)
      return hex.length === 1 ? '0' + hex : hex
    }).join('')
  }

  /**
   * Renk tonunu ayarlar (açık/koyu yapar)
   */
  const adjustColor = (color: string, amount: number): string => {
    const rgb = hexToRgb(color)
    if (!rgb) return color

    const adjust = (value: number) => Math.max(0, Math.min(255, value + amount))
    
    return rgbToHex(adjust(rgb.r), adjust(rgb.g), adjust(rgb.b))
  }

  /**
   * İki renk arasında gradient oluşturur
   */
  const createGradient = (color1: string, color2: string, angle = 135): string => {
    return `linear-gradient(${angle}deg, ${color1}, ${color2})`
  }

  return {
    CDN_BASE,
    getAvatarUrl,
    getBannerUrl,
    getGuildIconUrl,
    getGuildBannerUrl,
    getAvatarDecorationUrl,
    getBadgeIconUrl,
    getClanBadgeUrl,
    getActivityAssetUrl,
    getEmojiUrl,
    getStickerUrl,
    getRoleIconUrl,
    hexToRgb,
    rgbToHex,
    adjustColor,
    createGradient,
  }
}
