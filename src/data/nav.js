// nav.js — the "More about us" menu, in display order. Every page other
// than the homepage is reached from here (and the footer, which reuses
// this list). `external: true` entries open in a new tab.
export const menuItems = [
  { label: '53rd HCSC', to: '/council53' },
  { label: 'Council Archives', to: '/council52' },
  { label: 'Faculties', to: '/faculties' },
  { label: 'Common Room', to: '/common' },
  { label: 'Banner Painting Area', to: '/bpa' },
  { label: 'Student Leader Groups', to: '/leaders' },
  { label: 'CCAs', to: 'https://hwachongccas.wixsite.com/ccawebsite', external: true },
]

// Council years, newest first — the year switcher on every council page.
export const councilYears = [
  { label: '53rd', to: '/council53' },
  { label: '52nd', to: '/council52' },
  { label: '51st', to: '/council51' },
  { label: '50th', to: '/council50' },
  { label: '49th', to: '/council49' },
  { label: '48th', to: '/council48' },
]

export const faculties = [
  { key: 'apollo', name: 'Apollo', animal: 'Apollo: God of the Sun', to: '/apollo' },
  { key: 'ares', name: 'Ares', animal: 'Ares: God of War', to: '/ares' },
  { key: 'artemis', name: 'Artemis', animal: 'Artemis: Goddess of the Hunt', to: '/artemis' },
  { key: 'athena', name: 'Athena', animal: 'Athena: Goddess of Wisdom', to: '/athena' },
]

export const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/hcunite/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@TheHCunite' },
  { label: 'Facebook', href: 'https://www.facebook.com/hcunite/' },
]
