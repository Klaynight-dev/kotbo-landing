/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'classement-discord', en: 'discord-leaderboard' },
  date: '2027-02-07',
  author: 'Kotbo',
  modules: ['leveling', 'economy'],
  series: 'community',
  text: {
    fr: {
      title: 'Classement Discord : texte, vocal, XP et économie',
      h1: 'Créer un classement Discord (texte, vocal, XP et économie) sans encourager le flood',
      description:
        'Créer un classement Discord juste (messages, vocal, XP, économie) : ce que propose Discord, réglages anti-flood, commandes et page web publique avec Kotbo.',
      lead: 'Afficher un classement motive souvent la discussion, mais un mauvais réglage transforme vite le salon général en concours de messages d’un mot. Discord ne publie aucun palmarès natif des membres : tout passe par un bot et par quelques garde-fous contre le spam',
      tldr: 'Discord n’offre pas de classement individuel sans bot. Dans Kotbo, /leaderboard classe par messages, temps vocal, activité mixte ou XP sur 7, 30 ou 90 jours (avec actualisation horaire en option), tandis que /top et /richest couvrent l’économie et le RPG ; les délais entre gains, le bonus de longueur et les exclusions coupent court au flood',
      sections: [
        {
          h2: 'Ce que Discord affiche sans bot',
          body: 'Discord ne propose aucun classement public des membres les plus actifs. Même lorsque ton serveur est éligible à Server Insights dans les paramètres de la communauté, les graphiques restent globaux et ne listent jamais les profils un par un. Sans bot, tu ne peux ni afficher un top 10 en salon, ni comparer le vocal et l’écrit, ni partager une page web de classement',
        },
        {
          h2: 'Quatre classements pour un serveur',
          body: 'Tout réduire à un seul compteur d’XP avantage toujours les mêmes profils. Séparer les vues rend le classement plus juste selon la vie réelle de ta communauté',
          items: [
            { title: 'Messages et vocal à part', body: 'Un serveur d’entraide vit surtout à l’écrit, alors qu’un serveur gaming passe ses soirées en vocal. Séparer les deux évite d’effacer ceux qui parlent au micro' },
            { title: 'Activité mixte récente', body: 'Sur 7 ou 30 jours, les nouveaux membres actifs montent vite au classement sans avoir à rattraper trois ans d’historique' },
            { title: 'XP et niveaux cumulés', body: 'L’historique complet récompense la fidélité sur le long terme et alimente les rôles de palier' },
            { title: 'Économie et RPG', body: 'Les soldes de monnaie et les scores de jeu donnent un classement parallèle, indépendant du nombre de messages' },
          ],
          links: [
            { href: '/blog/systeme-niveaux-xp-discord', label: 'Configurer le système de niveaux et la courbe d’XP' },
          ],
        },
        {
          h2: 'Éviter le flood avec des règles XP',
          body: 'Un membre qui envoie dix lignes « ok » à la suite ne doit pas gagner dix fois plus qu’un membre qui rédige une réponse utile. Sur la page Niveaux de dash.kotbo.fr, cinq réglages coupent l’envie de spammer',
          table: {
            caption: 'Réglages anti-flood recommandés pour un classement Discord',
            headers: ['Dérive courante', 'Réglage Kotbo', 'Valeur conseillée au départ'],
            rows: [
              ['Rafales de messages courts', 'Délai entre deux gains d’XP', '60 secondes entre deux crédits'],
              ['Monosyllabes en boucle', 'Bonus selon la longueur du message', 'Progressif jusqu’à 200 caractères (max ×2)'],
              ['Salons #bots ou #comptage qui gonflent le score', 'Salons, catégories et rôles exclus', 'Exclure #commandes, #spam et #bots'],
              ['Compte laissé seul en vocal toute la nuit', 'Règles du vocal', 'Ignorer muets, sourds, salon AFK et imposer 2 membres min'],
              ['Sessions de farm intensif sur une journée', 'Plafond quotidien d’XP', 'Fixer un plafond journalier si le serveur est très actif'],
            ],
          },
          links: [
            { href: '/outils/courbe-xp-discord', label: 'Simuler ta courbe d’XP avant de l’appliquer' },
          ],
        },
        {
          h2: 'Les commandes de classement Kotbo',
          body: 'Quatre commandes couvrent les classements directement dans Discord, sans quitter le salon',
          commands: [
            { name: '/leaderboard type:<type> style:<style> periode:<jours> auto_refresh:<bool>', body: 'Affiche le top 10 en image ou en bloc texte : type choisit messages, vocal, mixte (messages + 2 × minutes vocales) ou XP / niveaux ; periode filtre sur 7, 30 ou 90 jours hors XP' },
            { name: '/top type:<catégorie>', body: 'Affiche les dix premiers côté économie et RPG : argent, niveau RPG, nombre d’objets, monstres vaincus ou poissons pêchés' },
            { name: '/richest', body: 'Affiche directement les dix membres les plus riches du serveur dans la monnaie locale' },
            { name: '/rank membre:<membre>', body: 'Montre la carte personnelle d’un membre avec son rang exact, son niveau et son avancement' },
          ],
        },
        {
          h2: 'Garder un classement à jour en salon',
          body: 'Taper la commande manuellement chaque matin encombre le salon général. L’option auto_refresh de /leaderboard (réservée aux membres ayant la permission Gérer le serveur) met à jour le message posté toutes les heures dans le salon choisi. Si le classement est noyé sous cinq nouveaux messages ou plus, Kotbo renvoie un message propre en bas du salon pour qu’il reste lisible',
          steps: [
            { title: 'Crée un salon #classement en lecture seule', body: 'Retire la permission Envoyer des messages aux membres pour que le tableau reste seul en haut du salon' },
            { title: 'Poste le classement avec actualisation', body: 'Exécute /leaderboard avec le type et la période souhaités en passant auto_refresh sur Oui' },
            { title: 'Partage le classement web', body: 'Depuis l’onglet Classement de la page Niveaux du dashboard, copie le lien public de ton serveur pour consulter plus loin que le top 10' },
          ],
          links: [
            { href: '/blog/bot-economie-discord', label: 'Mettre en place une économie saine sans inflation' },
          ],
        },
        {
          h2: 'Limiter le farm sur l’économie aussi',
          body: 'Quand un serveur lie activité et monnaie, le même réflexe de flood peut viser la boutique. Dans Kotbo, le module Économie & RPG (inclus dans l’offre Plus) applique son propre délai anti-spam aux gains passifs de pièces (1 minute à l’écrit, 2 minutes en vocal) en plus de la liste noire de progression. Ajoute une taxe sur le marché entre membres, des plafonds sur les jeux d’argent et des transferts encadrés sur /give-coins pour que le classement des plus riches reflète la présence réelle plutôt que des échanges entre doubles comptes',
        },
      ],
      faq: [
        {
          q: 'Comment voir le classement des membres sur Discord ?',
          a: 'Discord n’a pas de classement intégré. Avec Kotbo, tape /leaderboard pour afficher le top 10 en messages, vocal, activité mixte ou XP, ou consulte le classement complet sur le lien public du dashboard',
        },
        {
          q: 'Comment afficher un classement Discord qui se met à jour tout seul ?',
          a: 'Lance /leaderboard dans le salon voulu en activant l’option auto_refresh (permission Gérer le serveur requise). Kotbo actualise le tableau toutes les heures et le renvoie s’il est dépassé par cinq messages ou plus',
        },
        {
          q: 'Comment empêcher les membres de spammer pour monter dans le classement ?',
          a: 'Garde un délai d’au moins 60 secondes entre deux gains d’XP, active le bonus de longueur pour récompenser les messages construits, exclus les salons #bots et #spam, et exige au moins deux personnes non muettes en vocal',
        },
        {
          q: 'Peut-on avoir un classement séparé pour le vocal et l’économie ?',
          a: 'Oui. /leaderboard type:Vocal classe uniquement par minutes passées en vocal sur 7, 30 ou 90 jours, tandis que /richest et /top type:Argent affichent les soldes de monnaie du serveur',
        },
      ],
    },
    en: {
      title: 'Discord Leaderboard: Text, Voice, XP & Economy',
      h1: 'Set up a Discord leaderboard (text, voice, XP and economy) without rewarding spam',
      description:
        'Set up a fair Discord leaderboard for chat, voice, XP and coins: what Discord lacks, anti-spam XP rules, auto-refresh commands and a public web page in Kotbo.',
      lead: 'A public leaderboard can spark friendly competition, yet a poorly tuned one turns your main chat into a wall of one-word replies. Discord has no native member ranking, so preventing spam starts with how your bot counts activity',
      tldr: 'Discord offers no built-in member leaderboard. In Kotbo, /leaderboard ranks chat, voice minutes, mixed activity or XP over 7, 30 or 90 days (with optional hourly auto-refresh), while /top and /richest cover economy and RPG; XP cooldowns, message-length bonuses, channel exclusions and voice checks keep flood farming pointless',
      sections: [
        {
          h2: 'What Discord offers without a bot',
          body: 'Discord has no native way to rank individual members by messages, voice time or points. Even if your server qualifies for Community Server Insights, those charts only show aggregated totals and never name top contributors. To post a top 10 in chat, track voice activity or share a public leaderboard page, you need a bot',
        },
        {
          h2: 'Picking the right ranking metrics',
          body: 'Cramming every kind of contribution into a single all-time XP counter favors whoever joined three years ago. Splitting views gives every type of regular a fair shot',
          items: [
            { title: 'Separate text and voice', body: 'Support servers live in text channels, while gaming servers spend evenings in voice. Separate boards stop voice regulars from looking inactive' },
            { title: 'Rolling 7-day or 30-day activity', body: 'Short windows let new active members climb into the top 10 without fighting years of legacy XP' },
            { title: 'All-time XP and levels', body: 'Cumulative XP rewards long-term loyalty and powers milestone roles' },
            { title: 'Economy and RPG boards', body: 'Coin balances and RPG stats create a side competition detached from raw message volume' },
          ],
          links: [
            { href: '/en/blog/discord-leveling-system-bot', label: 'Configure XP gains and level curves in Kotbo' },
          ],
        },
        {
          h2: 'Stopping XP spam before it starts',
          body: 'Sending ten one-word messages in a row should never beat one thoughtful reply. On the Levels page of dash.kotbo.fr, five settings block spam farming before it touches the leaderboard',
          table: {
            caption: 'Anti-spam settings for a fair Discord leaderboard',
            headers: ['Common abuse', 'Kotbo setting', 'Practical starting value'],
            rows: [
              ['Rapid-fire short messages', 'XP cooldown between gains', '60 seconds per member'],
              ['One-word filler replies', 'Message length bonus', 'Scales up to 200 characters (max 2x multiplier)'],
              ['Bot command or counting spam', 'Ignored channels, categories & roles', 'Exclude #bots, #spam and counting channels'],
              ['Overnight solo AFK in voice', 'Voice XP rules', 'Ignore muted/deafened users, AFK channel, require 2+ members'],
              ['All-day grinding bursts', 'Daily XP cap', 'Set a daily ceiling on high-traffic servers'],
            ],
          },
          links: [
            { href: '/en/tools/discord-xp-calculator', label: 'Preview your XP curve with the calculator' },
          ],
        },
        {
          h2: 'Leaderboard slash commands in Kotbo',
          body: 'Members and staff can pull any ranking straight inside Discord without opening a browser',
          commands: [
            { name: '/leaderboard', body: 'Shows the top 10 as an image card or compact text embed. Pick messages, voice, mixed activity or XP, and choose a 7, 30 or 90-day window for activity boards' },
            { name: '/top', body: 'Displays economy and RPG leaderboards: money, RPG level, items collected, monsters slain or fish caught' },
            { name: '/richest', body: 'Lists the top 10 coin holders in your server currency' },
            { name: '/rank', body: 'Displays a member’s rank card with exact server placement, level and XP bar' },
          ],
        },
        {
          h2: 'Keeping a live board in a channel',
          body: 'Running commands in general chat buries conversations. The auto-refresh option on /leaderboard (requiring Manage Server permission) updates the posted leaderboard every hour in that channel, and resends it cleanly at the bottom if five or more newer messages have pushed it up',
          steps: [
            { title: 'Make a read-only #leaderboard channel', body: 'Disable Send Messages for regular members so the board stays clean and easy to find' },
            { title: 'Post with hourly auto-refresh enabled', body: 'Run /leaderboard with your chosen metric and window and enable auto-refresh' },
            { title: 'Share the public web leaderboard', body: 'Copy your server’s public leaderboard URL from the Levels dashboard tab so members ranked outside the top 10 can check their spot' },
          ],
          links: [
            { href: '/en/blog/discord-economy-bot', label: 'Balance your server economy and prevent inflation' },
          ],
        },
        {
          h2: 'Keeping economy leaderboards honest',
          body: 'When chat activity pays out coins alongside XP, spammers target the shop too. Kotbo’s Economy & RPG module (included in the Plus plan) applies its own anti-spam cooldown to passive coin rewards (1 minute for chat, 2 minutes for voice) alongside your progression blacklist. Pair that with marketplace taxes, daily bet caps and transfer limits on /give-coins so the richest leaderboard reflects genuine activity rather than alt transfers',
        },
      ],
      faq: [
        {
          q: 'Does Discord have a built-in server leaderboard?',
          a: 'No. Discord’s Server Insights only shows aggregated charts to eligible Community servers and never ranks individual members. You need a bot like Kotbo for member leaderboards',
        },
        {
          q: 'How do I set up an auto-updating Discord leaderboard?',
          a: 'Run /leaderboard in a dedicated channel with the hourly auto-refresh option turned on (requires Manage Server). Kotbo updates it every hour and reposts it if pushed down by five or more newer messages',
        },
        {
          q: 'How do I stop members from spamming for XP on Discord?',
          a: 'Keep at least a 60-second cooldown between XP gains, enable the message length bonus, exclude #bots and counting channels, and require at least two unmuted users in voice channels',
        },
        {
          q: 'Can I track voice and economy leaderboards separately?',
          a: 'Yes. /leaderboard supports separate Messages, Voice, Mixed and XP rankings, while /richest and /top cover server currency and RPG progression',
        },
      ],
    },
  },
};
