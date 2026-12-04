/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'recompense-quotidienne-discord', en: 'discord-daily-reward' },
  date: '2027-03-11',
  author: 'Kotbo',
  modules: ['economy'],
  series: 'community',
  text: {
    fr: {
      title: 'Récompense quotidienne Discord (/daily) : séries sans spam',
      h1: 'Récompense quotidienne sur Discord : régler /daily et les séries sans spammer le chat',
      description:
        'Configurer une récompense quotidienne Discord (/daily) avec séries progressives, délai de 20 h et restriction de salon pour éviter le spam dans le général.',
      lead: 'Une commande /daily donne aux membres une raison simple de repasser sur le serveur chaque jour. Discord n’intègre aucun bonus de connexion quotidien par serveur : il faut un bot économie. Le piège classique arrive dès le premier soir, quand cinquante personnes tapent /daily au milieu des discussions dans #général. Voici comment régler les montants, la série de connexion et les restrictions de salon',
      tldr: 'Discord n’a pas de /daily natif. Dans Kotbo, /daily tire un gain entre deux bornes réglables, applique un délai par défaut de 20 heures et augmente la prime avec la série (+10 % par jour du 2e au 6e, puis +1 % jusqu’à +100 %), tout en se bloquant facilement hors du salon dédié',
      sections: [
        {
          h2: 'Ce que Discord propose sans bot',
          body: 'Discord ne dispose d’aucune récompense quotidienne par serveur, ni d’un compteur de séries de connexion propre à ta communauté. Les Quêtes Discord sont des promotions globales gérées par la plateforme. Sans bot, aucun membre ne touche de pièces virtuelles en tapant une commande journalière',
          points: [
            'Un bot économie suit le dernier passage de chaque membre et calcule la durée restante avant le prochain tirage',
            'Une série de jours consécutifs encourage la régularité sans obliger à rester connecté des heures',
            'Tu choisis le nom et l’emoji de la monnaie (KotboCoins par défaut) depuis le dashboard',
          ],
        },
        {
          h2: 'Comment fonctionne /daily dans Kotbo',
          body: 'Dans Kotbo (module Économie & RPG), la commande /daily tire une somme aléatoire entre un minimum et un maximum (1 à 1 000 000, par défaut 50 à 150 pièces), puis ajoute un bonus selon la série en cours, arrondi à l’unité inférieure',
          table: {
            caption: 'Progression du bonus de série sur un tirage de base à 100 pièces',
            headers: ['Jour consécutif', 'Calcul du bonus', 'Bonus appliqué', 'Gain final'],
            rows: [
              ['Jour 1', 'Départ de la série', '0 %', '100 pièces'],
              ['Jour 2', '+10 %', '+10 %', '110 pièces'],
              ['Jour 6', '5 jours à +10 %', '+50 %', '150 pièces'],
              ['Jour 16', '+50 % puis 10 jours à +1 %', '+60 %', '160 pièces'],
              ['Jour 56 et plus', 'Plafond maximal atteint', '+100 %', '200 pièces'],
            ],
          },
        },
        {
          h2: 'Délai de 20 h et tolérance de série',
          body: 'Un délai strict de 24 heures décale chaque réclamation de quelques minutes vers la nuit, jusqu’à faire rater une journée entière. Kotbo règle ce problème avec deux mécaniques précises dans Économie > Configuration',
          items: [
            { title: 'Recharge réglable de 1 à 168 heures', body: 'Par défaut, le délai vaut 20 heures. Un membre qui tape /daily à 20 h le lundi peut rejouer dès 16 h le mardi et garder son rythme du soir' },
            { title: 'Marge de 24 heures sur la série', body: 'La série continue tant que la réclamation intervient avant la fin de la recharge plus 24 heures de grâce (soit 44 heures au total avec le réglage de 20 h)' },
            { title: 'Réponse privée en attente', body: 'Si le membre tape /daily trop tôt, Kotbo répond en message éphémère visible par lui seul avec les heures et minutes restantes' },
          ],
          links: [
            { href: '/blog/bot-economie-discord', label: 'Vue complète du module Économie & RPG de Kotbo' },
          ],
        },
        {
          h2: 'Empêcher le spam dans le chat général',
          body: 'Même avec un délai de 20 heures, voir défiler des dizaines de réponses /daily dans #général coupe les conversations. Tu peux verrouiller la commande sur un salon dédié de deux façons complémentaires',
          steps: [
            { title: 'Crée un salon #commandes ou #bot', body: 'Regroupe les commandes slash d’économie et de jeux au même endroit, avec un mode lent de 5 ou 10 secondes si le serveur dépasse quelques centaines d’actifs' },
            { title: 'Restreins /daily dans Kotbo', body: 'Ouvre la page Commandes du dashboard Kotbo, cherche daily puis renseigne uniquement #commandes dans les salons autorisés (ou ajoute #général dans les salons bloqués)' },
            { title: 'Double avec les permissions Discord', body: 'Dans Paramètres du serveur > Intégrations > Kotbo, tu peux aussi désactiver la commande /daily partout sauf dans #commandes pour que Discord masque la saisie ailleurs' },
            { title: 'Coupe les jeux d’argent au besoin', body: 'Si /work, /dice ou /roulette encombrent aussi le chat, bloque-les hors de #commandes ou ferme chaque jeu séparément dans la page Économie' },
          ],
        },
        {
          h2: 'Relier le /daily à une vraie dépense',
          body: 'Une récompense quotidienne sans objectif finit oubliée au bout de deux semaines. Donne un débouché immédiat aux pièces ramassées dès le premier jour',
          points: [
            'Place un rôle couleur ou temporaire dans /boutique autour de 700 à 1 200 pièces pour qu’un membre l’atteigne dès sa première semaine de /daily',
            'Ajoute /work (toutes les heures par défaut, 50 à 99 pièces + 10 par niveau RPG) et l’activité vocale ou texte si tu veux récompenser la présence en plus du clic quotidien',
            'Garde le plafond de série à +100 % en tête quand tu fixes les prix : un habitué gagne au maximum le double d’un nouveau joueur sur son /daily, pas dix fois plus',
          ],
          links: [
            { href: '/blog/boutique-discord', label: 'Créer une boutique /boutique et fixer les bons prix' },
            { href: '/blog/drops-discord', label: 'Compléter avec des drops aléatoires dans les salons' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment mettre une commande /daily sur Discord ?',
          a: 'Discord ne propose pas de /daily natif. Active le module Économie & RPG sur le dashboard Kotbo, règle la fourchette de gains et le délai dans l’onglet Configuration, puis tes membres tapent /daily',
        },
        {
          q: 'Pourquoi régler le /daily sur 20 heures au lieu de 24 heures ?',
          a: 'Avec 24 heures exactes, réclamer à 20 h 05 puis à 20 h 15 repousse l’horaire chaque jour jusqu’à sauter une nuit. Un délai de 20 heures laisse le membre réclamer à son heure habituelle',
        },
        {
          q: 'Comment restreindre /daily à un seul salon Discord ?',
          a: 'Va dans la page Commandes du dashboard Kotbo et ajoute ton salon #commandes aux salons autorisés pour daily, ou configure la règle directement dans Paramètres du serveur > Intégrations > Kotbo',
        },
        {
          q: 'Comment fonctionne le bonus de série sur Kotbo ?',
          a: 'La série ajoute +10 % par jour du 2e au 6e jour (+50 %), puis +1 % par jour jusqu’au plafond de +100 %. Une marge de 24 heures après la fin du délai évite de perdre sa série pour un léger retard',
        },
        {
          q: 'Les membres reçoivent-ils des pièces en parlant sans taper /daily ?',
          a: 'Oui, quand les modules Économie & RPG et Leveling & XP sont actifs, écrire dans les salons rapporte 1 à 4 pièces (1 minute de recharge) et parler en vocal sans être muet rapporte 3 à 10 pièces (toutes les 2 minutes)',
        },
      ],
    },
    en: {
      title: 'Discord Daily Reward (/daily): Streaks Without Spam',
      h1: 'Discord daily rewards: set up /daily streaks without flooding general chat',
      description:
        'Configure a Discord /daily reward with streaks, a 20-hour cooldown, and channel restrictions so daily check-ins never spam your main chat.',
      lead: 'A /daily command gives members an easy reason to open your server every morning. Discord does not include per-server daily login rewards, so you need an economy bot. The classic snag hits on day one, when dozens of members run /daily right inside #general. Here is how to tune payouts, streaks and channel rules cleanly',
      tldr: 'Discord has no native /daily command. In Kotbo, /daily rolls a reward within your configured range on a 20-hour default cooldown, scales streaks (+10% daily from day 2 to 6, then +1% up to +100% max), and locks to a single bot channel in seconds',
      sections: [
        {
          h2: 'What Discord offers without a bot',
          body: 'Discord has no built-in per-server daily check-in or streak counter. Discord Quests are platform-wide sponsored promotions rather than server currency tools. Without a bot, there is no automated way to reward members for checking in each day',
          points: [
            'An economy bot tracks each member’s last claim timestamp and calculates exact remaining wait time',
            'A consecutive-day streak rewards consistency without forcing members to grind messages for hours',
            'You control the currency name and emoji (KotboCoins by default) from the dashboard',
          ],
        },
        {
          h2: 'How /daily streaks work in Kotbo',
          body: 'Inside Kotbo (Economy & RPG module), /daily draws a random amount between your minimum and maximum (1 to 1,000,000, defaulting to 50 to 150 coins), then applies the streak multiplier rounded down to a whole number',
          table: {
            caption: 'Streak payout progression on a 100-coin base roll',
            headers: ['Streak day', 'Formula step', 'Bonus applied', 'Final payout'],
            rows: [
              ['Day 1', 'Streak starts', '0%', '100 coins'],
              ['Day 2', '+10%', '+10%', '110 coins'],
              ['Day 6', '5 days at +10%', '+50%', '150 coins'],
              ['Day 16', '+50% plus 10 days at +1%', '+60%', '160 coins'],
              ['Day 56 and beyond', 'Hard cap reached', '+100%', '200 coins'],
            ],
          },
        },
        {
          h2: 'Why a 20-hour cooldown beats 24 hours',
          body: 'A rigid 24-hour timer pushes every claim a few minutes later each day until a member misses a night and loses their streak. Kotbo handles this with two built-in settings under Economy > Configuration',
          items: [
            { title: 'Adjustable 1 to 168 hour timer', body: 'The default cooldown is 20 hours, so someone who claims at 8:00 PM on Monday can claim at 4:00 PM on Tuesday without creeping into midnight' },
            { title: '24-hour streak grace window', body: 'A streak stays alive as long as the member claims within the cooldown plus 24 hours (44 hours total on the default 20-hour timer)' },
            { title: 'Private cooldown replies', body: 'If someone runs /daily too early, Kotbo replies with an ephemeral message visible only to them showing the hours and minutes left' },
          ],
          links: [
            { href: '/en/blog/discord-economy-bot', label: 'Full walkthrough of Kotbo’s Economy & RPG module' },
          ],
        },
        {
          h2: 'Stop /daily from flooding main chat',
          body: 'Even with a 20-hour timer, fifty /daily embeds in #general derail conversations. Lock the command to a dedicated channel using two clean controls',
          steps: [
            { title: 'Create a #bot-commands channel', body: 'Keep /daily, /work and mini-games in one dedicated text channel, and turn on a 5- or 10-second slowmode if hundreds of members claim around reset' },
            { title: 'Restrict /daily inside Kotbo', body: 'Open the Commands page in Kotbo’s dashboard, search for daily and add #bot-commands to allowed channels (or add #general to blocked channels)' },
            { title: 'Hide it via Discord Integrations', body: 'In Discord Server Settings > Integrations > Kotbo, restrict /daily to #bot-commands so the slash command does not even appear in general chat' },
            { title: 'Tame gambling commands too', body: 'If /dice or /roulette also clutter chat, restrict them to #bot-commands or toggle each game off individually on the Economy page' },
          ],
        },
        {
          h2: 'Connect daily coins to real rewards',
          body: 'A daily streak dies out in two weeks if coins sit idle in a balance. Give members an early target they can actually reach within their first streak week',
          points: [
            'Price a starter color role or timed perk in /shop around 700 to 1,200 coins so a new member earns it in about a week of /daily claims',
            'Pair /daily with /work (default hourly cooldown, 50 to 99 coins plus 10 per RPG level) and passive chat/voice coin drops if you want active members to progress faster',
            'Remember the +100% streak cap when setting prices: a 60-day veteran earns at most double a day-one newcomer from /daily, keeping your economy fair',
          ],
          links: [
            { href: '/en/blog/discord-shop-bot', label: 'Set up /shop offers and price them without inflation' },
            { href: '/en/blog/discord-drops', label: 'Add random chat drops for bonus coins and XP' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I add a /daily reward command on Discord?',
          a: 'Discord has no built-in /daily command, so you need a bot. Enable Economy & RPG in Kotbo’s dashboard, configure your daily min, max and cooldown hours, and members can run /daily right away',
        },
        {
          q: 'Why set the Discord daily cooldown to 20 hours instead of 24?',
          a: 'A strict 24-hour timer causes daily drift every time a member claims slightly later than yesterday. A 20-hour timer lets members claim comfortably at the same time each day',
        },
        {
          q: 'How do I lock /daily to one Discord channel?',
          a: 'Use the Commands page in Kotbo’s dashboard to list only #bot-commands under allowed channels for daily, or configure channel permissions under Server Settings > Integrations > Kotbo',
        },
        {
          q: 'How does Kotbo’s /daily streak bonus calculate payouts?',
          a: 'Streaks add +10% per day from day 2 to day 6 (+50%), then +1% per day up to a +100% cap. A 24-hour grace period after cooldown expiry protects members who claim a little late',
        },
        {
          q: 'Do members also earn coins from chatting without /daily?',
          a: 'Yes, when both Economy & RPG and Leveling & XP are enabled, chatting earns 1 to 4 coins on a 1-minute cooldown and unmuted voice activity earns 3 to 10 coins on a 2-minute cooldown',
        },
      ],
    },
  },
};
