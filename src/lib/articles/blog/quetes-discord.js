/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'quetes-discord', en: 'discord-quests-bot' },
  date: '2027-02-26',
  author: 'Kotbo',
  modules: ['quests'],
  series: 'community',
  text: {
    fr: {
      title: 'Quêtes Discord : missions de serveur vs Discord Quests',
      h1: 'Quêtes sur un serveur Discord : missions quotidiennes avec un bot (et différence avec Discord Quests)',
      description:
        'Quêtes de serveur Discord quotidiennes et hebdomadaires avec Kotbo (à ne pas confondre avec les Discord Quests officielles) : objectifs, filtres et récompenses.',
      lead: 'Quand on cherche « quêtes Discord », deux fonctions totalement différentes portent presque le même nom : les Discord Quests officielles sponsorisées par des jeux, et les quêtes de serveur gérées par un bot pour animer une communauté. Voici comment distinguer les deux et créer tes propres quêtes quotidiennes, hebdomadaires ou d’équipe avec Kotbo',
      tldr: 'Les Discord Quests officielles sont des campagnes sponsorisées de Discord pour gagner des Orbs ou des décorations de profil, impossibles à configurer par un admin. Pour donner des missions quotidiennes, hebdomadaires ou par clan à tes membres (messages, vocal, réactions, fils, +rep, RPG), le module Quêtes de Kotbo verse automatiquement XP, pièces, rôles ou objets dès que l’objectif est atteint',
      sections: [
        {
          h2: 'Quêtes Kotbo vs Discord Quests',
          body: 'Avant d’installer quoi que ce soit, vérifie de quelles quêtes tu as besoin, car Discord utilise déjà le mot « Quests » dans son client',
          table: {
            caption: 'Différence entre Discord Quests officielles et quêtes de serveur Kotbo',
            headers: ['Critère', 'Discord Quests officielles', 'Module Quêtes de Kotbo'],
            rows: [
              ['Qui les crée', 'Discord et des studios/marques partenaires', 'Le staff de ton serveur dans dash.kotbo.fr'],
              ['Objectifs', 'Jouer à un jeu, streamer ou regarder une bande-annonce', 'Activité sur ton serveur (chat, vocal, réactions, fils, RPG…)'],
              ['Récompenses', 'Discord Orbs, essais Nitro, décorations de profil', 'XP de niveau, pièces, rôles Discord, objets RPG, entrées giveaway'],
              ['Suivi pour les membres', 'Onglet Quêtes de l’application Discord', 'Commande /quests list sur ton serveur'],
            ],
          },
        },
        {
          h2: 'Missions personnelles et d’équipe',
          body: 'Dans Kotbo, le module Quêtes (inclus dans l’offre Plus) tourne même si l’économie est éteinte : tu peux ne distribuer que de l’XP de niveau, des rôles temporaires ou un message de félicitations. Huit modèles prêts à l’emploi lancent tes premières quêtes en deux minutes',
          items: [
            { title: 'Quêtes quotidiennes ou hebdomadaires', body: 'Fenêtre réglable sur 24 heures, 168 heures ou une durée libre de 1 à 720 heures. Une quête ordinaire paie au plus une fois toutes les 24 heures ; en mode répétable, le compteur repart aussitôt à zéro' },
            { title: 'Quêtes d’équipe (clan ou guilde RPG)', body: 'Toute une équipe additionne ses actions sur la même fenêtre, et les récompenses se partagent au prorata de la contribution réelle de chacun' },
            { title: 'Quêtes enchaînées et méta-quêtes', body: 'Tu peux exiger qu’une quête prérequise soit terminée avant d’en débloquer une autre, ou créer une quête bonus « terminer N quêtes »' },
            { title: 'Versement automatique sans réclamation', body: 'Dès que l’action du membre atteint la cible, la récompense tombe toute seule, sans bouton à cliquer' },
          ],
          links: [
            { href: '/blog/rendre-serveur-discord-actif', label: 'Combiner quêtes, drops et salons fun pour animer le serveur' },
          ],
        },
        {
          h2: 'Éviter le farm avec les conditions',
          body: 'Donner 50 pièces pour « envoyer 30 messages » sans filtre pousse vite au flood dans #commandes. L’éditeur de quêtes Kotbo embarque des conditions précises pour cibler la vraie participation',
          points: [
            'Filtrer par salons inclus, salons exclus ou catégories entières (les fils héritent des filtres de leur salon parent)',
            'Restreindre à certains rôles ou exclure des rôles précis',
            'Exiger une longueur minimale de message, un mot-clé, une pièce jointe, un lien ou une mention',
            'Limiter les créneaux à certains jours de la semaine ou à une plage horaire du serveur, plus des dates de début et de fin pour les événements saisonniers',
          ],
        },
        {
          h2: 'Créer trois quêtes équilibrées',
          body: 'Inutile de submerger les membres avec vingt objectifs dès le premier jour. Trois missions complémentaires couvrent la majorité des profils',
          steps: [
            { title: 'Une quotidienne courte sur l’écrit', body: 'Exemple : 20 messages d’au moins 35 caractères dans les salons de discussion (hors #bots), récompense en XP de niveau et quelques pièces' },
            { title: 'Une quotidienne sur le lien social', body: 'Exemple : 15 réactions, 3 réponses à d’autres membres ou 1 +rep donné dans la journée, pour encourager l’entraide plutôt que le monologue' },
            { title: 'Une hebdomadaire vocale ou communautaire', body: 'Exemple : 60 minutes en vocal, 3 participations à des giveaways ou 1 suggestion envoyée dans la semaine, avec un rôle temporaire de 7 jours ou une entrée giveaway bonus' },
          ],
          links: [
            { href: '/blog/bot-economie-discord', label: 'Calibrer les récompenses en pièces avec ton économie' },
          ],
        },
        {
          h2: 'Suivre sa progression avec /quests list',
          body: 'Les membres consultent à tout moment leurs objectifs en cours grâce à une seule commande discrète',
          commands: [
            { name: '/quests list', body: 'Affiche un message visible uniquement par le membre, rangé par Quotidiennes, Hebdomadaires et Quêtes d’équipe, avec barre de progression, récompenses et compte à rebours avant réinitialisation' },
          ],
          links: [
            { href: '/blog/saisons-classement-discord', label: 'Relier les quêtes aux saisons de classement XP' },
          ],
        },
      ],
      faq: [
        {
          q: 'Quelle est la différence entre Discord Quests et un bot de quêtes ?',
          a: 'Les Discord Quests officielles sont des campagnes publicitaires de Discord (jouer ou regarder un trailer pour gagner des Orbs). Un bot comme Kotbo ajoute des quêtes internes propres à ton serveur pour récompenser l’activité de ta communauté',
        },
        {
          q: 'Faut-il activer l’économie pour utiliser les quêtes Kotbo ?',
          a: 'Non. Le module Quêtes fonctionne sans l’économie ni même les niveaux : tu peux récompenser par rôle Discord (permanent ou temporaire), entrée de giveaway, message automatique, XP de niveau ou pièces si l’économie est active',
        },
        {
          q: 'Les membres doivent-ils cliquer quelque part pour récupérer leur récompense ?',
          a: 'Non. Dans Kotbo, les récompenses de quête se versent automatiquement au moment exact où l’action atteint l’objectif',
        },
        {
          q: 'Comment empêcher les membres de valider une quête en spammant un salon ?',
          a: 'Exclus #spam et #bots dans les conditions de la quête, impose une longueur minimale aux messages comptés, ou demande une réponse, une pièce jointe ou une plage horaire précise',
        },
      ],
    },
    en: {
      title: 'Discord Quests Bot: Daily & Weekly Server Missions',
      h1: 'Server quests on Discord: daily and weekly bot missions (vs official Discord Quests)',
      description:
        'Set up daily, weekly and team quests on your Discord server with Kotbo, and see how custom bot quests differ from official sponsored Discord Quests and Orbs.',
      lead: 'Searching for Discord quests brings up two unrelated systems: Discord’s official sponsored campaigns that award Orbs, and custom server missions built by admins to reward community activity. Here is how they differ and how to run daily, weekly and team quests with Kotbo',
      tldr: 'Official Discord Quests are sponsored platform tasks (playing games or watching trailers for Orbs and profile cosmetics) that server owners cannot customize. Kotbo’s Quests module lets you build server-specific daily, weekly, repeatable or team missions with channel, role and message-length filters, paying out XP, coins, roles, items or giveaway entries automatically',
      sections: [
        {
          h2: 'Bot quests vs official Discord Quests',
          body: 'Before configuring anything, separate Discord’s platform-wide promotional quests from custom server quests managed by a bot',
          table: {
            caption: 'Official Discord Quests vs Kotbo Server Quests',
            headers: ['Feature', 'Official Discord Quests', 'Kotbo Quests module'],
            rows: [
              ['Created by', 'Discord and partnered game/brand sponsors', 'Your server staff in dash.kotbo.fr'],
              ['Objectives', 'Play a game, stream to friends or watch a trailer', 'Server actions (messages, voice, reactions, threads, RPG…)'],
              ['Rewards', 'Discord Orbs, Nitro trials, avatar decorations', 'Level XP, coins, Discord roles, RPG items, giveaway entries'],
              ['Where members check them', 'Discord’s built-in Quest Hub', '/quests list on your server'],
            ],
          },
        },
        {
          h2: 'Personal, repeatable and team quests',
          body: 'Kotbo’s Quests module (part of the Plus plan) works standalone even if Economy or Leveling are turned off, and ships with eight starter templates covering chat, voice, giveaways, streaks and invites',
          items: [
            { title: 'Daily, weekly or custom windows', body: 'Pick 24-hour daily cycles, 168-hour weekly cycles or any custom window from 1 to 720 hours. Regular personal quests pay at most once per 24 hours; repeatable quests reset straight to zero on completion' },
            { title: 'Clan and RPG guild team quests', body: 'Members contribute toward a shared target on the same clock, and payouts split proportionally based on each person’s real share' },
            { title: 'Prerequisites and meta quests', body: 'Lock advanced quests behind an earlier quest, or add a “complete N quests” bonus tier' },
            { title: 'Automatic payouts', body: 'Rewards drop the moment the qualifying action hits the target, with zero manual claim step' },
          ],
          links: [
            { href: '/en/blog/make-discord-server-active', label: 'Combine quests, drops and fun channels to keep chat lively' },
          ],
        },
        {
          h2: 'Preventing quest farming with rules',
          body: 'Rewarding “send 50 messages” with no conditions invites instant spam in #bot-commands. Kotbo’s quest builder lets you narrow down what actually counts',
          points: [
            'Include or exclude specific channels and categories (threads inherit their parent channel rules)',
            'Require specific member roles or exclude staff and muted roles',
            'Set a minimum character length, required keywords, attachment, link or mention checks',
            'Restrict active days of the week, server hours of the day and start/end dates for seasonal campaigns',
          ],
        },
        {
          h2: 'A starter set of three server quests',
          body: 'Launching twenty objectives at once overwhelms regulars. Start with three balanced missions that reward different habits, from chatting to helping newcomers or joining voice',
          steps: [
            { title: 'One short daily chat mission', body: 'Example: 20 messages of at least 35 characters in main discussion channels (excluding #bots), paying Leveling XP and a modest coin bonus' },
            { title: 'One daily social interaction quest', body: 'Example: 15 reactions, 3 message replies or 1 +rep given, nudging members to talk with others rather than posting alone' },
            { title: 'One weekly voice or community goal', body: 'Example: 60 voice minutes, 3 giveaways entered or 1 suggestion submitted during the week, paying a 7-day role or a bonus giveaway entry' },
          ],
          links: [
            { href: '/en/blog/discord-economy-bot', label: 'Keep quest coin payouts balanced with your server economy' },
          ],
        },
        {
          h2: 'Reward types beyond coins',
          body: 'Pushing only virtual currency into every quest causes inflation fast if your shop is small. Kotbo lets you mix up to eight rewards per quest so members care about goals even without an active economy',
          points: [
            'Leveling XP added directly to the member’s server level progression, or RPG XP for adventure players',
            'Permanent or timed Discord roles (set in hours) for temporary perks, color access or VIP channels',
            'Direct giveaway entries into an active giveaway, plus custom RPG items and clan points',
            'An automated congratulation message in a chosen channel or by direct message using variables for the member, quest name and target',
          ],
        },
        {
          h2: 'Checking progress with /quests list',
          body: 'Members view their active missions and remaining time inside Discord through a single private command',
          commands: [
            { name: '/quests list', body: 'Sends an ephemeral list grouped by Daily, Weekly and Team quests, showing progress bars, rewards and countdown timers' },
          ],
          links: [
            { href: '/en/blog/discord-leaderboard-seasons', label: 'Tie XP quests into timed leaderboard seasons' },
          ],
        },
      ],
      faq: [
        {
          q: 'How are server bot quests different from official Discord Quests?',
          a: 'Official Discord Quests are brand-sponsored promotions inside Discord that reward Orbs and cosmetics. A bot like Kotbo lets server admins create custom daily, weekly and team quests tied to server activity',
        },
        {
          q: 'Can you run Kotbo quests without enabling the Economy module?',
          a: 'Yes. Quests run on their own and can reward Discord roles (permanent or timed), Leveling XP, giveaway entries, automated messages or coins if Economy is active',
        },
        {
          q: 'Do members have to claim quest rewards manually?',
          a: 'No. Kotbo grants rewards automatically on the action that finishes the quest target',
        },
        {
          q: 'How do you stop members from spamming chat to finish a message quest?',
          a: 'Exclude #spam and #bots in the quest conditions, set a minimum message length, or require replies, attachments or specific channels',
        },
      ],
    },
  },
};
