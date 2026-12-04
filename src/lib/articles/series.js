/**
 * Les dossiers thématiques du blog : regroupent les guides autour d'un même sujet de fond.
 * JS simple pour rester importable hors de Vite (`scripts/` et validation).
 */
export const SERIES = {
  alts: {
    fr: {
      name: 'Doubles comptes et contournement de ban',
      description: 'Repérer les comptes multiples et traiter les retours après un ban sans punir un innocent',
    },
    en: {
      name: 'Alt accounts and ban evasion',
      description: 'How to spot alt accounts on your server and handle ban evasion without punishing innocents',
    },
  },
  discord: {
    fr: {
      name: 'Les bases de Discord',
      description: 'Comprendre et régler les fonctions natives de Discord sur un serveur',
    },
    en: {
      name: 'Discord basics',
      description: 'How Discord’s built-in server settings work, from permissions and formatting to safety controls',
    },
  },
  community: {
    fr: {
      name: 'Vie et animation du serveur',
      description: 'Niveaux, économie, événements, drops et réglages pour garder des salons vivants sans forcer le spam',
    },
    en: {
      name: 'Community and server engagement',
      description: 'Levels, economy, events, drops and setups that keep channels active without encouraging spam',
    },
  },
  staff: {
    fr: {
      name: 'Gestion et organisation du staff',
      description: 'Grades, charte de modération, recrutement, absences, tutorat et suivi d’équipe',
    },
    en: {
      name: 'Discord staff management',
      description: 'Ranks, moderator handbooks, recruitment, time off, mentoring and team reviews',
    },
  },
  security: {
    fr: {
      name: 'Sécurité et prévention des arnaques',
      description: 'Bloquer les arnaques courantes, régler AutoMod et protéger ses membres et salons',
    },
    en: {
      name: 'Server security and scams',
      description: 'Stop common Discord scams, configure AutoMod and protect members and channels',
    },
  },
  growth: {
    fr: {
      name: 'Bots, stats et croissance',
      description: 'Choisir ses bots, lire ses courbes d’activité, nettoyer les salons et développer son serveur',
    },
    en: {
      name: 'Bots, analytics and growth',
      description: 'Pick the right bots, read server analytics, clean up dead channels and grow your community',
    },
  },
};
