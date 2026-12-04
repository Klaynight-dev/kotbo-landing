/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'saisons-classement-discord', en: 'discord-leaderboard-seasons' },
  date: '2027-02-22',
  author: 'Kotbo',
  modules: ['seasons'],
  series: 'community',
  text: {
    fr: {
      title: 'Saisons de classement Discord : remise à zéro et prix',
      h1: 'Saisons de classement Discord : remettre la course à zéro et récompenser la fin de saison',
      description:
        'Organiser des saisons sur Discord : classement remis à zéro à durée limitée, conservation de l’XP totale, récompenses de fin de saison et relance automatique.',
      lead: 'Sur un classement permanent, les trois premières places finissent vite par ne plus bouger pendant des mois. Découper l’année en saisons limitées dans le temps relance la compétition à date fixe, tout en gardant une trace officielle de chaque palmarès',
      tldr: 'Discord n’a pas de classement saisonnier natif. Dans Kotbo, le module Saisons relève l’XP de chaque membre à l’ouverture pour classer uniquement l’XP gagnée pendant la période, sans jamais effacer le niveau historique : à la clôture, il fige le classement, remet jusqu’à 10 récompenses de rang et 5 paliers d’XP (rôles fixes ou tournants, pièces si l’économie est active) et peut enchaîner la saison suivante automatiquement',
      sections: [
        {
          h2: 'Pourquoi passer aux saisons limitées',
          body: 'Une saison transforme une course infinie en défi lisible de quelques semaines. Tout le monde sait quand la partie commence, quand elle s’arrête et ce qu’il y a à gagner',
          points: [
            'Un membre arrivé cette semaine peut viser le podium dès le premier jour de la saison suivante',
            'L’activité remonte naturellement dans les derniers jours quand un rappel annonce la clôture proche',
            'Les anciens gardent leurs trophées et leurs victoires dans l’historique, au lieu de tout voir disparaître',
          ],
          links: [
            { href: '/blog/classement-discord', label: 'Choisir les bons classements et éviter le flood' },
          ],
        },
        {
          h2: 'Relevé de saison vs remise à zéro',
          body: 'Beaucoup d’admins hésitent à lancer des saisons par peur de froisser les membres qui ont passé des mois à monter leur niveau. Kotbo évite ce piège en séparant l’XP totale de la course saisonnière',
          table: {
            caption: 'Effet d’une clôture de saison dans Kotbo selon le module',
            headers: ['Donnée du membre', 'Ce qui se passe à l’ouverture', 'Ce qui se passe à la clôture'],
            rows: [
              ['XP totale et niveau (/rank)', 'Conservés à l’identique', 'Conservés à l’identique, aucune perte'],
              ['XP de saison (/seasons current)', 'Relevé de départ posé à +0 XP pour tous', 'Classement figé et archivé dans l’historique'],
              ['Prestige RP (si module actif)', 'Suit la saison de leveling sans calendrier séparé', 'Soft reset compétitif (25 % des RP gardés par défaut)'],
              ['Rôles de récompense marqués tournants', 'Attribués à la fin de la saison précédente', 'Repris au gagnant sortant avant de récompenser le nouveau'],
            ],
          },
          links: [
            { href: '/blog/systeme-prestige-discord', label: 'Associer les paliers Prestige aux saisons Kotbo' },
          ],
        },
        {
          h2: 'Configurer une saison dans Kotbo',
          body: 'Une seule saison tourne à la fois sur un serveur. Si tu crées une nouvelle saison alors qu’une autre est déjà en cours, elle attend sagement la clôture de l’actuelle avant de s’ouvrir',
          steps: [
            { title: 'Active Niveaux puis Saisons', body: 'Dans dash.kotbo.fr, le module Saisons (inclus dans l’offre Plus) dépend du module gratuit Leveling & XP : vérifie d’abord tes délais anti-flood et tes salons exclus' },
            { title: 'Fixe le nom et la durée', body: 'Une saison dure entre 1 et 366 jours (un mois ou un trimestre reste le format le plus lisible)' },
            { title: 'Configure les récompenses', body: 'Ajoute un rôle champion pour le #1, jusqu’à 10 récompenses par rang (du rang 1 à 100) et jusqu’à 5 paliers d’XP saisonnière pour récompenser tous ceux qui atteignent un seuil' },
            { title: 'Active les annonces et le renouvellement', body: 'Choisis le salon d’annonce, active le rappel 24 heures avant la fin (sur les saisons de plus de deux jours) et coche l’enchaînement automatique si tu veux que la suivante démarre aussitôt' },
          ],
        },
        {
          h2: 'Récompenses de rang ou paliers d’XP',
          body: 'Donner un lot uniquement au top 3 décourage les 95 % restants dès la deuxième semaine. Combiner deux types de récompenses règle ce problème dans l’éditeur de saison',
          items: [
            { title: 'Récompenses par rang et rôle champion', body: 'Réservent la distinction de podium aux meilleurs joueurs, avec option de reprendre automatiquement le rôle à la clôture suivante pour qu’il reste disputé' },
            { title: 'Paliers d’XP de saison', body: 'Chaque membre qui dépasse un seuil d’XP gagnée pendant la saison reçoit le rôle ou les pièces associés, même s’il termine quinzième' },
            { title: 'Rattrapage en un clic', body: 'Si Discord refuse un rôle à la clôture parce que le rôle du bot est trop bas dans la hiérarchie, le dashboard affiche le blocage et propose de relancer l’attribution après correction' },
          ],
        },
        {
          h2: 'Commandes /seasons pour suivre la course',
          body: 'Quatre sous-commandes donnent à chacun sa position en direct et le palmarès des éditions passées',
          commands: [
            { name: '/seasons current', body: 'Affiche les dates, la barre de progression, les jours restants, le top 10 de la saison et ton propre rang même hors du top 10' },
            { name: '/seasons list', body: 'Liste toutes les saisons du serveur (active, à venir, terminées) avec leur nombre de participants' },
            { name: '/seasons leaderboard saison:<id>', body: 'Affiche le top 20 archivé d’une saison précise' },
            { name: '/seasons history membre:<membre>', body: 'Résume le palmarès d’un membre : saisons classées, victoires, podiums et meilleur rang obtenu' },
          ],
          links: [
            { href: '/blog/systeme-clan-discord', label: 'Comparer avec les saisons par équipes du module Clans' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment faire une saison avec remise à zéro sur Discord ?',
          a: 'Discord ne le fait pas sans bot. Dans Kotbo, ouvre la page Saisons, fixe un nom, une date de début et une date de fin : à l’ouverture tout le monde repart à +0 XP de saison, sans toucher aux niveaux historiques',
        },
        {
          q: 'Mes membres perdent-ils leurs anciens niveaux à la fin d’une saison ?',
          a: 'Non pour l’XP et les niveaux classiques : Kotbo calcule le classement de saison par différence depuis le relevé d’ouverture. Seul le classement RP du module Prestige applique un soft reset si tu l’as activé',
        },
        {
          q: 'Quelle est la durée idéale pour une saison Discord ?',
          a: 'Un mois (30 jours) convient à la plupart des serveurs actifs, car le rappel de fin arrive vite sans lasser. Kotbo accepte toute durée de 1 à 366 jours',
        },
        {
          q: 'Peut-on reprendre un rôle de champion à la saison suivante ?',
          a: 'Oui. Coche l’option « Repris à la clôture suivante » sur le rôle de récompense ou utilise le rôle de #1 dédié : Kotbo le retire automatiquement au précédent gagnant quand la saison suivante s’achève',
        },
      ],
    },
    en: {
      title: 'Discord Leaderboard Seasons: Resets & Rewards',
      h1: 'Discord leaderboard seasons: run timed resets and end-of-season rewards',
      description:
        'Run Discord leaderboard seasons without wiping XP: timed seasonal races, rank and milestone rewards, auto-renewal and end-of-season recaps in Kotbo.',
      lead: 'Permanent leaderboards lose momentum once the top three spots freeze for months. Splitting the year into timed seasons gives everyone a fresh starting line while preserving past winners in a permanent hall of fame',
      tldr: 'Discord has no native seasonal rankings. Kotbo’s Seasons module snapshots member XP at launch so everyone competes from +0 seasonal XP without losing all-time levels; at closing, it freezes standings, hands out up to 10 rank rewards and 5 XP milestone tiers (permanent or rotating roles plus coins when Economy is enabled) and can chain the next season automatically',
      sections: [
        {
          h2: 'Why timed seasons beat static ranks',
          body: 'Turning an endless XP grind into a four-week or quarterly race changes how members treat activity from day one',
          points: [
            'Someone who joined yesterday has a real chance at the podium next season',
            'Activity naturally spikes before closing when the end-of-season reminder posts',
            'Past winners keep their season trophies and podium history instead of watching progress vanish',
          ],
          links: [
            { href: '/en/blog/discord-leaderboard', label: 'Set up anti-spam rules for your Discord leaderboards' },
          ],
        },
        {
          h2: 'Seasonal race vs wiping member XP',
          body: 'Many admins hesitate to run seasons because wiping levels upsets longtime regulars. Kotbo solves that by tracking seasonal XP gained since launch separately from total XP',
          table: {
            caption: 'What resets and what stays at season end in Kotbo',
            headers: ['Member metric', 'At season start', 'At season close'],
            rows: [
              ['All-time XP & level (/rank)', 'Untouched', 'Untouched, never wiped'],
              ['Seasonal XP (/seasons current)', 'Baseline recorded, everyone starts at +0 XP', 'Frozen into final archive and podium'],
              ['Prestige RP (if enabled)', 'Follows the same season dates', 'Soft reset (25% RP kept by default)'],
              ['Rotating reward roles', 'Earned at previous close', 'Taken back from previous holders before paying out'],
            ],
          },
          links: [
            { href: '/en/blog/discord-prestige-system', label: 'Pair Prestige RP soft resets with seasonal races' },
          ],
        },
        {
          h2: 'Setting up a season in Kotbo',
          body: 'Only one season runs at a time on a server. If you schedule a new one while another is still live, it stays queued until the current season closes',
          steps: [
            { title: 'Enable Leveling and Seasons', body: 'Seasons (part of the Plus plan) relies on the free Leveling & XP module in dash.kotbo.fr, so double-check your XP cooldown and excluded channels first' },
            { title: 'Pick a name and window', body: 'Set any duration from 1 to 366 days; 30-day monthly runs or 90-day quarters work best for most servers' },
            { title: 'Configure rank and tier rewards', body: 'Assign a top champion role, up to 10 rank rewards (ranks 1 to 100) and up to 5 seasonal XP milestone tiers for anyone who crosses a threshold' },
            { title: 'Turn on announcements and auto-chain', body: 'Pick an announcement channel, enable the 24-hour end reminder (for seasons over two days) and toggle automatic chaining if seasons should run back to back' },
          ],
        },
        {
          h2: 'Rank rewards and XP milestone tiers',
          body: 'If only the top three get prizes, everyone else checks out halfway through the month. Mixing rank prizes with milestone tiers keeps mid-pack members invested',
          items: [
            { title: 'Rank rewards and rotating champion roles', body: 'Reward specific final ranks with roles or coins, and mark prestige roles to rotate off previous winners at the next closing' },
            { title: 'Seasonal XP milestone tiers', body: 'Grant a role or coin bonus to every member who clears a seasonal XP target, regardless of final placement' },
            { title: 'Role-blocker checks and retry', body: 'Kotbo warns you if a reward role sits above the bot’s role in Discord and lets you retry failed payouts with one click after fixing permissions' },
          ],
        },
        {
          h2: 'Tracking standings with /seasons',
          body: 'Four subcommands let members follow the live race and check past seasons directly in chat',
          commands: [
            { name: '/seasons current', body: 'Shows start and end dates, progress bar, days left, the top 10 and your own rank even if you sit outside the top 10' },
            { name: '/seasons list', body: 'Lists active, upcoming and ended seasons with participant counts' },
            { name: '/seasons leaderboard', body: 'Displays the archived top 20 for a chosen season ID' },
            { name: '/seasons history', body: 'Summarizes a member’s career across seasons: seasons ranked, wins, podiums and best finish' },
          ],
          links: [
            { href: '/en/blog/discord-clan-bot', label: 'Compare with team-based seasons in Kotbo Clans' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do you run leaderboard seasons on a Discord server?',
          a: 'Discord has no built-in season tool. In Kotbo’s Seasons page, create a season with start and end dates: Kotbo snapshots member XP at launch and ranks XP gained during that window',
        },
        {
          q: 'Do members lose their levels when a Discord season ends?',
          a: 'Not with Kotbo’s leveling seasons. All-time XP and level roles never reset; only the seasonal race starts at +0 XP, while Prestige RP runs an optional soft reset if enabled',
        },
        {
          q: 'How long should a Discord leaderboard season last?',
          a: 'Thirty days is the sweet spot for active communities, long enough for a real race and short enough for newcomers to stay interested. Kotbo supports 1 to 366 days',
        },
        {
          q: 'Can seasonal winner roles be removed automatically next season?',
          a: 'Yes. Enable the rotating option on any rank or tier role reward, or set a #1 top role: Kotbo removes it from last season’s holders at the next closing',
        },
      ],
    },
  },
};
