export const SITE = {
  name: 'Вокруг НСК',
  tagline: 'гид по необычному Новосибирску',
  city: 'Новосибирск',
  /** Радиус подтверждения присутствия на месте, метры. */
  checkinRadius: 200,
  socials: [
    { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@nsk.inside', icon: 'tiktok' as const },
    { id: 'vk', label: 'ВКонтакте', href: 'https://vk.ru/club242205162', icon: 'vk' as const },
    { id: 'rutube', label: 'Rutube', href: 'https://rutube.ru/channel/82967969/', icon: 'rutube' as const },
    {
      id: 'tiktok2',
      label: 'TikTok · nskvibesonly',
      href: 'https://www.tiktok.com/@nskvibesonly',
      icon: 'tiktok' as const,
    },
  ],
  partners: ['Отели-партнёры', 'Музеи НСК', 'Кофейни города'],
} as const

export const STORAGE_KEY = 'vokrug-nsk:v1'
