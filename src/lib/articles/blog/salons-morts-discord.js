/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'salons-morts-discord', en: 'discord-dead-channels' },
  date: '2027-03-16',
  author: 'Kotbo',
  modules: ['channel_health'],
  series: 'growth',
  text: {
    fr: {
      title: 'Salons morts Discord : repérer et fusionner les canaux',
      h1: 'Salons morts sur Discord : comment les repérer, les fusionner ou les archiver proprement',
      description:
        'Repérer et nettoyer les salons morts sur Discord : audit manuel, règle de fusion ou passage en forum, et moniteur Santé des salons (Channel Health) de Kotbo.',
      lead: 'Chaque serveur finit par accumuler des salons créés pour un jeu oublié, un thème trop étroit ou un événement passé. Un nouveau membre qui ouvre dix salons vides avant d’en trouver un vivant repart vite. Nettoyer ces salons morts demande de bons seuils et une méthode qui ne perd pas l’historique utile',
      tldr: 'Un salon mort dilue l’activité et encombre la barre latérale. Après un contrôle manuel des derniers messages, Santé des salons dans Kotbo (Plus) mesure les messages par jour, les auteurs uniques et la tendance sur 7 à 90 jours, suggère d’archiver, fusionner ou diviser, et archive proprement en lecture seule',
      sections: [
        {
          h2: 'Pourquoi les salons vides nuisent',
          body: 'Garder un salon « au cas où » paraît sans conséquence, mais la liste des salons décide de la première impression d’un membre et du travail de ton staff',
          points: [
            'L’activité réelle semble plus faible qu’elle ne l’est quand trente messages par jour se dispersent sur quinze salons',
            'Les nouveaux posent des questions dans un salon abandonné et n’obtiennent jamais de réponse',
            'Les modérateurs doivent quand même surveiller ces salons pour éviter qu’un spammeur y poste sans être vu',
            'Sur téléphone, faire défiler trois écrans de catégories mortes décourage d’aller chercher les bons salons',
          ],
        },
        {
          h2: 'Repérer les salons morts à la main',
          body: 'Discord ne propose aucun rapport natif listant les salons inactifs. Sans outil dédié, tu peux déjà faire un tri trimestriel rapide avec trois vérifications simples',
          steps: [
            { title: 'Note la date du dernier message', body: 'Parcours tes catégories une par une : tout salon de discussion sans nouveau message depuis 30 jours est suspect' },
            { title: 'Compte les auteurs distincts', body: 'Un salon avec vingt messages par mois écrits par une seule personne qui partage des liens reste un salon mort sur le plan communautaire' },
            { title: 'Mets à part les salons en lecture seule', body: 'Règlement, annonces, salon piège anti-bot ou archives volontaires sont calmes par nature : ne les classe jamais avec les salons de discussion' },
          ],
          links: [
            { href: '/blog/idees-salons-discord', label: 'Structurer des catégories et salons Discord qui restent actifs' },
          ],
        },
        {
          h2: 'Mesurer avec Santé des salons',
          body: 'Dans Kotbo (inclus dans l’offre Plus, avec le module Statistiques actif), Santé des salons analyse les salons textuels sur une fenêtre réglable de 7 à 90 jours et évite les décisions à l’instinct',
          items: [
            { title: 'Trois sensibilités prêtes', body: 'Choisis une sensibilité Indulgente (30 jours, mort sous 1 msg/semaine), Équilibrée par défaut (14 jours, mort sous 2 msg/semaine) ou Stricte (7 jours), ou fixe tes propres seuils' },
            { title: 'Six états et un score sur 100', body: 'Dans Analytics > Salons > Santé des salons, chaque salon reçoit un état (Mort, En déclin, Calme, Sain, En croissance ou Saturé), son volume de messages par jour, ses auteurs uniques et le taux de questions sans réponse' },
            { title: 'Exclusions automatiques', body: 'Le salon piège configuré et la catégorie d’archives sont exclus pour éviter les fausses alertes en boucle ; tu ajoutes d’un clic tes salons fixes' },
            { title: 'Rapports périodiques ou action manuelle', body: 'Règle séparément l’archivage des salons morts et la division des salons saturés en Notification seulement ou en Automatique, avec un digest hebdomadaire' },
          ],
          links: [
            { href: '/blog/analyser-statistiques-serveur-discord', label: 'Lire les courbes d’activité et de temps de réponse dans Analytics' },
          ],
        },
        {
          h2: 'Commandes slash Santé des salons',
          body: 'Les administrateurs peuvent lancer un bilan instantané, régler la fenêtre d’analyse ou archiver un salon directement depuis Discord sans ouvrir le dashboard',
          commands: [
            { name: '/channelhealth analyse', body: 'Classe les salons textuels du serveur en sains, surchargés, sous-utilisés ou morts et affiche les cinq salons les plus actifs' },
            { name: '/channelhealth activer salon-alertes:<salon>', body: 'Active le moniteur de santé des salons et désigne le salon staff qui recevra les rapports' },
            { name: '/channelhealth config mode-split:<mode> mode-archive:<mode> periode:<7-90>', body: 'Passe le découpage ou l’archivage en Notification seulement ou Automatique et règle la période d’analyse entre 7 et 90 jours' },
            { name: '/channelhealth archiver salon:<salon>', body: 'Déplace le salon dans la catégorie Archives, retire le droit d’écrire à @everyone et laisse l’historique lisible' },
          ],
        },
        {
          h2: 'Archiver, fusionner ou passer en forum',
          body: 'Discord n’offre aucun moyen de fusionner automatiquement l’historique de deux salons en un seul. Choisis l’action adaptée à chaque cas selon l’usage réel du salon, comme dans cette grille de décision',
          table: {
            caption: 'Choisir entre archiver, fusionner ou convertir un salon Discord inactif',
            headers: ['Situation du salon', 'Décision conseillée', 'Comment l’appliquer sans perte'],
            rows: [
              ['Sujet dépassé (ancien jeu ou événement fini)', 'Archiver', 'Lance /channelhealth archiver : l’historique reste consultable en lecture seule'],
              ['Deux salons proches sous-utilisés', 'Fusionner vers un seul salon', 'Préviens dans l’ancien salon avec un lien vers le salon gardé, puis archive le doublon'],
              ['Questions ponctuelles qui tombent dans le vide', 'Convertir en salon Forum', 'Remplace plusieurs petits salons d’entraide par un Forum à étiquettes par thème'],
              ['Salon saturé (plus de 120 msg/jour par défaut)', 'Diviser ou ajouter un fil', 'Accepte la suggestion de split dans Kotbo ou passe les discussions longues en fils auto'],
            ],
          },
          links: [
            { href: '/blog/statistiques-serveur-discord', label: 'Voir tous les outils de statistiques et de suivi des salons' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment repérer les salons morts sur un serveur Discord ?',
          a: 'Vérifie à la main la date du dernier message et le nombre de participants différents, ou utilise Santé des salons dans Kotbo (Plus) : la commande /channelhealth analyse et le tableau Santé des salons classent chaque salon textuel sur 7 à 90 jours',
        },
        {
          q: 'Peut-on fusionner deux salons Discord sans perdre les messages ?',
          a: 'Discord ne fusionne pas deux historiques dans un même salon. La bonne méthode consiste à orienter les membres vers le salon principal avec un message épinglé, puis à archiver l’ancien salon en lecture seule',
        },
        {
          q: 'Faut-il supprimer ou archiver un salon inactif ?',
          a: 'Archive plutôt que de supprimer dès que le salon contient des guides, des créations ou des souvenirs. La commande /channelhealth archiver déplace le salon dans une catégorie Archives et bloque seulement l’envoi de nouveaux messages',
        },
        {
          q: 'Quels salons faut-il exclure de Santé des salons ?',
          a: 'Exclus les salons volontairement calmes : règlement, annonces, présentation du serveur, logs staff et salon piège anti-bot (le honeypot est exclu par défaut dans Kotbo)',
        },
        {
          q: 'Santé des salons est-il inclus dans l’offre gratuite de Kotbo ?',
          a: 'Non. Santé des salons fait partie de l’offre Kotbo Plus (5 € HT/mois ou 30 € HT/an), tout comme l’onglet Santé des salons dans Analytics',
        },
      ],
    },
    en: {
      title: 'Discord Dead Channels: Find, Merge and Archive Them',
      h1: 'Dead channels on Discord: how to spot, merge or archive inactive rooms cleanly',
      description:
        'Find and clean up dead Discord channels: manual audit, when to merge or switch to a Forum, and how Kotbo’s Channel health monitor tracks activity.',
      lead: 'Every growing Discord server piles up text channels made for an old game, a narrow topic or a finished event. When newcomers scroll past ten empty rooms before finding an active chat, they leave. Pruning dead channels takes clear activity thresholds and a clean way to keep old messages intact',
      tldr: 'Dead channels dilute conversation and bloat mobile navigation. After checking last-message dates and unique authors, Kotbo’s Channel health module (Plus) scores text channels over 7 to 90 days, suggests archiving, merging or splitting, and archives dead channels to read-only without wiping history',
      sections: [
        {
          h2: 'Why dead channels hurt active servers',
          body: 'Keeping an empty channel around “just in case” looks harmless, yet every silent room weakens how your server feels to newcomers and takes extra moderation effort',
          points: [
            'Thirty messages a day look vibrant in two channels and dead when split across fifteen rooms',
            'New members ask questions in an abandoned channel and assume nobody on the server answers',
            'Moderators still have to patrol quiet rooms where scam links or spam can sit unnoticed for hours',
            'On mobile, scrolling through screens of empty categories hides the channels where people actually talk',
          ],
        },
        {
          h2: 'Spot dead channels by hand first',
          body: 'Discord has no native report for inactive channels. Before reaching for automation, a quarterly pass with three manual checks catches obvious clutter',
          steps: [
            { title: 'Check the last active date', body: 'Walk through each category: any discussion channel with zero messages over the past 30 days is a candidate for cleanup' },
            { title: 'Count unique participants', body: 'A room with twenty posts a month from a single person pasting links is functionally dead as a conversation space' },
            { title: 'Separate intentionally quiet rooms', body: 'Rules, announcements, staff logs, honeypots and intentional archives should never be judged on daily chat volume' },
          ],
          links: [
            { href: '/en/blog/discord-channel-ideas', label: 'Organize Discord channel categories so rooms stay active' },
          ],
        },
        {
          h2: 'Track channel health in Kotbo',
          body: 'Inside Kotbo Plus (powered by the Analytics module), Channel health measures real text-channel traffic over 7 to 90 days so pruning stays objective',
          items: [
            { title: 'Three built-in sensitivity presets', body: 'Choose Lenient (30 days, dead under 1 msg/week), Balanced by default (14 days, dead under 2 msg/week) or Strict (7 days), or set custom thresholds' },
            { title: 'Status labels and 0–100 score', body: 'Analytics > Channel health labels each room as dead, declining, quiet, healthy, growing or saturated alongside daily messages, unique authors and unanswered rate' },
            { title: 'Smart default exclusions', body: 'Your honeypot channel and archive category are excluded automatically so archived rooms do not trigger repeat alerts; exclude read-only rooms in one click' },
            { title: 'Notify-only or automatic actions', body: 'Pick Notify only or Automatic separately for archiving dead rooms and splitting overloaded ones, paired with a weekly digest' },
          ],
          links: [
            { href: '/en/blog/discord-server-analytics', label: 'Read channel response times and activity curves in Analytics' },
          ],
        },
        {
          h2: 'Channel health slash commands',
          body: 'Admins can run an instant channel audit, adjust thresholds or archive a room straight inside Discord',
          commands: [
            { name: '/channelhealth analyse', body: 'Sorts text channels into healthy, overloaded, underused or dead and lists the five busiest rooms' },
            { name: '/channelhealth activer', body: 'Turns on the Channel health monitor and optionally picks the alert channel for reports' },
            { name: '/channelhealth config', body: 'Sets notify-only or automatic mode for splits and archiving, plus the 7 to 90-day analysis window' },
            { name: '/channelhealth archiver', body: 'Moves a text channel to your Archives category, blocks @everyone from sending messages and leaves history readable' },
          ],
        },
        {
          h2: 'Archive, merge or convert to Forum',
          body: 'Discord cannot merge message histories from two channels into one timeline. Pick the right cleanup move based on why the channel went quiet',
          table: {
            caption: 'Cleanup action guide for quiet and overloaded Discord channels',
            headers: ['Channel pattern', 'Best move', 'How to execute cleanly'],
            rows: [
              ['Finished game hype or past event', 'Archive', 'Run /channelhealth archiver to lock posting while keeping history searchable'],
              ['Two overlapping quiet topics', 'Merge into one room', 'Pin a redirect notice in the weaker channel for a week, then archive it'],
              ['Sporadic help questions going unanswered', 'Switch to a Forum channel', 'Replace three small topic rooms with one tagged Discord Forum channel'],
              ['Saturated room (120+ msg/day default)', 'Split or use threads', 'Accept Kotbo’s split suggestion or enable auto-threads for long topics'],
            ],
          },
          links: [
            { href: '/en/blog/discord-server-stats', label: 'See all Discord stats and server health tools in Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I find dead channels on my Discord server?',
          a: 'Check last-message dates and unique posters manually, or run Kotbo’s Channel health monitor (Plus) via /channelhealth analyse or Analytics > Channel health to rank every text channel over 7 to 90 days',
        },
        {
          q: 'Can you merge two Discord channels without losing messages?',
          a: 'Discord does not combine message histories from two separate channels. Instead, direct members to the surviving channel with a pinned redirect message, then archive the older channel in read-only mode',
        },
        {
          q: 'Should I delete or archive an inactive Discord channel?',
          a: 'Archive instead of deleting whenever the channel holds helpful answers, artwork or community history. /channelhealth archiver moves it into an Archives category and turns off Send Messages for @everyone',
        },
        {
          q: 'Which channels should be excluded from channel health checks?',
          a: 'Exclude read-only and utility rooms such as rules, announcements, staff logs and your anti-bot honeypot channel (Kotbo excludes configured honeypots automatically)',
        },
        {
          q: 'Is Kotbo’s Channel health module free?',
          a: 'No. Channel health is included in Kotbo Plus (€5/month excl. VAT or €30/year) alongside full Analytics history and the Channel health dashboard tab',
        },
      ],
    },
  },
};
