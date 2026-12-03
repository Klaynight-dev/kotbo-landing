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
};
