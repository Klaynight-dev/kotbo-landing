/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'configurer-serveur-discord-gaming', en: 'gaming-discord-server-setup' },
  date: '2027-03-30',
  author: 'Kotbo',
  modules: ['clans', 'auto_thread', 'raid_protection'],
  series: 'community',
  text: {
    fr: {
      title: 'Configurer un serveur Discord gaming propre et actif',
      h1: 'Configurer un serveur Discord gaming : vocaux temporaires, LFG, clans et anti-raid',
      description:
        'Configurer un serveur Discord gaming propre : vocaux à la demande, recherche de joueurs (LFG) en forum ou panneau, clans compétitifs et anti-raid.',
      lead: 'Beaucoup de serveurs gaming démarrent avec vingt salons vocaux fixes, trois salons LFG où les annonces se noient et aucune protection contre les raids de soirée. Quelques choix d’architecture suffisent pour garder la barre latérale courte et les parties faciles à lancer',
      tldr: 'Remplace les dizaines de vocaux vides par un générateur de vocaux à la demande, cadre le LFG avec un salon Forum ou un panneau de discussion Kotbo, ajoute des clans si ta communauté aime le classement, et active AutoMod plus l’anti-raid avant d’ouvrir les invitations publiques',
      sections: [
        {
          h2: 'Une carte de salons sans salles vides',
          body: 'Un nouveau membre qui voit quinze vocaux déserts pense que le serveur est mort. Reste sous la barre des quinze salons visibles au départ et laisse la demande créer le reste',
          table: {
            caption: 'Architecture type pour un serveur gaming multi-jeux ou jeu unique',
            headers: ['Catégorie', 'Salons', 'Règle clé', 'Module Kotbo'],
            rows: [
              ['Accueil', '#reglement, #choisir-ses-jeux, #annonces', 'Rôles par jeu en un clic', 'Règlement, Rôles par réaction'],
              ['Communauté', '#general, #clips-et-screens, #astuces', 'Fils auto sur les clips si besoin', 'AutoMod, Salons'],
              ['LFG & Groupes', '#lfg-recherche, + Créer un vocal', 'Un post ou fil par escouade, vocal supprimé à vide', 'Auto-thread & salons (Vocaux à la demande)'],
              ['Compétition', '#classement-clans, QG privés des clans', 'Un clan par membre, scores liés à l’XP', 'Clans, Leveling & XP'],
              ['Sécurité & Support', '#tickets, #logs-mod, #staff', 'Seuil anti-raid + verrou Shield', 'Protection anti-raid, Tickets'],
            ],
          },
        },
        {
          h2: 'Vocaux temporaires pour les escouades',
          body: 'Discord laisse fixer un plafond d’utilisateurs sur un vocal fixe, mais pas de créer une salle à l’arrivée d’un joueur. Avec Kotbo (module Auto-thread & salons, gratuit), configure un salon générateur dans Salons puis Vocaux à la demande',
          steps: [
            { title: 'Crée un générateur par besoin', body: 'Un seul « + Créer un vocal » suffit pour commencer, ou plusieurs générateurs (Duo, Trio, Escouade de 5) chacun avec sa limite par défaut et son modèle de nom avec {user}' },
            { title: 'Laisse les joueurs gérer leur salle', body: 'Dès qu’un membre entre, Kotbo crée sa salle et poste un panneau à boutons : renommer (dans la limite Discord de 2 renommages par 10 minutes), limiter jusqu’à 99 places, verrouiller ou accepter les demandes d’accès' },
            { title: 'Règle la passation automatique', body: 'Si le créateur coupe Discord en pleine soirée, le propriétaire suivant peut cliquer sur Récupérer le salon dans le chat du vocal sans déranger le staff' },
          ],
          links: [
            { href: '/blog/salon-vocal-temporaire-discord', label: 'Régler les vocaux temporaires pas à pas' },
          ],
        },
        {
          h2: 'Un salon LFG lisible (forum ou panneau)',
          body: 'Dans un salon texte classique, une recherche de joueurs pour 21 h disparaît sous trente messages dix minutes plus tard. Deux options propres existent selon le style du serveur',
          items: [
            { title: 'Salon Forum Discord natif', body: 'Active le mode Communauté, crée un salon Forum #lfg avec des tags obligatoires (plateforme, rang, mode classé ou détente) et un délai d’archivage automatique de 24 heures pour nettoyer les annonces expirées' },
            { title: 'Panneau de discussion Kotbo', body: 'Dans Salons > Fils automatiques > Panneaux de discussion, poste un bouton « Chercher un groupe » qui ouvre un court formulaire (jeu, rang, places libres) puis crée un fil public ou un post forum. Le créateur garde la main via /fil fermer, /fil verrouiller ou /fil ajouter' },
          ],
        },
        {
          h2: 'Clans et saisons pour fidéliser l’équipe',
          body: 'Si ton serveur réunit des joueurs réguliers sur la durée, les clans transforment le temps passé en jeu et en vocal en compétition amicale. Active Niveaux puis Clans (inclus dans Kotbo Plus) sur Kotbo pour attribuer un rôle et un QG privé à chaque équipe',
          points: [
            'L’attribution automatique à l’arrivée équilibre les effectifs et /clan distribute répartit les membres déjà présents',
            'Les niveaux franchis, les boosts, les drops et les paris /paris alimentent le score de la saison en cours',
            'À la clôture, Kotbo publie le classement, ajoute le titre champion à la catégorie du QG gagnant et remet les compteurs à zéro pour la saison suivante',
          ],
          links: [
            { href: '/blog/systeme-clan-discord', label: 'Monter un système de clans et de saisons sur Kotbo' },
          ],
        },
        {
          h2: 'Anti-raid et anti-arnaque sur serveur ouvert',
          body: 'Les serveurs gaming listés sur des annuaires publics attirent les bots de spam (« teste mon jeu indé » avec lien exécutable) et les raids coordonnés après une partie tendue. Passe le niveau de vérification Discord sur Moyen ou Élevé, active AutoMod sur les liens suspects, et règle Protection anti-raid dans Kotbo pour verrouiller automatiquement les arrivées si une vague démarre',
          links: [
            { href: '/blog/proteger-serveur-discord-raid', label: 'Mettre en place l’anti-raid et le verrou Shield' },
          ],
        },
      ],
      faq: [
        {
          q: 'Combien de salons vocaux faut-il sur un serveur Discord gaming ?',
          a: 'Un ou deux salons vocaux générateurs suffisent. Dès qu’un joueur entre dedans, un bot comme Kotbo crée un vocal temporaire à son nom et le supprime quand tout le monde part',
        },
        {
          q: 'Comment faire un bon salon LFG (recherche de joueurs) sur Discord ?',
          a: 'Utilise un salon Forum avec des tags obligatoires (rang, plateforme, mode) et un archivage à 24 heures, ou un panneau de discussion Kotbo qui ouvre un fil après un court formulaire',
        },
        {
          q: 'Comment éviter les faux liens « teste mon jeu » sur un serveur gaming ?',
          a: 'Active les filtres de liens et le niveau de vérification Discord, interdis les fichiers exécutables ou liens inconnus aux nouveaux membres via AutoMod, et surveille les MP entre membres si une vague démarre avec /protection dmlock on',
        },
        {
          q: 'Comment répartir les joueurs dans des clans équilibrés sur Discord ?',
          a: 'Active le module Clans dans Kotbo avec l’attribution automatique au clan le moins peuplé à l’arrivée, puis lance /clan distribute pour placer les membres existants',
        },
        {
          q: 'Est-ce que je peux limiter l’accès aux vocaux selon le jeu choisi ?',
          a: 'Oui. Associe des rôles de jeux avec des boutons de rôles par réaction, puis règle chaque générateur de vocal temporaire ou catégorie sur le rôle du jeu concerné',
        },
      ],
    },
    en: {
      title: 'Gaming Discord Server Setup: Voice, LFG, Clans & Shield',
      h1: 'How to set up a clean gaming Discord server: temp voice, LFG, clans and anti-raid',
      description:
        'Gaming Discord server setup guide: on-demand voice rooms, organized LFG forums or panels, competitive clans and anti-raid before opening invites.',
      lead: 'Most gaming servers start out with twenty permanent voice rooms, chaotic LFG channels where posts vanish in five minutes, and zero raid protection. A cleaner setup keeps your channel sidebar short and lets players form squads on their own',
      tldr: 'Swap empty static voice rooms for an on-demand voice generator, move LFG into a Discord Forum or a Kotbo thread panel, add Clans if your regulars enjoy seasonal competition, and configure AutoMod plus anti-raid before listing your invite publicly',
      sections: [
        {
          h2: 'A server layout without dead rooms',
          body: 'New members seeing fifteen empty voice channels assume the server is inactive. Keep your default channel list compact and let players spawn rooms only when they need them',
          table: {
            caption: 'Clean blueprint for a single-game or multi-game Discord server',
            headers: ['Category', 'Channels', 'Key rule', 'Kotbo module'],
            rows: [
              ['Welcome', '#rules, #pick-your-games, #news', 'Self-assignable game roles via buttons', 'Rules, Reaction roles'],
              ['Hub', '#general, #clips-and-memes, #loadouts', 'Optional auto-threads on media posts', 'AutoMod, Channels'],
              ['LFG & Squads', '#lfg-finder, + Create Voice', 'One thread per squad, voice room deletes when empty', 'Auto-threads & channels (On-demand voice)'],
              ['Clans', '#clan-standings, private Clan HQs', 'One clan per player, tied to server XP', 'Clans, Leveling & XP'],
              ['Safety & Staff', '#support-tickets, #mod-logs, #staff', 'Auto join-rate lock + Shield panel', 'Anti-raid protection, Support tickets'],
            ],
          },
        },
        {
          h2: 'On-demand voice rooms for squads',
          body: 'Discord lets staff cap slots on a fixed voice channel, but it will not create rooms automatically when players hop in. With Kotbo’s Channels module (free), configure a generator under On-demand voice',
          steps: [
            { title: 'Add one generator or one per squad size', body: 'Start with a single “+ Create Voice” room or split Duo, Trio and 5-Stack generators with default slot caps and {user} in the name template' },
            { title: 'Give players room controls', body: 'Every created room receives an interactive panel in its text chat: rename (Discord caps renames at two every ten minutes), set up to 99 slots, lock the room or review access requests' },
            { title: 'Handle owner disconnects cleanly', body: 'When the room creator logs off mid-session, remaining squadmates can click Claim the channel without pinging moderators' },
          ],
          links: [
            { href: '/en/blog/discord-temp-voice-channels', label: 'Detailed temp voice setup and ownership rules' },
          ],
        },
        {
          h2: 'Readable LFG with Forums or thread panels',
          body: 'A flat LFG chat turns unreadable as soon as twenty players post at once. Pick one of two structured approaches',
          items: [
            { title: 'Native Discord Forum channel', body: 'Enable Community on the server, create an #lfg Forum channel with required tags (region, platform, rank, casual/ranked) and set inactivity auto-archive to 24 hours so old posts clear out' },
            { title: 'Kotbo Discussion panels', body: 'Under Channels > Auto threads > Discussion panels, post a “Find a Squad” button that opens a quick form (game, rank, open slots) and spawns a public thread or forum post. The squad leader manages it with /thread close, /thread lock or /thread add' },
          ],
        },
        {
          h2: 'Keep regulars hooked with Clans',
          body: 'When a server has daily regulars, seasonal team races give voice and chat activity a shared target. Enable Levels followed by Clans (included in Kotbo Plus) in Kotbo so each team gets its own role and private HQ channel',
          points: [
            'Auto-assign on join routes newcomers to the smallest clan, and /clan distribute sorts existing members',
            'Level-ups, server boosts, channel drops and /paris bets feed the active season leaderboard',
            'Closing a season crowns the winning clan’s HQ category and resets scores cleanly for the next round',
          ],
          links: [
            { href: '/en/blog/discord-clan-bot', label: 'How Kotbo Clans, points and seasons work' },
          ],
        },
        {
          h2: 'Stop raids and fake-game scams',
          body: 'Public gaming servers listed on discovery sites draw “try my indie game” malware bots and post-match raids. Raise Discord’s verification level to Medium or High, block suspicious links and invites with Kotbo AutoMod, and configure Anti-raid protection to lock joins automatically during sudden join spikes',
          links: [
            { href: '/en/blog/discord-anti-raid-bot', label: 'Configure anti-raid thresholds and Shield lock' },
          ],
        },
      ],
      faq: [
        {
          q: 'How many voice channels does a gaming Discord server need?',
          a: 'One or two join-to-create generator channels are enough. Whenever a player joins one, Kotbo creates a personal voice room and removes it automatically once everyone leaves',
        },
        {
          q: 'What is the cleanest way to run LFG on Discord?',
          a: 'Use a Discord Forum channel with required tags for region, platform and rank plus a 24-hour archive timer, or a Kotbo discussion panel that opens a dedicated thread from a structured form',
        },
        {
          q: 'How do I stop “try my game” scam links in a gaming server?',
          a: 'Enable Discord’s verification gate, block unknown links and invites for new members with AutoMod, and keep DM pausing ready via anti-raid controls if spam accounts join in bulk',
        },
        {
          q: 'How do I balance players across Discord clans?',
          a: 'Enable auto-assignment on join in Kotbo’s Clans module so newcomers join the smallest team, and run /clan distribute to assign existing members evenly',
        },
        {
          q: 'Can I restrict voice generators by game role?',
          a: 'Yes. Let players pick game roles from a Reaction roles panel, then set each voice generator or category to require the matching role',
        },
      ],
    },
  },
};
