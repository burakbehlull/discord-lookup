<template>
  <Card
    variant="glass"
    padding="md"
    :hover="true"
    class="group cursor-pointer hover:shadow-glow transition-all duration-300 backdrop-blur-xl border-2 border-white/10"
  >
    <div class="flex items-center gap-4">
      <div class="relative flex-shrink-0">
        <div class="absolute inset-0 bg-discord-blurple/20 blur-lg rounded-2xl group-hover:bg-discord-blurple/30 transition-all"></div>
        <img
          v-if="guild.icon"
          :src="guild.icon"
          :alt="guild.name"
          class="relative w-16 h-16 rounded-2xl object-cover shadow-lg group-hover:scale-110 transition-transform duration-300"
          loading="lazy"
        />
        <div
          v-else
          class="relative w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-bold text-white shadow-lg group-hover:scale-110 transition-transform duration-300 bg-gradient-to-br from-discord-blurple to-purple-600"
        >
          {{ guild.name.charAt(0).toUpperCase() }}
        </div>
        <div
          v-if="guild.owner"
          class="absolute -top-2 -right-2 w-7 h-7 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-sm shadow-glow animate-bounce-slow"
          title="Sunucu Sahibi"
        >
          👑
        </div>
      </div>

      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 mb-2">
          <h4 class="font-bold text-lg text-gray-900 dark:text-white truncate group-hover:text-discord-blurple transition-colors">
            {{ guild.name }}
          </h4>
          <ClanTag v-if="guild.clan" :clan="guild.clan" />
        </div>
        
        <div class="flex flex-wrap items-center gap-3">
          <Badge variant="default" size="sm">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            {{ formatNumber(guild.member_count) }}
          </Badge>
          
          <Badge variant="success" size="sm" :pulse="true">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <circle cx="10" cy="10" r="8"/>
            </svg>
            {{ formatNumber(guild.online_count) }}
          </Badge>
          
          <Badge v-if="guild.boost_count > 0" variant="purple" size="sm">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/>
            </svg>
            {{ guild.boost_count }}
          </Badge>
        </div>
      </div>

      <div class="flex-shrink-0">
        <button
          class="p-3 rounded-xl bg-gradient-to-br from-discord-blurple/10 to-purple-600/10 hover:from-discord-blurple/20 hover:to-purple-600/20 transition-all text-discord-blurple group-hover:scale-110 duration-300"
          title="Detayları Göster"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6"/>
          </svg>
        </button>
      </div>
    </div>
  </Card>
</template>

<script setup lang="ts">
import Card from "./ui/Card.vue";
import Badge from "./ui/Badge.vue";
import ClanTag from "./ClanTag.vue";

interface GuildClan {
  tag: string;
  badge: string | null;
  guild_id: string | null;
}

interface Guild {
  id: string;
  name: string;
  icon: string | null;
  banner: string | null;
  description: string | null;
  member_count: number;
  online_count: number;
  boost_count: number;
  accent_color: string | null;
  owner: boolean;
  clan?: GuildClan | null;
}

defineProps<{
  guild: Guild;
}>();

function formatNumber(num: number): string {
  return num.toLocaleString("tr-TR");
}
</script>
