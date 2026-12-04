/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'promouvoir-serveur-discord', en: 'promote-discord-server' },
  date: '2027-02-28',
  author: 'Kotbo',
  modules: ['bump_reminder'],
  series: 'growth',
  text: {
    fr: {
      title: 'Promouvoir son serveur Discord sans spammer',
      h1: 'Comment faire connaître son serveur Discord sans spammer (annuaires, site et partenariats)',
      description:
        'Promouvoir son serveur Discord proprement : préparer l’accueil, utiliser Disboard et le rappel de bump, ouvrir un site public et suivre les partenariats.',
      lead: 'Envoyer des invitations en message privé ou balancer son lien dans le chat général d’autres serveurs attire surtout des bannissements et des curieux qui repartent dans la minute. Faire connaître un serveur Discord repose sur quatre canaux propres et sur la mesure de qui reste au bout de sept jours',
      tldr: 'Avant de faire la promotion de ton serveur, prépare ton accueil et ton règlement pour garder les visiteurs. Combine ensuite les annuaires avec un rappel de /bump automatique, un site communautaire indexé sur Google, des partenariats ciblés et une invitation dédiée par canal pour suivre la rétention réelle',
      sections: [
        {
          h2: 'Préparer le serveur avant la promo',
          body: 'Beaucoup d’efforts de promotion échouent dès l’arrivée : les nouveaux repartent dans les cinq premières minutes devant des salons vides ou incompréhensibles',
          points: [
            'Définis un sujet clair dès le titre et la description du serveur plutôt que « serveur gaming chill pour tout le monde »',
            'Règle l’Onboarding natif de Discord et un salon d’accueil lisible qui explique quoi faire en deux clics',
            'Garde seulement quatre à six salons actifs au début pour concentrer les conversations au lieu de montrer quinze salons déserts',
            'Teste toi-même le parcours avec un second compte : où atterrit un inconnu quand il clique sur ton lien',
          ],
        },
        {
          h2: 'Annuaires et rappel de bump',
          body: 'Les annuaires restent la source la plus simple au démarrage. Tu crées une fiche avec des étiquettes précises, puis tu tapes /bump régulièrement pour remonter en haut de liste',
          steps: [
            { title: 'Soigne ta fiche d’annuaire', body: 'Sur Disboard, Discadia, DiscordServers.com, Disforge ou DiscordL.org, décris clairement tes activités, ta langue et l’ambiance sans aligner trente emojis' },
            { title: 'Bumpe dans un salon dédié', body: 'Crée un salon #bump ouvert aux volontaires plutôt que de polluer le salon général' },
            { title: 'Laisse Kotbo rappeler l’échéance', body: 'Le module Rappel de bump (gratuit, actif par défaut) détecte automatiquement les réponses publiques de /bump sur Disboard (2 h), Discadia (4 h), DiscordServers.com (6 h), Disforge (4 h) et DiscordL.org (2 h)' },
            { title: 'Coupe les pings inutiles', body: 'Chaque membre peut choisir de ne plus être mentionné lors du rappel avec /bump-ping desactiver (et réactiver avec /bump-ping activer)' },
          ],
          links: [
            { href: '/blog/rappel-bump-disboard', label: 'Tout savoir sur le rappel de bump Disboard avec Kotbo' },
          ],
        },
        {
          h2: 'Exister sur Google avec un site public',
          body: 'Un serveur Discord fermé n’apparaît pas dans les résultats Google : un moteur de recherche ne voit ni tes salons, ni tes discussions, ni ton wiki',
          items: [
            { title: 'Vitrine hors de Discord', body: 'Le module Site communautaire de Kotbo (inclus dans Plus) prépare un site sur dash.kotbo.fr/s/ton-serveur avec présentation, règlement, équipe et blocs tirés du serveur en direct' },
            { title: 'Wiki et forum indexés', body: 'Ton wiki et les sujets de tes salons forum publics deviennent des pages web lisibles par Google et par les curieux avant même de créer ou connecter un compte' },
            { title: 'Tunnel de visite mesuré', body: 'Le bouton Rejoindre passe par une invitation étiquetée Site web pour compter les visiteurs, les clics, les arrivées et les membres encore là après 7 jours sans cookie' },
          ],
          links: [
            { href: '/blog/creer-site-serveur-discord', label: 'Créer le site de ton serveur Discord sans coder' },
          ],
        },
        {
          h2: 'Partenariats et réseaux sans spam',
          body: 'Un seul partenariat avec un serveur qui partage ton public vaut mieux que vingt échanges bâclés. Même règle sur TikTok, YouTube ou Reddit : apporte d’abord une ressource utile, puis propose le serveur comme suite logique',
          points: [
            'Choisis des serveurs proches en thème et en taille, et pose l’accord par écrit (fréquence, salon, durée)',
            'Crée une invitation permanente distincte par partenaire et par réseau social, au lieu de coller le même lien partout',
            'Nomme chaque lien dans la page Invitations de Kotbo pour comparer les arrivées et le taux de rétention dans l’onglet Provenances',
          ],
          links: [
            { href: '/blog/partenariat-serveur-discord', label: 'Méthode complète pour monter des partenariats Discord' },
          ],
        },
        {
          h2: 'Plan de suivi par canal de promo',
          body: 'Ne te fie jamais au simple compteur d’utilisations d’une invitation : un canal qui amène cinquante arrivées et quarante-huit départs le soir même te fait perdre du temps',
          table: {
            caption: 'Suivre chaque source de promotion sur un serveur Discord',
            headers: ['Canal de promotion', 'Lien à utiliser', 'Indicateur à suivre', 'Action après 30 jours'],
            rows: [
              ['Annuaires (/bump)', 'Lien géré par l’annuaire ou lien dédié', 'Membres restés à J+7 dans Provenances', 'Ajuster tags et description si rétention faible'],
              ['Site communautaire', 'Invitation auto « Site web »', 'Taux visiteurs → Rejoindre → J+7', 'Compléter les pages wiki ou FAQ qui attirent'],
              ['Partenariats', 'Un lien permanent nommé par partenaire', 'Arrivées nettes (entrées moins départs)', 'Couper ou suspendre les liens qui amènent des bots'],
              ['Réseaux sociaux', 'Un lien permanent par profil (YouTube, X, TikTok)', 'Part des arrivées attribuées et rétention', 'Doubler le format qui amène des membres actifs'],
            ],
          },
        },
      ],
      faq: [
        {
          q: 'Comment faire connaître son serveur Discord gratuitement ?',
          a: 'Soigne d’abord ton accueil, inscris ton serveur sur des annuaires comme Disboard en utilisant /bump avec un rappel automatique (gratuit dans Kotbo), et noue quelques partenariats ciblés avec des serveurs du même thème',
        },
        {
          q: 'Pourquoi la pub en message privé est-elle une mauvaise idée ?',
          a: 'Envoyer des invitations non sollicitées en MP viole les règles de la plupart des serveurs et déclenche des signalements Discord pour spam. Même quand le lien passe, ces comptes repartent presque aussitôt',
        },
        {
          q: 'Combien de bumps par jour peut-on faire sur Disboard ?',
          a: 'Disboard autorise un /bump toutes les 2 heures, soit jusqu’à 12 par jour. Pour ne pas épuiser un seul modérateur, ouvre le salon #bump aux membres et laisse Kotbo poster le rappel',
        },
        {
          q: 'Comment savoir quel canal ramène vraiment des membres ?',
          a: 'Crée une invitation permanente différente par source (Disboard, partenaire, bio TikTok) et nomme-la dans la page Invitations de Kotbo. L’onglet Provenances affiche les arrivées et le taux de rétention de chaque source',
        },
        {
          q: 'Un serveur Discord peut-il apparaître dans Google ?',
          a: 'Pas directement, car les salons Discord sont fermés aux moteurs de recherche. Publier un site communautaire avec pages, wiki et forum public recopié rend ton serveur trouvable sur Google',
        },
      ],
    },
    en: {
      title: 'How to Promote a Discord Server Without Spamming',
      h1: 'How to promote your Discord server without spamming: directories, website and partnerships',
      description:
        'Promote a Discord server cleanly without DM spam: prepare onboarding, use Disboard with a bump reminder, launch a public website and track partner invites.',
      lead: 'Dropping invite links into random DMs or self-promo dumps mostly gets your accounts banned and brings in users who leave sixty seconds later. Growing a Discord server without spam comes down to four steady channels and measuring which links bring members who actually stay',
      tldr: 'Fix your landing channels and Onboarding before chasing traffic. Then combine server directories with an automated /bump reminder, a Google-indexable community site, targeted server partnerships and separate tracked invite links so you double down on sources with real retention',
      sections: [
        {
          h2: 'Fix your server before promoting it',
          body: 'Most promotion fails after the click: newcomers leave within five minutes when they land in an empty or confusing channel list',
          points: [
            'Give your server a clear niche instead of a vague “chill gaming hangout for everyone” pitch',
            'Set up Discord Onboarding and a readable rules/start channel so newcomers know where to chat in seconds',
            'Keep only four to six active text channels early on instead of spreading three messages a day across twenty rooms',
            'Test the join flow with a second account to see exactly what a stranger sees on arrival',
          ],
        },
        {
          h2: 'Server directories and bump reminders',
          body: 'Server directories remain the easiest free traffic source for a new community. Write a clean listing with accurate tags and keep your server visible with regular /bump commands',
          steps: [
            { title: 'Write an honest listing', body: 'On Disboard, Discadia, DiscordServers.com, Disforge or DiscordL.org, clearly list your language, topic and active hours without stuffing keywords' },
            { title: 'Keep bumps in a dedicated channel', body: 'Create a #bump channel open to regulars so reminders never interrupt real conversations in #general' },
            { title: 'Let Kotbo track the cooldown', body: 'Kotbo’s free Bump reminder module is enabled by default and automatically detects successful /bump replies for Disboard (2h), Discadia (4h), DiscordServers.com (6h), Disforge (4h) and DiscordL.org (2h)' },
            { title: 'Let members mute pings', body: 'Anyone who bumped last can turn reminder mentions off or back on anytime using /bump-ping disable or /bump-ping enable' },
          ],
          links: [
            { href: '/en/blog/disboard-bump-reminder', label: 'How Kotbo’s Disboard bump reminder works' },
          ],
        },
        {
          h2: 'Get found on Google with a site',
          body: 'Everything inside a Discord server stays behind a login wall, which means search engines cannot read your guides, updates or discussions',
          items: [
            { title: 'Public server showcase', body: 'Kotbo’s Community website module (included in Plus) builds a public site at dash.kotbo.fr/s/your-server with rules, team, leaderboards and live server blocks' },
            { title: 'Searchable wiki and forum', body: 'Your wiki pages and mirrored public Discord forum threads turn into real web pages visitors can read before joining' },
            { title: 'Cookie-free join tracking', body: 'The site’s Join button uses a tracked invite labelled Site web so you see visitors, clicks, joins and 7-day retention in one funnel' },
          ],
          links: [
            { href: '/en/blog/website-for-discord-server', label: 'Build a website for your Discord server without coding' },
          ],
        },
        {
          h2: 'Partnerships and social channels',
          body: 'One well-matched partnership beats twenty rushed ad swaps. The same rule holds on YouTube, TikTok or Reddit: share something useful first and link your Discord as the place to continue the conversation',
          points: [
            'Partner with servers of similar size and audience, and pin the exact terms (channel, repost schedule, duration)',
            'Create one permanent invite link per partner and per social bio instead of pasting the same generic invite everywhere',
            'Label every invite in Kotbo’s Invites page so the Sources tab compares real joins and retention by channel',
          ],
          links: [
            { href: '/en/blog/discord-server-partnerships', label: 'How to run Discord server partnerships that bring members' },
          ],
        },
        {
          h2: 'Track what brings members who stay',
          body: 'Raw click counts lie. A source that sends fifty joins and forty-eight instant leaves creates moderation noise without growing your active core',
          table: {
            caption: 'Promotion channel tracking plan for Discord servers',
            headers: ['Channel', 'Invite setup', 'Metric to watch', 'Action after 30 days'],
            rows: [
              ['Directories (/bump)', 'Directory-managed or dedicated invite', 'Members retained past day 7 in Sources', 'Refine tags and summary if bounce is high'],
              ['Community website', 'Automatic “Site web” tracked invite', 'Visitor → Join click → 7-day retention', 'Expand wiki or forum topics people search for'],
              ['Partnerships', 'One named invite per partner server', 'Net joins (joined minus left)', 'Suspend or end swaps sending throwaway accounts'],
              ['Social bios', 'One permanent link per platform bio', 'Share of total joins and retention %', 'Focus content on the platform sending regulars'],
            ],
          },
        },
      ],
      faq: [
        {
          q: 'How do I promote my Discord server for free?',
          a: 'Polish your Onboarding and starter channels first, list your server on directories like Disboard using /bump with a free bump reminder such as Kotbo, and trade targeted partnerships with similar-sized communities',
        },
        {
          q: 'Why does DM advertising hurt a Discord server?',
          a: 'Unsolicited DM invites violate server rules and trigger Discord spam reports. Even when users click through, DM-harvested accounts rarely participate and usually leave within minutes',
        },
        {
          q: 'How often can you bump a server on Disboard?',
          a: 'Once every 2 hours. Opening a #bump channel to trusted members and using Kotbo’s automatic reminder keeps bumps consistent without burning out one moderator',
        },
        {
          q: 'How do I know which promotion channel works best?',
          a: 'Generate a separate never-expiring invite for each partner, social bio and directory, then label each code in Kotbo’s Invites page. The Sources tab shows joins and retention per source',
        },
        {
          q: 'Can a Discord server show up in Google search results?',
          a: 'Not directly, because server channels are hidden from crawlers. Publishing a community site with a public wiki and mirrored forum pages makes your community discoverable on Google',
        },
      ],
    },
  },
};
