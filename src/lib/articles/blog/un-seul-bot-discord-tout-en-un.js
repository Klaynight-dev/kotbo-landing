/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'un-seul-bot-discord-tout-en-un', en: 'all-in-one-discord-bot' },
  date: '2027-01-05',
  author: 'Kotbo',
  modules: ['analytics'],
  text: {
    fr: {
      title: 'Bot Discord tout-en-un : remplacer cinq bots',
      h1: 'Remplacer cinq bots Discord par un seul : méthode et limites',
      description:
        'Passer à un bot Discord tout-en-un : faire l’inventaire, ce que couvre l’offre gratuite de Kotbo, migrer sans casse et savoir quand garder plusieurs bots.',
      lead: 'Un bot pour la modération, un pour les niveaux, un pour les tickets, un pour les giveaways : chacun a ses permissions, son dashboard et sa panne. Regrouper peut simplifier, à condition de le faire par étapes',
      sections: [
        {
          h2: 'Faire l’inventaire',
          body: 'Note pour chaque bot ce que tu utilises vraiment',
          points: [
            'Les fonctions actives et les salons concernés',
            'Les permissions accordées, surtout Administrateur',
            'Les données à ne pas perdre : niveaux, sanctions, tickets',
            'Les commandes que tes membres connaissent',
          ],
        },
        {
          h2: 'Ce que l’offre gratuite de Kotbo couvre',
          body: 'Sans limite de durée, avec des plafonds sur certains éléments comme les formulaires et les sauvegardes',
          items: [
            { title: 'Modération et sécurité', body: 'Sanctions, AutoMod, logs, anti-raid, vérification, pseudos et doubles comptes' },
            { title: 'Accueil et contenu', body: 'Bienvenue, rôles à réaction, règlement, embeds, réponses automatiques, fils automatiques et formulaires' },
            { title: 'Communauté', body: 'Niveaux, tickets, giveaways, événements, suggestions, starboard et jeux' },
            { title: 'Suivi et intégrations', body: 'Statistiques sur 7 jours, YouTube, Twitch, actualités et rappel de bump' },
          ],
        },
        {
          h2: 'Migrer sans casse',
          body: 'Une fonction à la fois',
          steps: [
            { title: 'Commence par ce qui n’a pas de données', body: 'Bienvenue, rôles, réponses automatiques' },
            { title: 'Importe ensuite', body: 'Les niveaux et les sanctions quand l’ancien bot le permet' },
            { title: 'Désactive le doublon aussitôt', body: 'Deux bots sur la même fonction se marchent dessus' },
            { title: 'Retire le bot devenu inutile', body: 'Ses permissions disparaissent avec lui' },
          ],
        },
        {
          h2: 'Quand garder plusieurs bots',
          body: 'Un bot unique est aussi un point de panne unique. Garde un outil spécialisé s’il fait mieux quelque chose dont tu dépends, et vérifie dans les offres quelles fonctions demandent un abonnement, notamment la gestion avancée du staff et l’IA',
        },
      ],
      faq: [
        { q: 'Un bot tout-en-un est-il plus sûr ?', a: 'Moins de bots, c’est moins d’accès à surveiller. La sécurité dépend toujours des permissions que tu accordes' },
        { q: 'Faut-il tout activer ?', a: 'Non. Active seulement les modules dont tu as besoin' },
        { q: 'Kotbo est-il entièrement gratuit ?', a: 'Non. Une offre gratuite couvre l’essentiel et une offre Plus ajoute d’autres modules' },
      ],
    },
    en: {
      title: 'All-in-one Discord bot: replace five bots',
      h1: 'Replace five Discord bots with one: method and limits',
      description:
        'Move to an all-in-one Discord bot: take stock, what Kotbo’s free plan covers, migrate safely and know when to keep several bots.',
      lead: 'One bot for moderation, one for levels, one for tickets, one for giveaways: each has its permissions, its dashboard and its outages. Merging can simplify, as long as you do it in steps',
      sections: [
        {
          h2: 'Take stock',
          body: 'For each bot, note what you actually use',
          points: [
            'Active features and the channels involved',
            'Granted permissions, especially Administrator',
            'Data you cannot lose: levels, sanctions, tickets',
            'Commands your members know',
          ],
        },
        {
          h2: 'What Kotbo’s free plan covers',
          body: 'No time limit, with caps on some items such as forms and backups',
          items: [
            { title: 'Moderation and security', body: 'Sanctions, AutoMod, logs, anti-raid, verification, nicknames and alt accounts' },
            { title: 'Welcome and content', body: 'Welcome, reaction roles, rules, embeds, auto replies, auto threads and forms' },
            { title: 'Community', body: 'Levels, tickets, giveaways, events, suggestions, starboard and games' },
            { title: 'Tracking and integrations', body: '7-day statistics, YouTube, Twitch, news and bump reminders' },
          ],
        },
        {
          h2: 'Migrate safely',
          body: 'One feature at a time',
          steps: [
            { title: 'Start with what holds no data', body: 'Welcome, roles, auto replies' },
            { title: 'Then import', body: 'Levels and sanctions when the old bot allows it' },
            { title: 'Turn off the duplicate right away', body: 'Two bots on one feature get in each other’s way' },
            { title: 'Remove the bot you no longer need', body: 'Its permissions go with it' },
          ],
        },
        {
          h2: 'When to keep several bots',
          body: 'A single bot is also a single point of failure. Keep a specialist tool if it does something you rely on better, and check in the plans which features need a subscription, notably advanced staff management and AI',
        },
      ],
      faq: [
        { q: 'Is an all-in-one bot safer?', a: 'Fewer bots means less access to watch. Safety still depends on the permissions you grant' },
        { q: 'Should I enable everything?', a: 'No. Enable only the modules you need' },
        { q: 'Is Kotbo entirely free?', a: 'No. A free plan covers the essentials and a Plus plan adds other modules' },
      ],
    },
  },
};
