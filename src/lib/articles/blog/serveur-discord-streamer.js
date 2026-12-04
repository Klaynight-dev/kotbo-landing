/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'serveur-discord-streamer', en: 'discord-server-for-streamers' },
  date: '2027-03-22',
  author: 'Kotbo',
  modules: ['twitch', 'youtube'],
  series: 'community',
  text: {
    fr: {
      title: 'Serveur Discord streamer : Twitch, subs et modération',
      h1: 'Organiser un serveur Discord pour streamer Twitch ou YouTube',
      description:
        'Organiser un serveur Discord de streamer : synchroniser les rôles abonnés Twitch ou YouTube, envoyer des alertes live sans spam et tenir la modération.',
      lead: 'Un serveur de streamer vit au rythme des lives : des pics d’arrivées quand le tchat Twitch déborde, des abonnés qui veulent leur badge et des habitués qui discutent entre deux streams. Bien le structurer évite d’avoir trente salons morts dès que tu coupes la caméra',
      tldr: 'Discord gère nativement les rôles abonnés Twitch et membres YouTube dans Intégrations, mais il n’envoie aucune alerte quand un live démarre. Garde une architecture simple avec des rôles de notification à la carte, des alertes Twitch et YouTube automatiques via Kotbo et des protections AutoMod et anti-raid pour absorber les arrivées en plein stream',
      sections: [
        {
          h2: 'Synchroniser les rôles abonnés sans bot',
          body: 'Avant d’ajouter le moindre bot, Discord relie déjà ta chaîne à ton serveur pour récompenser ceux qui te soutiennent. Le réglage vit dans Paramètres du serveur, onglet Intégrations, mais il impose deux prérequis côté créateur',
          items: [
            { title: 'Twitch Partenaire ou Affilié', body: 'Une fois ta chaîne Twitch associée dans Intégrations, Discord crée automatiquement des rôles par palier (Tier 1, Tier 2, Tier 3). Tes viewers doivent aussi lier leur compte Twitch dans leurs Paramètres utilisateur sous Connexions pour recevoir le rôle' },
            { title: 'YouTube avec souscriptions actives', body: 'L’intégration YouTube synchronise un rôle pour les membres payants de ta chaîne. Comme sur Twitch, Discord propose un délai de grâce avant de retirer le rôle si l’abonnement expire, ou une expulsion si tu tiens un serveur réservé aux subs' },
            { title: 'Ce que l’intégration native ne fait pas', body: 'Elle ne poste jamais de message quand tu passes en live ou quand une vidéo sort. Pour prévenir ta communauté à l’ouverture du stream, il faut un bot qui interroge ta chaîne régulièrement' },
          ],
        },
        {
          h2: 'Une structure de salons qui reste vivante',
          body: 'L’erreur classique consiste à ouvrir un salon par jeu auquel tu joues un soir. Deux semaines plus tard, la moitié de la barre latérale est vide. Regroupe plutôt par usage, avec une petite zone réservée aux abonnés',
          table: {
            caption: 'Plan de salons minimal pour un serveur de streamer actif',
            headers: ['Catégorie', 'Salons utiles', 'Accès et rôle', 'Usage'],
            rows: [
              ['Accueil', '#reglement, #roles-notifs, #annonces-live', 'Lecture seule pour @everyone', 'Règles, choix des pings et alertes stream'],
              ['Tchat', '#general, #clips-et-memes, #hors-stream', 'Ouvert aux membres vérifiés', 'Discussions quotidiennes et rediffusions'],
              ['Zone subs', '#salon-subs, #suggestions-jeux, Vocal Sub', 'Rôle Twitch Sub / Membre YouTube', 'Avantages abonnés sans couper le reste du serveur'],
              ['Support et staff', '#ouvrir-un-ticket, #logs-mod, #staff', 'Privé ou tickets Kotbo', 'Demandes de partenariat, réclamations et modération'],
            ],
          },
        },
        {
          h2: 'Alertes live sans harceler @everyone',
          body: 'Pinger tout le serveur trois fois par semaine pousse les membres discrets à couper les notifications ou à quitter. Remplace @everyone par un rôle que chacun prend volontairement à l’arrivée',
          steps: [
            { title: 'Crée un rôle @Notifs Live et un rôle @Vidéos', body: 'Garde la possibilité de mentionner ces rôles décochée pour @everyone dans les paramètres, puis distribue-les via un panneau de boutons dans #roles-notifs avec le module Rôles par réaction de Kotbo' },
            { title: 'Active Twitch et YouTube sur Kotbo', body: 'Sur dash.kotbo.fr, ouvre Modules puis active Twitch et YouTube. Ils s’appuient sur le module Réseaux sociaux et démarrent éteints par défaut' },
            { title: 'Ajoute tes chaînes dans Réseaux sociaux', body: 'Renseigne ton pseudo Twitch et ton handle YouTube, choisis #annonces-live et sélectionne @Notifs Live dans le champ Mention plutôt que @everyone' },
            { title: 'Sépare tes messages par format', body: 'Sur YouTube, écris un message spécifique pour Live, Vidéo et Short. Sur Twitch, insère [game] et [viewers] pour afficher le jeu en cours sans dupliquer l’alerte si ta connexion saute en début de stream' },
          ],
          links: [
            { href: '/blog/notification-twitch-youtube-discord', label: 'Régler en détail les alertes Twitch et YouTube dans Kotbo' },
            { href: '/blog/role-reaction-discord', label: 'Créer un panneau de rôles à boutons sans commande' },
          ],
        },
        {
          h2: 'Tenir la modération pendant un live',
          body: 'Quand tu es en jeu devant la caméra, tu ne peux pas surveiller un tchat Discord qui s’emballe ou un raid malveillant lancé depuis un autre stream. Ton serveur doit encaisser seul les vingt premières minutes, le temps que tes modérateurs interviennent',
          items: [
            { title: 'AutoMod et liens d’arnaque', body: 'Active AutoMod dans Kotbo pour bloquer les invitations Discord sauvages, les liens de faux concours Nitro et les rafales de mentions. Garde la permission de poster des clips aux habitués ou au rôle sub' },
            { title: 'Anti-raid et bouton Shield', body: 'Règle Protection anti-raid pour verrouiller les arrivées au-delà d’un seuil (par défaut 10 comptes en 60 secondes) et publie le panneau d’urgence dans #staff avec /shield panneau pour durcir le serveur en un clic si un raid hostile débarque' },
            { title: 'Même équipe entre Twitch et Discord', body: 'Note qui modère quel canal dans l’annuaire staff Kotbo et redirige les contestations de ban Twitch ou Discord vers le module Tickets ou Appels de bannissement plutôt qu’en MP' },
          ],
          links: [
            { href: '/blog/proteger-serveur-discord-raid', label: 'Configurer la protection anti-raid et le mode verrou' },
          ],
        },
        {
          h2: 'Animer entre deux streams',
          body: 'Un serveur de créateur s’essouffle si le seul message de la semaine est la notification du live. Donne aux membres des raisons simples de passer quand tu es hors ligne : un salon où poster les meilleurs clips, une boîte à suggestions pour choisir le prochain jeu, et éventuellement des niveaux XP ou un salon de jeu comme le comptage pour occuper les plus bavards sans demander d’effort au staff',
        },
      ],
      faq: [
        {
          q: 'Comment donner automatiquement le rôle abonné Twitch sur Discord ?',
          a: 'Va dans Paramètres du serveur puis Intégrations et relie ton compte Twitch Partenaire ou Affilié. Discord crée le rôle abonné et le synchronise automatiquement pour les viewers qui ont connecté leur Twitch dans leurs paramètres Discord',
        },
        {
          q: 'Pourquoi Discord n’envoie-t-il pas d’alerte quand je lance un live ?',
          a: 'L’intégration officielle Twitch ou YouTube sur Discord ne gère que la synchronisation des rôles d’abonnés. Pour poster une annonce automatique au démarrage du stream, il faut passer par un bot comme Kotbo qui vérifie la chaîne toutes les 5 minutes',
        },
        {
          q: 'Faut-il créer un serveur Discord réservé aux abonnés ?',
          a: 'Dans la majorité des cas, non. Garder un serveur ouvert avec une catégorie réservée aux rôles subs motive les autres viewers à participer tout en évitant d’isoler ta communauté derrière un mur payant dès l’arrivée',
        },
        {
          q: 'Comment éviter de spammer tout le monde avec les annonces de live ?',
          a: 'Remplace @everyone par un rôle dédié comme @Notifs Live que les membres choisissent eux-mêmes via des boutons. Tu peux aussi séparer les alertes Live des Shorts ou rediffusions pour ne pinger que sur les vrais lives',
        },
        {
          q: 'Comment protéger un serveur Discord de streamer contre les raids ?',
          a: 'Monte le niveau de vérification Discord, retire la permission de mentionner @everyone aux membres, active AutoMod sur les liens et configure un seuil anti-raid sur Kotbo avec un salon d’alerte pour tes modérateurs',
        },
      ],
    },
    en: {
      title: 'Discord Server for Streamers: Alerts, Subs & Mod Setup',
      h1: 'How to set up a Discord server for Twitch and YouTube streamers',
      description:
        'Build a Discord server for streamers: sync Twitch and YouTube sub roles natively, send go-live alerts without @everyone spam, and prep stream moderation.',
      lead: 'A streamer server runs on bursts of traffic: dozens of viewers flood in after a raid or a shoutout, subscribers expect their perks, and regulars keep talking between broadcasts. A tight layout keeps the server readable when you are live and active when you are offline',
      tldr: 'Discord syncs Twitch subscriber and YouTube member roles natively under Integrations, though it never posts go-live alerts on its own. Keep your channel list lean, use opt-in notification roles with Kotbo’s Twitch and YouTube alerts, and pair AutoMod with anti-raid thresholds so your chat survives mid-stream spikes',
      sections: [
        {
          h2: 'Sync sub roles with native Integrations',
          body: 'Before adding any bot, check what Discord handles out of the box under Server Settings > Integrations. Connecting your streaming account automatically grants and revokes supporter roles',
          items: [
            { title: 'Twitch Partners and Affiliates', body: 'Linking a Twitch Partner or Affiliate account generates tier roles (Tier 1, Tier 2, Tier 3). Viewers need to connect their Twitch account under User Settings > Connections for Discord to recognize their subscription' },
            { title: 'YouTube Channel Memberships', body: 'Creators with Channel Memberships enabled can link YouTube in the same Integrations menu. You can set a grace period when a membership lapses or kick expired members if the server is strictly sub-only' },
            { title: 'What native sync leaves out', body: 'Discord Integrations never post a message when your stream goes live or when a video drops. A bot still has to poll your channel and announce updates' },
          ],
        },
        {
          h2: 'A clean streamer channel layout',
          body: 'Spinning up a separate text channel for every game you play once leaves half your sidebar dead a month later. Group channels by function and give subscribers a small lounge instead of hiding the whole server',
          table: {
            caption: 'Starter channel structure for a Twitch or YouTube creator server',
            headers: ['Category', 'Channels', 'Access', 'Purpose'],
            rows: [
              ['Info & Alerts', '#rules, #alert-roles, #go-live', 'Read-only for @everyone', 'Server rules, opt-in pings and automated stream alerts'],
              ['Community', '#general, #clips-and-memes, #off-stream', 'Verified members', 'Daily chat, clip sharing and topics between streams'],
              ['Supporters', '#sub-chat, #game-votes, Sub Voice', 'Synced Twitch Sub / YT Member role', 'Subscriber lounge and stream-night polls'],
              ['Moderation', '#support-tickets, #mod-logs, #staff-chat', 'Staff + Kotbo tickets', 'Ban appeals, collab requests and mod coordination'],
            ],
          },
        },
        {
          h2: 'Go-live alerts without @everyone fatigue',
          body: 'Blasting @everyone four nights a week trains regulars to mute your server. Switch to opt-in notification roles so only people who asked for a ping get woken up',
          steps: [
            { title: 'Create opt-in ping roles', body: 'Make roles such as @Live Alerts and @New Uploads, leave “Allow anyone to @mention” off, and post a button panel in #alert-roles using Kotbo’s Reaction roles module' },
            { title: 'Turn on Twitch and YouTube in Kotbo', body: 'Open dash.kotbo.fr, go to Modules, and enable Twitch and YouTube. Both rely on the Social networks module and start disabled by default' },
            { title: 'Add your channels', body: 'Under Social networks, paste your Twitch username or YouTube channel handle, target #go-live, and pick @Live Alerts in the Mention field' },
            { title: 'Tailor messages per format', body: 'On YouTube, set separate copy for Live, Video and Short uploads so Shorts stay quiet. On Twitch, use [game] and [viewers] variables; Kotbo checks every 5 minutes and avoids double-posting the same stream' },
          ],
          links: [
            { href: '/en/blog/discord-twitch-youtube-notifications', label: 'Full guide to Twitch and YouTube alerts in Kotbo' },
            { href: '/en/blog/discord-reaction-roles', label: 'Build a self-assignable role panel with buttons' },
          ],
        },
        {
          h2: 'Moderating while you are live',
          body: 'When you are mid-match or talking to stream chat, you cannot tab out to clean up scam links or a hostile raid. Set automated guardrails that hold the line until a moderator steps in',
          items: [
            { title: 'Link and mention filters', body: 'Enable Kotbo AutoMod to block invite spam, fake Nitro scams and mass mentions. Restrict media or external links in #general to regulars or sub roles while keeping #clips-and-memes controlled' },
            { title: 'Anti-raid and Shield lock', body: 'Configure Anti-raid protection (default triggers at 10 joins within 60 seconds) and post the Shield emergency panel in #staff-chat with /shield panel so mods can tighten verification or lock joins in one click during a hate raid' },
            { title: 'Keep appeals off your DMs', body: 'Route unban requests and sponsor inquiries through Kotbo Tickets or Ban appeals rather than asking viewers to DM mods directly' },
          ],
          links: [
            { href: '/en/blog/discord-anti-raid-bot', label: 'Set up anti-raid triggers and lockdown commands' },
          ],
        },
        {
          h2: 'Keeping the server active offline',
          body: 'If the only activity in your server is automated stream pings, chat goes quiet the moment you end broadcast. Pin a weekly clip thread, open a Suggestions channel for upcoming stream ideas, or turn on a low-maintenance channel game like counting so regulars have a reason to drop by between streams',
        },
      ],
      faq: [
        {
          q: 'How do I sync Twitch subscriber roles on Discord?',
          a: 'Open Server Settings > Integrations and connect your Twitch Partner or Affiliate channel. Discord automatically creates tier roles and syncs them with viewers who linked Twitch in their Discord Connections',
        },
        {
          q: 'Can Discord send Twitch go-live notifications without a bot?',
          a: 'No. Discord’s native Twitch and YouTube integrations only sync subscriber or member roles. You need a bot such as Kotbo to watch the channel and post an alert when a stream starts',
        },
        {
          q: 'Should I make my Discord server subscriber-only?',
          a: 'Usually no. Keeping the main channels open while reserving one category or voice room for subs lets new viewers hang out first and gives them a visible reason to subscribe later',
        },
        {
          q: 'How do I stop my go-live alerts from annoying members?',
          a: 'Replace @everyone with a self-assignable notification role using button roles, and split Shorts or video alerts from live pings so members only get notified for what they want',
        },
        {
          q: 'How do streamers protect their Discord from hate raids?',
          a: 'Turn up Discord’s verification level, deny @everyone pings for regular roles, filter links and invites with AutoMod, and set an automatic join-rate threshold in Kotbo’s Anti-raid module',
        },
      ],
    },
  },
};
