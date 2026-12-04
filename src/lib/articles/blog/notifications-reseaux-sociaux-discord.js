/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'notifications-reseaux-sociaux-discord', en: 'social-media-notifications-discord' },
  date: '2027-03-27',
  author: 'Kotbo',
  modules: ['social_networks'],
  series: 'community',
  text: {
    fr: {
      title: 'Notifications réseaux sociaux Discord sans spam',
      h1: 'Relayer ses vidéos, lives et réseaux sociaux sur Discord sans spammer @everyone',
      description:
        'Relayer YouTube, Twitch, GitHub et liens sociaux sur Discord sans noyer ton serveur : salons dédiés, rôles à la carte, aperçus de liens et limites natives.',
      lead: 'Regrouper tes vidéos, tes lives et tes sorties de projet dans Discord évite à ta communauté de courir après cinq applications différentes. Mais si chaque publication part avec @everyone dans un salon unique, les membres coupent le serveur en sourdine au bout d’une semaine',
      tldr: 'Discord propose les salons d’annonces suivables et des webhooks pour les flux externes, sans surveillance native des chaînes. Centralise YouTube, Twitch, GitHub et Hugging Face dans Réseaux sociaux sur Kotbo avec un rôle de mention par type de contenu, et active Aperçus de liens pour enrichir les posts X, Bluesky, TikTok ou Instagram partagés à la main',
      sections: [
        {
          h2: 'Ce que Discord gère seul, et ses limites',
          body: 'Discord ne vérifie jamais de lui-même si un compte externe a publié quelque chose. Il fournit en revanche deux briques natives utiles pour diffuser proprement ce qui arrive sur ton serveur',
          items: [
            { title: 'Salons d’annonces (serveur Communauté)', body: 'Un salon de type Annonces affiche un bouton Suivre : les autres serveurs peuvent recevoir automatiquement tes messages publiés dedans. Attention : il faut cliquer sur Publier sur chaque message ou laisser un bot publier proprement' },
            { title: 'Webhooks entrants', body: 'Si tu utilises un outil tiers ou un script personnel pour relayer un flux RSS, un compte X ou Mastodon, le webhook reçoit le message dans un salon précis sans nécessiter de bot complet' },
            { title: 'Aperçus intégrés', body: 'Discord génère un aperçu standard pour la plupart des liens collés dans le tchat, mais cet aperçu reste souvent vide ou tronqué sur certains réseaux sociaux comme X, TikTok ou Instagram' },
          ],
          links: [
            { href: '/blog/webhook-discord', label: 'Créer et sécuriser un webhook Discord entrant' },
          ],
        },
        {
          h2: 'Séparer les flux pour éviter le bruit',
          body: 'Mélanger un live de quatre heures, trois Shorts quotidiens et quinze commits GitHub dans un seul #annonces rend le salon illisible. Donne à chaque rythme de publication son endroit et sa règle de notification',
          table: {
            caption: 'Répartition conseillée selon la fréquence des publications',
            headers: ['Type de flux', 'Salon conseillé', 'Mention à choisir', 'Pourquoi'],
            rows: [
              ['Live Twitch ou YouTube', '#annonces-live', 'Rôle @Notifs Live (volontaire)', 'Rare et immédiat, intéresse ceux qui veulent rejoindre le tchat'],
              ['Vidéo longue YouTube', '#videos', 'Rôle @Notifs Vidéos', 'Rythme hebdomadaire ou bihebdomadaire'],
              ['Shorts, clips, posts sociaux', '#flux-social', 'Aucune mention', 'Trop fréquent pour notifier à chaque envoi'],
              ['Commits et releases GitHub', '#dev-updates ou #releases', 'Aucune (ou rôle @Testeurs sur releases)', 'Évite d’alerter toute la communauté à chaque commit'],
            ],
          },
        },
        {
          h2: 'Les comptes suivis dans Kotbo',
          body: 'La page Réseaux sociaux de dash.kotbo.fr centralise quatre sources vérifiées toutes les 5 minutes, avec pour chacune son salon cible, sa mention et ses modèles de message',
          items: [
            { title: 'YouTube (module YouTube)', body: 'Colle l’URL, le handle ou le nom de la chaîne. Kotbo distingue Live, Vidéo et Short avec trois champs de message séparés et des variables [title] et [channel]. Les vidéos de plus de 24 heures ne sont pas repostées à l’ajout' },
            { title: 'Twitch (module Twitch)', body: 'Annonce le démarrage du stream avec le titre, le jeu ([game]), le nombre de spectateurs ([viewers]) et la miniature, sans jamais annoncer deux fois le même live' },
            { title: 'GitHub (jusqu’à 15 dépôts publics)', body: 'Coche séparément les commits d’une branche, les releases, les pull requests et les issues selon le niveau de détail voulu' },
            { title: 'Hugging Face (jusqu’à 25 suivis)', body: 'Suit les nouveaux commits d’un modèle, d’un dataset ou d’un space, ou les nouveaux dépôts d’un auteur' },
          ],
          links: [
            { href: '/blog/notification-twitch-youtube-discord', label: 'Pas à pas complet pour les suivis YouTube et Twitch' },
          ],
        },
        {
          h2: 'Remplacer @everyone par des rôles à la carte',
          body: 'Dans le formulaire de chaque suivi sur Kotbo, le champ Mention propose @everyone, @here, n’importe quel rôle du serveur ou rien du tout. Associe un rôle par type d’alerte et laisse tes membres s’y abonner en un clic',
          steps: [
            { title: 'Crée deux ou trois rôles de notification', body: 'Par exemple @Notifs Live, @Vidéos et @Sorties. Ne laisse aucun droit particulier sur ces rôles : ils ne servent qu’à recevoir des mentions' },
            { title: 'Publie un panneau de choix', body: 'Dans Rôles par réaction sur Kotbo, crée un panneau avec un bouton par rôle dans ton salon #roles ou #accueil' },
            { title: 'Branche chaque suivi sur son rôle', body: 'Dans Réseaux sociaux, sélectionne @Notifs Live pour Twitch et le Live YouTube, et laisse le champ Mention vide sur les Shorts ou les commits' },
          ],
          links: [
            { href: '/blog/role-reaction-discord', label: 'Mettre en place des rôles par boutons avec Kotbo' },
          ],
        },
        {
          h2: 'Enrichir les liens partagés à la main',
          body: 'Pour les plateformes où tu partages tes posts au cas par cas, comme X, Bluesky, TikTok, Instagram ou Steam, le module Aperçus de liens de Kotbo (éteint par défaut dans Modules) répond au lien collé par une carte lisible avec description, chiffres, image et bouton d’ouverture, tout en masquant l’aperçu Discord natif pour éviter le doublon',
        },
      ],
      faq: [
        {
          q: 'Comment relayer plusieurs réseaux sociaux sur Discord sans spammer ?',
          a: 'Sépare les flux fréquents (Shorts, commits, clips) dans un salon silencieux sans mention, garde un salon dédié aux lives et aux grosses annonces, et remplace @everyone par des rôles de notification choisis par les membres',
        },
        {
          q: 'Quels réseaux Kotbo surveille-t-il automatiquement ?',
          a: 'La page Réseaux sociaux de Kotbo vérifie toutes les 5 minutes les chaînes YouTube (Live, Vidéo, Short), les chaînes Twitch, jusqu’à 15 dépôts GitHub publics et jusqu’à 25 suivis Hugging Face',
        },
        {
          q: 'Kotbo surveille-t-il automatiquement les comptes X, TikTok ou Instagram ?',
          a: 'Non. Pour X, Bluesky, TikTok, Instagram ou Steam, Kotbo propose le module Aperçus de liens, qui transforme un lien collé manuellement dans un salon en carte enrichie avec bouton d’ouverture',
        },
        {
          q: 'Puis-je annoncer des chaînes différentes dans des salons différents ?',
          a: 'Oui. Chaque chaîne ou dépôt ajouté dans Réseaux sociaux possède son propre sélecteur de salon Discord, sa propre mention et ses propres messages personnalisés',
        },
      ],
    },
    en: {
      title: 'Social Media Notifications on Discord Without Spam',
      h1: 'Share videos, streams and social feeds on Discord without @everyone spam',
      description:
        'Set up social media notifications on Discord cleanly: split live alerts from frequent updates, replace @everyone with opt-in roles, and enrich shared links.',
      lead: 'Piping your videos, livestreams and project updates into Discord saves your community from checking five apps. Dump everything into one channel with @everyone, though, and half your server will mute the whole place within a week',
      tldr: 'Discord offers followable Announcement channels and incoming webhooks, but it does not watch external accounts for you. Route YouTube, Twitch, GitHub and Hugging Face through Kotbo’s Social networks page using opt-in roles per feed, and turn on Link previews for X, Bluesky, TikTok or Instagram links shared by hand',
      sections: [
        {
          h2: 'What Discord handles natively',
          body: 'Discord never polls external platforms on its own, yet two built-in features help shape how updates travel once they hit your server',
          items: [
            { title: 'Announcement channels', body: 'On Community servers, Announcement channels show a Follow button so other servers can mirror your posts. Remember to hit Publish on manual announcements or keep automated feeds in a separate channel' },
            { title: 'Incoming webhooks', body: 'When you connect an external RSS bridge or custom script for a platform without direct bot polling, a channel webhook receives the post without needing a full bot account' },
            { title: 'Default link embeds', body: 'Discord builds link previews automatically for many websites, though posts from X, TikTok or Instagram often show broken thumbnails or missing text' },
          ],
          links: [
            { href: '/en/blog/discord-webhook-guide', label: 'How to create and secure Discord webhooks' },
          ],
        },
        {
          h2: 'Split feeds by noise level',
          body: 'Mixing a three-hour livestream, daily Shorts and twenty code commits into a single #announcements channel hides the updates people actually care about. Match each channel and mention setting to how often the feed fires',
          table: {
            caption: 'Recommended channel and ping routing per feed type',
            headers: ['Feed type', 'Target channel', 'Mention setting', 'Why'],
            rows: [
              ['Twitch or YouTube Live', '#go-live', 'Opt-in @Live Alerts role', 'Time-sensitive and worth a ping to people who opted in'],
              ['Full YouTube videos', '#videos', 'Opt-in @Video Alerts role', 'Low-frequency drops members can watch later'],
              ['Shorts, clips, social posts', '#social-feed', 'No mention', 'Too frequent to ping without causing mutes'],
              ['GitHub commits & releases', '#dev-feed or #releases', 'None (or @Testers on releases)', 'Keeps commit noise out of public announcements'],
            ],
          },
        },
        {
          h2: 'Feeds Kotbo watches automatically',
          body: 'Under Social networks on dash.kotbo.fr, Kotbo polls four sources every 5 minutes. Every entry keeps its own target channel, mention and message template',
          items: [
            { title: 'YouTube (YouTube module)', body: 'Paste a URL, handle or channel name. Kotbo separates Live, Video and Short uploads with distinct message fields and [title] / [channel] placeholders, skipping back-catalog uploads older than 24 hours' },
            { title: 'Twitch (Twitch module)', body: 'Posts once when a stream goes live with stream title, game ([game]), viewer count ([viewers]) and thumbnail, without repeating the same session' },
            { title: 'GitHub (up to 15 public repos)', body: 'Toggle branch commits, releases, pull requests and issues independently per repository' },
            { title: 'Hugging Face (up to 25 follows)', body: 'Track new commits on a model, dataset or space, or watch an author for new repositories' },
          ],
          links: [
            { href: '/en/blog/discord-twitch-youtube-notifications', label: 'Step-by-step Twitch and YouTube alert setup' },
          ],
        },
        {
          h2: 'Replace @everyone with opt-in roles',
          body: 'In each follow form on Kotbo, the Mention field accepts @everyone, @here, any server role, or nothing at all. Swap broad pings for self-assigned roles so members choose their own volume',
          steps: [
            { title: 'Create notification roles', body: 'Add lightweight roles like @Live Alerts, @Videos and @Releases with zero extra permissions' },
            { title: 'Post a role button panel', body: 'Use Kotbo’s Reaction roles module to place clickable toggle buttons in #roles or #welcome' },
            { title: 'Assign mentions per follow', body: 'Point high-priority follows at your opt-in roles and leave high-volume feeds like Shorts or commits set to no mention' },
          ],
          links: [
            { href: '/en/blog/discord-reaction-roles', label: 'Set up button reaction roles in Kotbo' },
          ],
        },
        {
          h2: 'Cleaner previews for shared social links',
          body: 'When you or your members paste links from X, Bluesky, TikTok, Instagram, Steam or npm by hand, enable Link previews in Kotbo’s Modules page (off by default). Kotbo replies with a clean card showing the description, stats, images and an open button while suppressing Discord’s duplicate embed',
        },
      ],
      faq: [
        {
          q: 'How do I post social media updates on Discord without spamming @everyone?',
          a: 'Route frequent updates into a silent feed channel with mentions disabled, reserve pings for livestreams or major uploads, and let members opt into notification roles via buttons instead of using @everyone',
        },
        {
          q: 'Which platforms does Kotbo monitor automatically?',
          a: 'Kotbo’s Social networks page polls YouTube (Live, Video, Short), Twitch, up to 15 public GitHub repositories, and up to 25 Hugging Face targets every 5 minutes',
        },
        {
          q: 'Does Kotbo auto-post from X, TikTok or Instagram?',
          a: 'No automatic polling for those networks. Instead, Kotbo’s Link previews module formats X, Bluesky, TikTok, Instagram, Steam and other links into clean summary cards whenever someone shares a link in chat',
        },
        {
          q: 'Can each creator or repo post in a different Discord channel?',
          a: 'Yes. Every followed account or repository has its own channel picker, mention role and custom message settings',
        },
      ],
    },
  },
};
