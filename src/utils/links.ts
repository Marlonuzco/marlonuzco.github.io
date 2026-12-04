import type { Language } from '@/services/i18n/types';

export const contactLinks = {
  email: 'mailto:marlonjoseuzca@gmail.com',
  github: 'https://github.com/Marlonuzco',
  githubFoco: 'https://github.com/muzcateguifocoenobra',
  linkedin: 'https://www.linkedin.com/in/marlon-uzc%C3%A1tegui-61a0a123b/',
} as const;

export const getCvPath = (language: Language): string =>
  `${import.meta.env.BASE_URL}cv/marlon-uzcategui-cv-${language}.pdf`;

export const portraitSources = {
  jpg: `${import.meta.env.BASE_URL}images/marlon.jpg`,
  webp: `${import.meta.env.BASE_URL}images/marlon.webp`,
} as const;
