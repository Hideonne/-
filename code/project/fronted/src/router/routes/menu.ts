import {
  IconHome,
  IconAbout,
  IconSetting,
  IconUser,
  IconMoon,
  IconHomeActive,
  IconUserActive,
  IconMoonActive,
  IconSettingActive,
  IconAboutActive,
} from '@/assets/layout/menu'

const menuRoutes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: {
      title: 'Home',
      icon: IconHome,
      activeIcon: IconHomeActive,
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: {
      title: 'About',
      icon: IconAbout,
      activeIcon: IconAboutActive,
    },
  },
  {
    path: '/settings',
    name: 'settings',
    meta: {
      title: 'Settings',
      icon: IconSetting,
      activeIcon: IconSettingActive,
    },
    children: [
      {
        path: 'profile',
        name: 'settings-profile',
        component: () => import('@/views/settings/ProfileView.vue'),
        meta: {
          title: 'Profile',
          icon: IconUser,
          activeIcon: IconUserActive,
        },
      },
      {
        path: 'preferences',
        name: 'settings-preferences',
        component: () => import('@/views/settings/PreferencesView.vue'),
        meta: {
          title: 'Preferences',
          icon: IconMoon,
          activeIcon: IconMoonActive,
        },
      },
    ],
  },
]

export default menuRoutes
