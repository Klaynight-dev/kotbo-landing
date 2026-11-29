/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'quitter-mee6-sans-perdre-niveaux', en: 'leave-mee6-keep-levels' },
  date: '2026-12-11',
  author: 'Kotbo',
  modules: ['leveling'],
  text: {
    fr: {
      title: 'Quitter MEE6 sans perdre les niveaux',
      h1: 'Quitter MEE6 sans perdre les niveaux de tes membres',
      description:
        'Migrer de MEE6 vers un autre bot Discord sans remettre les niveaux à zéro : import du classement, rôles de récompense et bascule sans doublon.',
      lead: 'Ce qui retient la plupart des serveurs chez leur bot de niveaux, c’est la peur de tout remettre à zéro. L’XP vit dans la base de l’ancien bot, mais un classement public peut être repris',
      sections: [
        {
          h2: 'Ce que Kotbo sait importer',
          body: 'La page Niveaux, onglet Importer, lit le classement de plusieurs bots. Quand la source donne un niveau, c’est le niveau et l’avancement qui sont repris, car les courbes d’XP diffèrent d’un bot à l’autre',
          items: [
            { title: 'MEE6', body: 'Le classement doit être public : active « Rendre le classement public » dans les réglages Levels de MEE6' },
            { title: 'DraftBot', body: 'Kotbo lit le classement public du serveur' },
            { title: 'Lurkr', body: 'Le classement web du serveur doit être public' },
            { title: 'Tatsu', body: 'Avec une clef d’API de ton serveur. Tatsu ne donne qu’un score, repris comme XP brute' },
            { title: 'Un fichier', body: 'Pour les autres cas, un fichier JSON avec les membres et leur XP ou leur niveau' },
          ],
        },
        {
          h2: 'La migration pas à pas',
          body: 'Garde l’ancien bot en place jusqu’à la dernière étape',
          steps: [
            { title: 'Ajoute Kotbo', body: 'Sans activer tout de suite les annonces de niveau, pour éviter les doublons' },
            { title: 'Rends le classement public', body: 'Dans l’ancien bot' },
            { title: 'Importe', body: 'Page Niveaux, onglet Importer, puis vérifie le résultat sur quelques membres' },
            { title: 'Recrée les rôles de récompense', body: 'Un niveau, un rôle. Kotbo repère aussi les rôles dont le nom porte un niveau' },
            { title: 'Coupe les niveaux de l’ancien bot', body: 'Puis active ceux de Kotbo et préviens tes membres' },
          ],
        },
        {
          h2: 'Ce qui ne se reprend pas',
          body: 'Autant le savoir avant',
          points: [
            'Les cartes de rang personnalisées sont à refaire',
            'Les classements d’Arcane et d’Amari ne se lisent pas hors de leur site : Kotbo ne les contourne pas',
            'Les réglages de messages et de multiplicateurs se règlent à nouveau',
          ],
        },
        {
          h2: 'Le reste de la bascule',
          body: 'Les niveaux, la modération, les logs, l’accueil, les tickets et les giveaways de Kotbo sont dans l’offre gratuite. Passe les fonctions une par une et retire l’ancien bot quand plus rien n’en dépend',
        },
      ],
      faq: [
        { q: 'Peut-on transférer les niveaux MEE6 gratuitement ?', a: 'Le module Niveaux de Kotbo est gratuit. Le classement MEE6 doit être public le temps de l’import' },
        { q: 'Les niveaux seront-ils identiques ?', a: 'Le niveau atteint est repris. L’XP affichée peut différer, les courbes n’étant pas les mêmes' },
        { q: 'Faut-il retirer MEE6 avant l’import ?', a: 'Non. Garde-le jusqu’à ce que le résultat soit vérifié' },
      ],
    },
    en: {
      title: 'Leave MEE6 without losing levels',
      h1: 'Leave MEE6 without losing your members’ levels',
      description:
        'Move from MEE6 to another Discord bot without resetting levels: leaderboard import, role rewards and a switch with no duplicates.',
      lead: 'What keeps most servers on their leveling bot is the fear of starting over. XP lives in the old bot’s database, but a public leaderboard can be brought across',
      sections: [
        {
          h2: 'What Kotbo can import',
          body: 'The Import tab of the leveling page reads the leaderboard of several bots. When the source gives a level, the level and progress are kept, since XP curves differ between bots',
          items: [
            { title: 'MEE6', body: 'The leaderboard must be public: turn on the public leaderboard option in MEE6’s Levels settings' },
            { title: 'DraftBot', body: 'Kotbo reads the server’s public leaderboard' },
            { title: 'Lurkr', body: 'The server’s web leaderboard must be public' },
            { title: 'Tatsu', body: 'With an API key from your server. Tatsu only gives a score, imported as raw XP' },
            { title: 'A file', body: 'For other cases, a JSON file with members and their XP or level' },
          ],
        },
        {
          h2: 'The migration, step by step',
          body: 'Keep the old bot until the last step',
          steps: [
            { title: 'Add Kotbo', body: 'Without turning level announcements on yet, to avoid duplicates' },
            { title: 'Make the leaderboard public', body: 'In the old bot' },
            { title: 'Import', body: 'Leveling page, Import tab, then check a few members' },
            { title: 'Recreate role rewards', body: 'One level, one role. Kotbo also spots roles with a level in their name' },
            { title: 'Turn off the old leveling', body: 'Then turn on Kotbo’s and tell your members' },
          ],
        },
        {
          h2: 'What does not carry over',
          body: 'Better to know beforehand',
          points: [
            'Custom rank cards need to be redone',
            'Arcane and Amari leaderboards cannot be read outside their site: Kotbo does not work around that',
            'Message and multiplier settings are set again',
          ],
        },
        {
          h2: 'The rest of the switch',
          body: 'Kotbo’s leveling, moderation, logs, welcome, tickets and giveaways are in the free plan. Move features one at a time and remove the old bot when nothing depends on it',
        },
      ],
      faq: [
        { q: 'Can I transfer MEE6 levels for free?', a: 'Kotbo’s leveling module is free. The MEE6 leaderboard must be public during the import' },
        { q: 'Will levels be identical?', a: 'The level reached is kept. Displayed XP may differ, since curves are not the same' },
        { q: 'Should I remove MEE6 before importing?', a: 'No. Keep it until you have checked the result' },
      ],
    },
  },
};
