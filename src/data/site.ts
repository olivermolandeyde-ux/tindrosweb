// SPDX-License-Identifier: Apache-2.0

export const SITE = {
  name: 'Tindr',
  product: 'Varde',
  title: 'Tindr & Varde',
  origin: 'https://tindr.konfidensiell.no',
  description:
    'Varde is the programming language made for Tindr, the original desktop operating system. Explore the language, the OS, and the route from V0 to V15.',
  ogImage: '/art/og.png',
} as const;

export interface NavItem {
  href: string;
  label: string;
  index: string;
  emphasis?: boolean;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/varde', label: 'Varde', index: '01' },
  { href: '/tindr', label: 'Tindr OS', index: '02' },
  { href: '/roadmap', label: 'Roadmap', index: '03' },
  { href: '/field-guide', label: 'Field guide', index: '04' },
  { href: '/download', label: 'Get Tindr', index: '05', emphasis: true },
];

export interface FooterGroup {
  title: string;
  links: readonly { href: string; label: string }[];
}

export const FOOTER_GROUPS: readonly FooterGroup[] = [
  {
    title: 'Explore',
    links: [
      { href: '/varde', label: 'The Varde language' },
      { href: '/tindr', label: 'The Tindr operating system' },
      { href: '/roadmap', label: 'Roadmap V0–V15' },
      { href: '/field-guide', label: 'Field guide & glossary' },
      { href: '/download', label: 'Downloads' },
    ],
  },
  {
    title: 'Inside the language',
    links: [
      { href: '/varde#why', label: 'Why Varde exists' },
      { href: '/varde#compiler', label: 'How the compiler works' },
      { href: '/varde#self-hosting', label: 'Self-hosting, stage by stage' },
      { href: '/varde#rules', label: 'Rules of the road' },
    ],
  },
  {
    title: 'Inside the system',
    links: [
      { href: '/tindr#architecture', label: 'Architecture' },
      { href: '/tindr#principles', label: 'Principles' },
      { href: '/tindr#promises', label: 'The ten promises' },
      { href: '/tindr#snapshot', label: 'Public snapshot' },
    ],
  },
];
