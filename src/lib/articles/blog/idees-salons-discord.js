/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'idees-salons-discord', en: 'discord-channel-ideas' },
  date: '2027-02-08',
  author: 'Kotbo',
  modules: ['settings'],
  series: 'discord',
  text: {
    fr: {
      title: 'Idées de salons Discord : structure selon taille et thème',
      h1: 'Idées de salons Discord : organiser ton serveur selon sa taille et son thème',
      description:
        'Modèles de salons Discord par taille et par thème (communauté, gaming, entraide, création) pour éviter les salons vides et garder un serveur lisible.',
      lead: 'Créer vingt-cinq salons dès le premier jour est la façon la plus sûre de donner l’impression que le serveur est désert. Quand la discussion se disperse entre dix salons proches, personne ne répond nulle part. Mieux vaut partir d’une ossature courte, puis ouvrir un salon seulement quand un sujet déborde',
      tldr: 'Discord accepte jusqu’à 500 salons par serveur (50 par catégorie), mais un bon serveur commence avec 8 à 12 salons répartis en 3 ou 4 catégories. Adapte ensuite la liste à la taille de la communauté et à son thème, et remplace les dizaines de vocaux vides par un générateur de vocaux temporaires',
      sections: [
        {
          h2: 'Pourquoi trop de salons vident le chat',
          body: 'Un visiteur juge l’activité d’un serveur en dix secondes. Cinq salons vivants donnent envie de parler ; vingt salons où le dernier message date d’il y a trois semaines font fuir. Garde la limite Discord en tête (500 salons au total, 50 catégories max, 50 salons par catégorie) comme un plafond technique, jamais comme un objectif',
        },
        {
          h2: 'Structure de base selon la taille',
          body: 'Un serveur de 30 personnes et un serveur de 2 000 personnes n’ont pas besoin des mêmes catégories. Agrandis l’arbre uniquement quand un salon devient trop rapide pour être suivi',
          table: {
            caption: 'Architecture de salons Discord par taille de serveur',
            headers: ['Taille du serveur', 'Catégories conseillées', 'Salons clés', 'Ce qu’on évite'],
            rows: [
              ['Petit (< 50 actifs)', '3 : Infos, Discussions, Staff', '#règlement, #annonces, #général, #médias, 1 vocal, #staff', 'Multiplier les salons par thème ou jeu'],
              ['Moyen (50 à 500 actifs)', '4 à 5 : Infos, Communauté, Thèmes, Vocaux, Staff', 'Ajout de #tickets, #suggestions, un forum et un vocal à la demande', 'Laisser 8 salons vocaux vides en permanence'],
              ['Grand (500+ actifs)', 'Catégories opt-in via Onboarding', '7 salons par défaut minimum, salons thématiques sur rôle ou question', 'Tout afficher d’office à chaque nouvel arrivant'],
            ],
          },
          links: [
            { href: '/blog/onboarding-discord', label: 'Trier les salons affichés avec l’Onboarding Discord' },
          ],
        },
        {
          h2: 'Adapter les salons au thème du serveur',
          body: 'Sur dash.kotbo.fr, le parcours de démarrage distingue quatre vocations de serveur (Communauté, Gaming, Entraide, Création), chacune avec son plan de salons, et reprend tes salons existants par identifiant sans créer de doublon',
          items: [
            { title: 'Communauté générale', body: 'Mets l’accent sur #présentations, #général, #partages-médias, #événements et deux ou trois salons de discussion détendue plutôt que des sous-sections rigides' },
            { title: 'Gaming', body: 'Prévois #recherche-de-groupe, #patch-notes, un salon #commandes-bots séparé du chat principal, et des vocaux temporaires pour créer une escouade à la volée' },
            { title: 'Entraide et support', body: 'Remplace le chat continu par un ou deux salons Forum (un fil par question avec étiquettes Résolu / Ouvert) et un panneau #tickets pour les demandes privées' },
            { title: 'Création et médias', body: 'Crée des salons dédiés aux réalisations (#créations, #retours-constructifs) avec fils automatiques sous chaque post pour commenter sans couper le flux des images' },
          ],
        },
        {
          h2: 'Les salons techniques à ne pas oublier',
          body: 'En plus des salons visibles des membres, trois ou quatre salons privés évitent au staff de tout gérer en message privé ou dans le chat public',
          points: [
            'Un salon #règlement en lecture seule, idéalement lié aux articles publiés par le bot',
            'Un salon #logs (ou plusieurs par type d’événement : messages, membres, modération) réservé au staff',
            'Un salon #staff pour discuter des cas sensibles, alertes anti-raid et candidatures',
            'Un salon #mises-a-jour-communaute privé si le mode Communauté est activé, exigé par Discord pour ses alertes officielles',
          ],
          links: [
            { href: '/blog/reglement-serveur-discord', label: 'Structurer et publier un salon de règlement' },
          ],
        },
        {
          h2: 'Garder les vocaux et fils propres',
          body: 'La liste des salons gonfle surtout à cause des vocaux vides et des fils de discussion sans fin. Kotbo regroupe ces réglages sur la page Salons (module Auto-thread & salons, gratuit et éteint par défaut) et sur Santé des salons (offre Plus, en bêta)',
          items: [
            { title: 'Vocaux temporaires (Join to Create)', body: 'Un seul salon déclencheur crée un vocal à la volée quand quelqu’un le rejoint et le supprime quand tout le monde part, au lieu de garder dix salons vides' },
            { title: 'Fils automatiques et messages sticky', body: 'Ouvre un fil sous chaque message dans #créations ou #suggestions et garde un message épinglé en bas du salon pour rappeler les consignes' },
            { title: 'Santé des salons (Plus, bêta)', body: 'La page Santé des salons repère les salons morts ou saturés et suggère ceux à fusionner ou archiver' },
          ],
          links: [
            { href: '/blog/salon-vocal-temporaire-discord', label: 'Mettre en place des salons vocaux temporaires' },
          ],
        },
        {
          h2: 'Commandes Discord pour configurer et entretenir les salons',
          body: 'Depuis Discord, /setup ouvre le parcours de prise en main pour relier tes salons clés, tandis que deux sous-commandes /channel aident le staff à dupliquer ou nettoyer un salon au quotidien',
          commands: [
            { name: '/setup', body: 'Ouvre le panneau de configuration pas à pas sur Discord pour désigner tes salons (logs, alertes de sanctions, accueil), régler le rôle modérateur, le fuseau et les outils de sécurité' },
            { name: '/channel duplicate', body: 'Clone le salon courant (ou un salon choisi via l’option facultative salon) avec ses permissions, sous un nouveau nom ou avec le suffixe -copy' },
            { name: '/channel clear', body: 'Clone le salon courant à l’identique (mêmes permissions et position) puis supprime l’ancien pour repartir sur un historique propre' },
          ],
        },
      ],
      faq: [
        {
          q: 'Combien de salons faut-il créer au lancement d’un serveur Discord ?',
          a: 'Entre 8 et 12 salons suffisent pour démarrer sans noyer les arrivants : règlement, annonces, général, médias, un ou deux vocaux, plus un salon staff et un salon logs',
        },
        {
          q: 'Quelle est la limite maximale de salons sur Discord ?',
          a: 'Discord fixe le plafond à 500 salons par serveur (catégories comprises), avec au maximum 50 catégories et 50 salons par catégorie',
        },
        {
          q: 'Faut-il créer un salon pour chaque jeu ou sujet dès le début ?',
          a: 'Non. Regroupe les sujets dans un salon général au début, puis ouvre un salon dédié uniquement quand un thème revient chaque jour et gêne les autres discussions',
        },
        {
          q: 'Comment éviter d’avoir dix salons vocaux vides ?',
          a: 'Remplace la pile de vocaux fixes par un salon générateur de vocaux temporaires : le salon apparaît quand un membre rejoint et disparaît dès qu’il se vide',
        },
        {
          q: 'Comment savoir quels salons supprimer sur un vieux serveur ?',
          a: 'Regarde les salons sans message depuis 30 jours et fusionne les thèmes proches. Le module Santé des salons de Kotbo (offre Plus, en bêta) liste directement les salons inactifs à archiver',
        },
      ],
    },
    en: {
      title: 'Discord Channel Ideas by Server Size and Theme',
      h1: 'Discord channel ideas: clean layouts by server size and community theme',
      description:
        'Discord channel ideas organized by server size and theme (community, gaming, support, creative) so newcomers find active chats instead of empty rooms.',
      lead: 'Spinning up twenty-five channels on day one is the fastest way to make an active group look dead. When ten people split across eight overlapping chats, every room shows three-day-old messages. Start with a tight layout and add rooms only when a topic outgrows the main chat',
      tldr: 'Discord allows up to 500 channels per server (50 per category), yet most servers run best starting with 8 to 12 channels across 3 or 4 categories. Match categories to your size and theme, and replace rows of empty voice rooms with one Join-to-Create generator',
      sections: [
        {
          h2: 'Why too many channels kill chat',
          body: 'Visitors decide whether a server is alive within seconds. Five busy channels invite replies; twenty silent rooms drive people away. Treat Discord’s hard caps (500 total channels, 50 categories and 50 channels per category) as technical limits rather than a target',
        },
        {
          h2: 'Starter layouts by server size',
          body: 'A 30-person hangout and a 2,000-member hub need different structures. Split a channel only when conversation moves too fast for regulars to follow',
          table: {
            caption: 'Discord channel layouts scaled by active member count',
            headers: ['Server size', 'Recommended categories', 'Core channels', 'What to skip'],
            rows: [
              ['Small (< 50 active)', '3: Info, Hangout, Staff', '#rules, #announcements, #general, #media, 1 voice room, #staff', 'Separate channels for every game or topic'],
              ['Medium (50–500 active)', '4–5: Info, Community, Topics, Voice, Staff', 'Add #tickets, #suggestions, a forum channel and 1 temp-voice hub', 'Leaving 8 permanent voice channels empty'],
              ['Large (500+ active)', 'Opt-in categories via Onboarding', '7+ default channels, topic channels gated by Onboarding answers', 'Showing every niche room to newcomers'],
            ],
          },
          links: [
            { href: '/en/blog/discord-onboarding', label: 'Use Discord Onboarding to filter channels on join' },
          ],
        },
        {
          h2: 'Channel ideas by server theme',
          body: 'On dash.kotbo.fr, the onboarding wizard organizes server templates around four themes (Community, Gaming, Support, Creative) and lets you adopt existing channels by ID without creating duplicates',
          items: [
            { title: 'General community', body: 'Focus on #introductions, #general, #media-sharing, #events and a couple of casual hangout rooms instead of rigid sub-topics' },
            { title: 'Gaming', body: 'Include #looking-for-group, #patch-notes, a dedicated #bot-commands room away from main chat and temporary voice rooms for squads' },
            { title: 'Help and support', body: 'Rely on Forum channels (one thread per question with Solved/Open tags) and a #tickets panel for private troubleshooting' },
            { title: 'Creative and showcase', body: 'Set up #showcase and #feedback channels with automatic threads under each upload so critiques stay attached to the work' },
          ],
        },
        {
          h2: 'Private and utility channels to include',
          body: 'Alongside member-facing rooms, a small back-of-house category keeps moderation, rules and bot alerts out of public view',
          points: [
            'A read-only #rules channel paired with your rules message or Onboarding rules screen',
            'A staff-only #logs channel (or separate channels for message, member and moderation logs)',
            'A #staff-chat room for handling reports, raid alerts and team decisions',
            'A private #community-updates channel if you turn on Community mode, required for official Discord notices',
          ],
          links: [
            { href: '/en/blog/discord-server-rules-bot', label: 'Write and publish a clean #rules channel' },
          ],
        },
        {
          h2: 'Keeping voice and threads tidy',
          body: 'Sidebar clutter usually comes from unused voice rooms and messy media chats. Kotbo handles this in the Channels page (Auto-thread & channels module, free and off by default) alongside Channel health (Plus plan, in beta)',
          items: [
            { title: 'Join-to-Create temporary voice', body: 'One trigger channel spins up a personal voice room when joined and removes it as soon as everyone leaves, replacing rows of empty rooms' },
            { title: 'Auto-threads and sticky messages', body: 'Open a discussion thread on every new showcase post and pin a sticky reminder at the bottom of active channels' },
            { title: 'Channel health audit (Plus, beta)', body: 'Kotbo’s Channel health page spots silent or overloaded rooms so you know what to merge or archive' },
          ],
          links: [
            { href: '/en/blog/discord-temp-voice-channels', label: 'Set up Join-to-Create temporary voice channels' },
          ],
        },
        {
          h2: 'Discord commands for setup and channel cleanup',
          body: 'Inside Discord, /setup opens the interactive checklist to wire up your core channels and security tools, while two /channel subcommands help staff clone or wipe rooms day to day',
          commands: [
            { name: '/setup', body: 'Opens the step-by-step Discord checklist to bind existing log, sanction-alert and welcome channels, pick your moderator role and timezone, and enable security tools' },
            { name: '/channel duplicate', body: 'Clones the current channel (or an optional target via salon) along with its permissions under a custom name or a -copy suffix' },
            { name: '/channel clear', body: 'Recreates the current channel in the same position with its settings intact to wipe old message history cleanly' },
          ],
        },
      ],
      faq: [
        {
          q: 'How many channels should a new Discord server have?',
          a: 'Around 8 to 12 channels is ideal at launch: rules, announcements, general chat, media, one or two voice rooms, plus private staff and log channels',
        },
        {
          q: 'What is the maximum number of channels on a Discord server?',
          a: 'Discord caps servers at 500 total channels (categories included), with up to 50 categories and up to 50 channels inside any single category',
        },
        {
          q: 'Should I create a channel for every game or topic right away?',
          a: 'No. Keep conversations together in #general at first, and spin up a dedicated channel only when one topic dominates daily chat',
        },
        {
          q: 'How do I avoid having ten empty voice channels?',
          a: 'Use a temporary voice generator (Join to Create): members join one hub channel to get their own room, which deletes itself when empty',
        },
        {
          q: 'How do I clean up dead channels on an older server?',
          a: 'Archive or merge any room with no real messages over the last 30 days. Kotbo’s Channel health page (Plus plan, in beta) highlights inactive channels automatically',
        },
      ],
    },
  },
};
