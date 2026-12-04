/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'boost-serveur-discord', en: 'discord-server-boost' },
  date: '2027-03-19',
  author: 'Kotbo',
  modules: ['reaction_roles', 'welcome_goodbye'],
  series: 'community',
  text: {
    fr: {
      title: 'Boost serveur Discord : paliers et récompenses équilibrées',
      h1: 'Récompenser les Server Boosters sur Discord sans déséquilibrer ton serveur',
      description:
        'Paliers de boost Discord (2, 7, 14), limites techniques du rôle Server Booster et récompenses justes avec Kotbo : carte de merci, couleurs, XP et boutique.',
      lead: 'Les boosts font passer un serveur aux paliers audio, bannière et URL personnalisée, mais ils créent vite des tensions quand les avantages promis vont trop loin. Entre ce que Discord gère déjà tout seul, ce qu’un bot n’a techniquement pas le droit de toucher et les bonus qui cassent l’équité entre membres, voici comment remercier tes boosters proprement',
      tldr: 'Discord débloque ses paliers à 2, 7 et 14 boosts (avec 72 h de grâce en cas de baisse) et gère seul l’attribution du rôle Server Booster. Kotbo complète avec un message et une carte de remerciement, le suivi de durée et d’historique des boosts, des accès boutique/giveaways réservés et des rôles couleurs en salon dédié',
      sections: [
        {
          h2: 'Paliers de boost Discord et délai de grâce',
          body: 'Chaque abonné Discord Nitro dispose de 2 boosts inclus dans son abonnement, auxquels s’ajoutent des boosts achetés à l’unité. Discord débloque des avantages serveur à trois paliers cumulatifs, plus des avantages additionnels à 3 boosts chacun (comme le tag serveur ou les styles de rôles) qui ne comptent pas dans les paliers de niveau',
          table: {
            caption: 'Paliers natifs de Server Boost sur Discord',
            headers: ['Niveau serveur', 'Boosts requis', 'Principaux avantages débloqués'],
            rows: [
              ['Niveau 1', '2 boosts', '100 emojis, 15 autocollants, audio 128 kbps, stream 720p 60 fps, icône animée, fond d’invitation'],
              ['Niveau 2', '7 boosts', '150 emojis, 30 autocollants, audio 256 kbps, stream 1080p 60 fps, bannière fixe, icônes de rôle, envoi 50 Mo'],
              ['Niveau 3', '14 boosts', '250 emojis, 60 autocollants, audio 384 kbps, bannière animée, URL personnalisée, envoi 100 Mo'],
            ],
          },
        },
        {
          h2: 'Ce qu’un bot ne peut jamais promettre',
          body: 'Quand un premier membre booste le serveur, Discord crée automatiquement un rôle géré par le système (Server Booster), le place sur chaque booster actif et le retire dès que le boost expire. Parce que ce rôle est géré par une intégration Discord, aucun bot ne peut l’ajouter ou le retirer à la main',
          points: [
            'Ne promets jamais qu’un bot donnera le rôle natif Server Booster : Discord le bloque pour tous les bots, Kotbo compris',
            'Personnalise plutôt directement le rôle Server Booster dans Paramètres du serveur > Rôles (couleur, icône de rôle au niveau 2, affichage séparé)',
            'En cas de passage sous un seuil de palier, Discord laisse 72 heures de grâce avant de verrouiller les avantages du niveau perdu',
            'Ne promets aucune récompense impossible à tenir si vingt personnes boostent le même soir (rôle modérateur, immunité aux sanctions ou gains Nitro gratuits)',
          ],
          links: [
            { href: '/blog/role-reaction-discord', label: 'Créer des menus de rôles à boutons sans toucher aux rôles gérés' },
          ],
        },
        {
          h2: 'Récompenses justes sans pay-to-win',
          body: 'Donner de la valeur au boost sans frustrer les membres qui ne paient pas Nitro repose sur une règle simple : privilégie le cosmétique et la convivialité plutôt que le pouvoir de modération ou un avantage écrasant dans les classements',
          items: [
            { title: 'Salon VIP et couleurs au choix', body: 'Ouvre un salon #salon-boosters visible uniquement par le rôle Server Booster, et poses-y un panneau de rôles par réaction Kotbo pour laisser les boosters choisir une couleur de pseudo ou un emoji de statut' },
            { title: 'Annonce et carte de remerciement', body: 'Dans Bienvenue et départs > Boosts de Kotbo, publie un message avec {user} et {boostCount}, accompagné d’une carte PNG personnalisée avec l’avatar du booster' },
            { title: 'Bonus modéré d’XP et points de clan', body: 'Le module Leveling & XP accepte un multiplicateur par rôle (reste raisonnable, par exemple x1,15 ou x1,2), et le module Clans peut créditer automatiquement des points de clan à chaque nouveau boost' },
            { title: 'Giveaways ou offres boutique dédiés', body: 'Ajoute la condition Booster sur un giveaway mensuel de remerciement, ou réserve une offre cosmétique dans /boutique aux membres portant le rôle Server Booster' },
          ],
          links: [
            { href: '/blog/giveaway-discord-sans-triche', label: 'Régler la condition Booster sur un giveaway Kotbo' },
          ],
        },
        {
          h2: 'Suivre l’historique réel avec Kotbo',
          body: 'Discord n’expose aux bots que la date de début du boost en cours. Si un membre arrête de booster pendant une semaine puis revient, Discord efface toute trace de sa première période. Kotbo conserve cet historique dans Statistiques > Boosts',
          steps: [
            { title: 'Courbe des boosts et des boosters', body: 'Suis l’évolution du nombre total de boosts et du nombre de boosters distincts sur la période choisie' },
            { title: 'Marge avant perte de palier', body: 'Le calculateur indique combien de boosts il reste au-dessus du palier actuel, ou combien de membres Nitro il manque pour atteindre le niveau suivant ou un avantage précis' },
            { title: 'Durée cumulée sur /profile', body: 'En vue détaillée (option style:detail), /profile affiche la date du boost actif, la durée cumulée en jours et le nombre de périodes même après une pause' },
            { title: 'Alertes au propriétaire', body: 'Kotbo prévient le propriétaire du serveur quand un membre retire son boost ou quand le serveur redescend d’un niveau' },
          ],
        },
        {
          h2: 'Checklist avant d’ouvrir les avantages',
          body: 'Passe cette liste rapide avant de publier ton message d’annonce dans #annonces pour éviter les malentendus quand un boost expire',
          points: [
            'Précise que les avantages liés au rôle Server Booster disparaissent automatiquement si l’abonnement Nitro ou le boost s’arrête',
            'Si tu relies un rôle secondaire au boost via un workflow déclenché sur member:boost, pense à garder tes avantages sur le rôle natif Server Booster quand c’est possible pour qu’ils suivent la fin du boost tout seuls',
            'Limites d’envoi : rappelle aux membres qu’un niveau 2 passe les fichiers à 50 Mo et un niveau 3 à 100 Mo pour tout le serveur, boosters comme non-boosters',
          ],
        },
      ],
      faq: [
        {
          q: 'Combien de boosts faut-il pour les niveaux 1, 2 et 3 sur Discord ?',
          a: 'Il faut 2 boosts pour le niveau 1, 7 boosts pour le niveau 2 et 14 boosts pour le niveau 3. Les avantages additionnels comme le tag serveur ou les styles de rôles demandent 3 boosts chacun en plus des paliers',
        },
        {
          q: 'Pourquoi un bot ne peut-il pas donner le rôle Server Booster ?',
          a: 'Le rôle Server Booster est un rôle géré directement par Discord comme une intégration. Discord interdit à tout bot de l’attribuer ou de le retirer, et le gère automatiquement à l’arrivée et à la fin du boost',
        },
        {
          q: 'Comment remercier automatiquement un membre qui booste ?',
          a: 'Dans le dashboard Kotbo, ouvre Bienvenue et départs > Boosts, choisis le salon de remerciement, écris ton texte avec {user} et {boostCount} et active si tu veux la carte image générée',
        },
        {
          q: 'Que proposer aux boosters sans rendre le serveur pay-to-win ?',
          a: 'Privilégie un salon dédié, des rôles couleurs via Rôles par réaction, un petit multiplicateur d’XP (x1,15 ou x1,2), un giveaway mensuel réservé aux boosters ou des cosmétiques dédiés dans /boutique',
        },
        {
          q: 'Peut-on voir combien de temps un membre a boosté au total ?',
          a: 'Oui dans Kotbo. Alors que Discord n’affiche que le boost en cours, Kotbo enregistre les débuts et arrêts dans Statistiques > Boosts et affiche le cumul de jours dans /profile (vue détaillée)',
        },
      ],
    },
    en: {
      title: 'Discord Server Boost Perks Without Breaking Balance',
      h1: 'How to reward Discord Server Boosters fairly without breaking server balance',
      description:
        'Discord Server Boost tiers (2, 7, 14 boosts), why bots cannot assign the Booster role, and fair perks with Kotbo: boost cards, color roles and tracking.',
      lead: 'Server Boosts bring better audio, custom banners and vanity URLs, yet booster perk lists often create drama when promises go too far. Between what Discord handles natively, what bots are technically blocked from touching and which rewards turn a server pay-to-win, here is how to thank boosters cleanly',
      tldr: 'Discord activates server levels at 2, 7 and 14 boosts (with a 72-hour grace window on drops) and manages the native Server Booster role automatically. Kotbo adds custom thank-you cards, lifetime boost tracking, booster-only giveaways or shop perks and private color role menus',
      sections: [
        {
          h2: 'Discord boost tiers and grace window',
          body: 'Each Discord Nitro subscription includes 2 server boosts, and members can also buy standalone boosts. Discord activates core server perks across three cumulative tiers, while optional extra perks such as Server Tags or Enhanced Role Styles cost 3 separate boosts each on top of tier thresholds',
          table: {
            caption: 'Discord Server Boost level thresholds and perks',
            headers: ['Server level', 'Boosts needed', 'Key perks included'],
            rows: [
              ['Level 1', '2 boosts', '100 emoji slots, 15 stickers, 128 kbps audio, 720p 60fps streams, animated icon, invite background'],
              ['Level 2', '7 boosts', '150 emoji slots, 30 stickers, 256 kbps audio, 1080p 60fps streams, server banner, role icons, 50 MB uploads'],
              ['Level 3', '14 boosts', '250 emoji slots, 60 stickers, 384 kbps audio, animated banner, vanity URL, 100 MB uploads'],
            ],
          },
        },
        {
          h2: 'What bots can never promise boosters',
          body: 'The moment a server receives its first boost, Discord creates a managed Server Booster role, assigns it automatically to active boosters and removes it when their boost ends. Because Discord marks that role as managed, no bot can add or remove it manually',
          points: [
            'Never promise that a bot will grant Discord’s native Server Booster role: Discord blocks every bot, including Kotbo, from editing managed integration roles',
            'Instead, customize the native Server Booster role directly in Server Settings > Roles with a distinctive color, hoisted display or Level 2 role icon',
            'When boosts expire and push a server under a tier threshold, Discord provides a 72-hour grace period before locking those level perks',
            'Avoid rewards that fail under scale or break trust: staff permissions, AutoMod immunity or promises of free Nitro giveaways every time someone boosts',
          ],
          links: [
            { href: '/en/blog/discord-reaction-roles', label: 'Build custom button role menus safely without managed roles' },
          ],
        },
        {
          h2: 'Fair booster perks that avoid pay-to-win',
          body: 'Good booster perks feel personal and fun without making non-paying regulars feel locked out of the community or leaderboards',
          items: [
            { title: 'VIP lounge and color picker', body: 'Restrict a #boosters channel to the native Server Booster role and post a Kotbo Reaction Roles button panel inside so boosters can pick a custom name color' },
            { title: 'Thank-you message and boost card', body: 'Under Welcome and goodbyes > Boosts in Kotbo, send a custom message with {user} and {boostCount} plus an optional generated PNG card featuring the booster’s avatar' },
            { title: 'Modest XP boost and clan points', body: 'Kotbo’s Leveling module supports per-role XP multipliers (keep it mild like 1.15x or 1.2x), and Clans can automatically award clan points whenever a member boosts' },
            { title: 'Booster-only giveaways or shop perks', body: 'Use the Booster condition on occasional thank-you giveaways, or gate a cosmetic title or role inside /shop behind the Server Booster role' },
          ],
          links: [
            { href: '/en/blog/cheat-proof-discord-giveaway', label: 'Use the Booster requirement on Kotbo giveaways' },
          ],
        },
        {
          h2: 'Track real boost history with Kotbo',
          body: 'Discord only exposes when a member’s current boost started. If someone boosts for four months, takes a break and boosts again later, Discord loses the earlier stretch. Kotbo records the full timeline under Statistics > Boosts',
          steps: [
            { title: 'Watch boost and booster trends', body: 'Track active boost counts alongside unique booster counts over time on one chart' },
            { title: 'Check tier buffer and goal', body: 'See how many boosts sit above your current tier floor, or how many boosts and Nitro members are needed for a specific perk' },
            { title: 'View cumulative days in /profile', body: 'In detail view (style: detail), /profile displays active boost status, total cumulative boost days and number of boost periods' },
            { title: 'Get owner drop alerts', body: 'Kotbo notifies the server owner when a member stops boosting or when the server drops a boost level' },
          ],
        },
        {
          h2: 'Checklist before announcing perks',
          body: 'Cover these three details in your booster info channel so expectations stay clear when subscriptions renew or lapse',
          points: [
            'State clearly that perks tied to the native Server Booster role end automatically if the boost expires or moves elsewhere',
            'If you trigger extra actions on member:boost in Kotbo Workflows, tie ongoing channel access directly to Discord’s Server Booster role so access revokes automatically when the boost ends',
            'Explain shared perks accurately: Level 2 (50 MB) and Level 3 (100 MB) upload limits benefit every member on the server',
          ],
        },
      ],
      faq: [
        {
          q: 'How many boosts are needed for Discord Level 1, 2 and 3?',
          a: 'Level 1 requires 2 boosts, Level 2 requires 7 boosts and Level 3 requires 14 boosts. Standalone perks such as Server Tags or Enhanced Role Styles cost 3 extra boosts each outside tier counts',
        },
        {
          q: 'Why can a Discord bot not give the Server Booster role?',
          a: 'Discord creates and manages the Server Booster role automatically as an integration role. Bots are blocked from assigning or removing managed roles, because Discord handles adding and removing it when a boost starts or ends',
        },
        {
          q: 'How do I set up a custom Discord boost thank-you message?',
          a: 'In Kotbo’s dashboard, open Welcome and goodbyes > Boosts, pick your announcement channel, write your message with {user} and {boostCount} and optionally enable the PNG thank-you card',
        },
        {
          q: 'What are good Discord booster perks that are not pay-to-win?',
          a: 'Cosmetic perks work best: a #boosters chat, custom color roles via Reaction Roles inside that channel, a gentle XP multiplier like 1.15x, occasional booster giveaways or cosmetic /shop offers',
        },
        {
          q: 'Can I see how long someone has boosted my server in total?',
          a: 'Yes with Kotbo. Discord only shows the start date of a current boost, whereas Kotbo logs start and stop events in Statistics > Boosts and totals cumulative days in /profile (detail view)',
        },
      ],
    },
  },
};
