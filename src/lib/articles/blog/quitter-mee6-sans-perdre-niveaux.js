/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'quitter-mee6-sans-perdre-niveaux', en: 'leave-mee6-keep-levels' },
  date: '2026-12-11',
  author: 'Kotbo',
  modules: ['leveling'],
  series: 'community',
  text: {
    fr: {
      title: 'Quitter MEE6 sans perdre les niveaux',
      h1: 'Quitter MEE6 sans perdre les niveaux de tes membres',
      description:
        'Migrer de MEE6 vers un autre bot Discord sans remettre les niveaux à zéro : import du classement, rôles de récompense et bascule sans doublon.',
      lead: 'Ce qui retient la plupart des serveurs chez leur bot de niveaux, c’est la peur de tout remettre à zéro. L’XP vit dans la base de l’ancien bot, mais un classement public peut être repris proprement.',
      tldr: 'Pour quitter MEE6 sans perdre les niveaux de tes membres, rends temporairement ton classement MEE6 public, importe-le depuis l’onglet Importer du module Niveaux de Kotbo (gratuit), recrée tes rôles de récompense, puis coupe les niveaux MEE6. Tu peux même caler la courbe d’XP Kotbo sur celle de MEE6 à moins de 6 % près.',
      sections: [
        {
          h2: 'Ce que Kotbo sait importer (et comment)',
          body: 'La page Niveaux, onglet Importer, lit le classement de plusieurs bots. Quand la source donne un niveau, c’est le niveau et l’avancement qui sont repris, car les courbes d’XP diffèrent d’un bot à l’autre.',
          items: [
            { title: 'MEE6', body: 'Le classement doit être public : active « Rendre le classement public » dans les réglages Levels de MEE6, puis lance l’import.' },
            { title: 'DraftBot', body: 'Kotbo lit le classement web public du serveur sans manipulation manuelle.' },
            { title: 'Lurkr', body: 'Le classement web du serveur doit être accessible publiquement le temps de l’import.' },
            { title: 'Tatsu', body: 'Avec une clef d’API de ton serveur. Tatsu ne donne qu’un score, repris comme XP brute.' },
            {
              title: 'Un fichier JSON',
              body: 'Pour les autres bots, importe un fichier JSON listant chaque membre avec son XP ou son niveau.',
              link: { feature: 'leveling', label: 'Tout savoir sur les niveaux Kotbo' },
            },
          ],
          table: {
            caption: 'Compatibilité d’import des niveaux vers Kotbo',
            headers: ['Ancien bot', 'Méthode d’import', 'Prérequis', 'Données reprises'],
            rows: [
              ['MEE6', 'Import direct dans le dashboard', 'Classement public activé', 'Niveau + avancement'],
              ['DraftBot', 'Import direct dans le dashboard', 'Classement web public', 'Niveau + avancement'],
              ['Lurkr', 'Import direct dans le dashboard', 'Classement web public', 'Niveau + avancement'],
              ['Tatsu', 'Import par clé API serveur', 'Clé API Tatsu valide', 'Score en XP brute'],
              ['Autre bot', 'Import JSON', 'Export pseudo/ID + XP ou niveau', 'Niveau ou XP'],
            ],
          },
        },
        {
          h2: 'La migration pas à pas, sans interruption',
          body: 'Garde l’ancien bot en place jusqu’à la dernière étape pour ne rater aucun message pendant la transition.',
          steps: [
            { title: 'Ajoute Kotbo sur le serveur', body: 'Laisse les annonces de niveau éteintes dans Kotbo au début pour éviter que deux bots félicitent le même membre.' },
            { title: 'Rends le classement public', body: 'Active l’option publique dans les réglages Levels de ton ancien bot (tu pourras la refermer après).' },
            { title: 'Lance l’import', body: 'Ouvre Niveaux → Importer dans le dashboard Kotbo, lance la lecture puis vérifie le résultat sur trois ou quatre membres actifs.' },
            { title: 'Recrée les rôles de récompense', body: 'Un niveau, un rôle. À l’installation, Kotbo repère déjà les rôles dont le nom contient un numéro de niveau.' },
            { title: 'Cale la courbe d’XP si besoin', body: 'Active l’option de courbe compatible MEE6 (reproduite à moins de 6 % près) pour que la vitesse de montée reste familière.' },
            { title: 'Coupe l’ancien bot et préviens le serveur', body: 'Désactive le module Levels dans MEE6, active celui de Kotbo et poste une annonce rapide avec le nouveau classement.' },
          ],
        },
        {
          h2: 'Ce qui ne se reprend pas automatiquement',
          body: 'Autant prévenir ton staff et tes membres avant de basculer pour éviter les surprises.',
          points: [
            'Les fonds et visuels personnalisés de cartes de rang sont à régler à nouveau dans Kotbo',
            'Les classements d’Arcane et d’Amari ne se lisent pas hors de leur site sans export : Kotbo ne contourne pas leurs protections',
            'Les réglages fins de multiplicateurs par rôle ou salon ignoré sont à reporter dans l’onglet Paramètres',
          ],
        },
        {
          h2: 'Profiter de la bascule pour alléger le serveur',
          body: 'Les niveaux, les rôles de récompense, la modération, les logs, l’accueil, les tickets et les giveaways de Kotbo sont tous dans l’offre gratuite. Tu peux migrer ces modules un par un et retirer complètement MEE6 dès que plus aucune fonction n’en dépend.',
        },
      ],
      faq: [
        { q: 'Peut-on transférer les niveaux MEE6 gratuitement ?', a: 'Oui. Le module Niveaux de Kotbo, son outil d’import et les rôles de récompense font partie de l’offre gratuite sans limite de durée.' },
        { q: 'Les niveaux seront-ils identiques après la migration ?', a: 'Le niveau atteint et la progression dans le niveau sont repris. L’XP totale affichée peut varier légèrement si tu gardes la courbe par défaut au lieu de la courbe MEE6.' },
        { q: 'Faut-il retirer MEE6 avant l’import ?', a: 'Non. Garde MEE6 présent jusqu’à ce que l’import et les rôles de récompense soient vérifiés dans Kotbo.' },
        { q: 'Que faire si mon classement MEE6 a des milliers de membres ?', a: 'L’import parcourt les pages publiques du classement ; vérifie simplement quelques profils en haut et en milieu de classement avant de couper MEE6.' },
      ],
    },
    en: {
      title: 'Leave MEE6 without losing levels',
      h1: 'Leave MEE6 without losing your members’ levels',
      description:
        'Move from MEE6 to another Discord bot without resetting levels: leaderboard import, role rewards and a switch with no duplicates.',
      lead: 'What keeps most servers on their leveling bot is the fear of starting over. XP lives in the old bot’s database, but a public leaderboard can be brought across cleanly.',
      tldr: 'To leave MEE6 without losing member levels, temporarily set your MEE6 leaderboard to public, import it from Kotbo’s free Leveling → Import tab, rebind your role rewards, then disable MEE6 leveling. You can also match Kotbo’s XP curve to MEE6 within 6%.',
      sections: [
        {
          h2: 'What Kotbo can import',
          body: 'The Import tab of the Leveling page reads leaderboards from several bots. When the source provides a level, Kotbo keeps both the level and level progress since XP curves vary across bots.',
          items: [
            { title: 'MEE6', body: 'The leaderboard must be public: enable the public leaderboard toggle in MEE6 Levels settings first.' },
            { title: 'DraftBot', body: 'Kotbo reads the server’s public web leaderboard directly.' },
            { title: 'Lurkr', body: 'Your server’s web leaderboard must be publicly visible during the import.' },
            { title: 'Tatsu', body: 'Using a Tatsu server API key. Tatsu exposes a raw score, imported as raw XP.' },
            {
              title: 'A JSON file',
              body: 'For any other bot, import a JSON file containing members and their XP or level.',
              link: { feature: 'leveling', label: 'See Kotbo Leveling details' },
            },
          ],
          table: {
            caption: 'Level import support in Kotbo',
            headers: ['Source bot', 'Import method', 'Requirement', 'Imported data'],
            rows: [
              ['MEE6', 'Built-in dashboard import', 'Public leaderboard enabled', 'Level + progress'],
              ['DraftBot', 'Built-in dashboard import', 'Public web leaderboard', 'Level + progress'],
              ['Lurkr', 'Built-in dashboard import', 'Public web leaderboard', 'Level + progress'],
              ['Tatsu', 'Server API key import', 'Valid Tatsu API key', 'Raw XP score'],
              ['Other bot', 'JSON file upload', 'JSON with user ID + XP/level', 'Level or XP'],
            ],
          },
        },
        {
          h2: 'Step-by-step migration without downtime',
          body: 'Keep the old bot active until the final step so no XP messages or duplicates occur.',
          steps: [
            { title: 'Add Kotbo to your server', body: 'Leave Kotbo level-up announcements off initially so two bots do not congratulate the same member.' },
            { title: 'Make the leaderboard public', body: 'Enable the public setting in your old leveling bot (you can close it afterwards).' },
            { title: 'Run the import', body: 'Open Leveling → Import in Kotbo’s dashboard, import the leaderboard and verify a handful of active members.' },
            { title: 'Rebind role rewards', body: 'One level, one role. During setup, Kotbo also detects roles whose names already include a level number.' },
            { title: 'Match the XP curve if desired', body: 'Enable MEE6-compatible curve pacing (within 6%) if you want members to level up at the familiar speed.' },
            { title: 'Turn off old leveling and announce', body: 'Disable Levels in MEE6, turn on Kotbo announcements and post a quick note for members.' },
          ],
        },
        {
          h2: 'What does not carry over automatically',
          body: 'Let your team know what needs a quick manual setup after switching.',
          points: [
            'Custom rank card backgrounds and fonts are chosen fresh in Kotbo',
            'Arcane and Amari leaderboards cannot be scraped outside their site: Kotbo does not bypass their limits',
            'Per-channel multipliers and ignored channels should be re-entered in Settings',
          ],
        },
        {
          h2: 'Use the switch to simplify the rest of your stack',
          body: 'Kotbo’s leveling, role rewards, moderation, logs, welcome messages, tickets and giveaways are all included in the free plan. Migrate each feature one at a time and remove MEE6 once nothing relies on it.',
        },
      ],
      faq: [
        { q: 'Can I transfer MEE6 levels for free?', a: 'Yes. Kotbo’s Leveling module, importer and role rewards are free with no time limit.' },
        { q: 'Will levels match identically?', a: 'Each member’s reached level and progress bar carry over. Total displayed XP may differ slightly unless you select the MEE6-compatible curve.' },
        { q: 'Should I remove MEE6 before importing?', a: 'No. Keep MEE6 on the server until you have verified the imported leaderboard in Kotbo.' },
        { q: 'Can I import from a custom JSON export?', a: 'Yes. The Import tab accepts a structured JSON list with member IDs, levels or XP.' },
      ],
    },
  },
};
