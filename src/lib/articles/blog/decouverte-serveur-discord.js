/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'decouverte-serveur-discord', en: 'discord-server-discovery' },
  date: '2027-03-17',
  author: 'Kotbo',
  modules: ['analytics', 'site'],
  series: 'discord',
  text: {
    fr: {
      title: 'Découverte Discord : critères et page web de serveur',
      h1: 'Découverte Discord : les critères d’accès et ce que changent les pages web',
      description:
        'Critères pour entrer dans Découverte Discord (1 000 membres, 8 semaines, 2FA), gestion des pages web de serveur et alternatives sous 1 000 membres avec Kotbo.',
      lead: 'La Découverte Discord affiche ton serveur dans l’annuaire intégré de l’application et lui crée une page web publique consultable depuis Google. Pour y entrer, Discord impose des seuils précis de taille, d’ancienneté et de sécurité. Voici comment vérifier ton éligibilité, maîtriser ce qui part sur le web et garder de la visibilité si ton serveur n’atteint pas encore les 1 000 membres',
      tldr: 'Pour accéder à la Découverte Discord, ton serveur doit être en mode Communauté, compter au moins 1 000 membres, avoir au moins 8 semaines d’existence, imposer la 2FA pour la modération et maintenir une activité saine sans contenu NSFW. Les serveurs découvrables ont aussi une page web gérée dans Web Presence, tandis que Kotbo donne des statistiques gratuites dès le premier jour et un site communautaire (offre Plus, en bêta) quelle que soit la taille du serveur',
      sections: [
        {
          h2: 'Les critères de Découverte Discord',
          body: 'Tu peux suivre l’état de chaque condition dans Paramètres du serveur, section Accès, onglet Découvrable. Tous les voyants doivent être au vert avant l’activation',
          table: {
            caption: 'Conditions d’accès à la Découverte Discord et outils de contrôle',
            headers: ['Critère Discord', 'Seuil ou règle exigée', 'Comment le vérifier'],
            rows: [
              ['Mode Communauté', 'Activé (salon de règles, actus, e-mail vérifié)', 'Paramètres du serveur, Activer la communauté'],
              ['Taille du serveur', 'Au moins 1 000 membres', 'Compteur de membres du serveur'],
              ['Ancienneté du serveur', 'Au moins 8 semaines (56 jours)', 'Date de création du serveur'],
              ['Sécurité du staff', '2FA obligatoire pour la modération', 'Paramètres de sécurité ou /audit sur Kotbo'],
              ['Activité réelle', 'Discussions et rétention jugées saines par Discord', 'Server Insights quand il est débloqué'],
              ['Conformité et nommage', 'Serveur SFW, nom et description clairs', 'Règles de la Découverte et charte Discord'],
            ],
          },
          links: [
            { href: '/blog/2fa-moderation-discord', label: 'Exiger la 2FA pour l’équipe de modération' },
          ],
        },
        {
          h2: 'Vérifier et activer la Découverte',
          body: 'Quand les conditions techniques sont remplies, la mise en ligne dans l’annuaire interne prend quelques minutes depuis les paramètres',
          steps: [
            { title: 'Passe la checklist sécurité avant tout', body: 'Vérifie le niveau de vérification, le filtre de médias explicites sur tous les membres et l’activation de la 2FA pour la modération' },
            { title: 'Ouvre l’onglet Découvrable', body: 'Dans Paramètres du serveur, descends jusqu’à Accès puis Découvrable pour vérifier que chaque critère affiche une coche verte' },
            { title: 'Rédige une fiche claire', body: 'Ajoute une description précise, une bannière propre, une langue principale et des étiquettes qui reflètent vraiment tes salons' },
            { title: 'Surveille les baisses sous 1 000 membres', body: 'Si un nettoyage ou des départs font repasser le serveur sous les seuils d’éligibilité, Discord peut retirer la visibilité en Découverte' },
          ],
        },
        {
          h2: 'Les pages web de serveur sur Google',
          body: 'Depuis novembre 2026, chaque serveur présent dans la Découverte dispose aussi d’une page web publique gérée par Discord, avec des résumés de sujets et, selon tes réglages, des messages tirés des salons publics',
          points: [
            'Le menu Server Settings, Web Presence montre quels salons publics participent aux résumés ou à l’affichage sur le web',
            'Tu peux retirer les salons de discussion libre et ne laisser que les salons d’entraide ou tout couper d’un bloc',
            'Les membres peuvent aussi refuser individuellement l’affichage de leurs messages depuis User Settings, Data and Privacy',
          ],
          links: [
            { href: '/blog/messages-discord-sur-google', label: 'Régler l’indexation des messages Discord sur Google' },
          ],
        },
        {
          h2: 'Suivre ta croissance avant 1 000 membres',
          body: 'Discord garde ses critères exacts d’activité interne privés et ne montre Server Insights qu’aux serveurs éligibles. Pour savoir si ta communauté retient vraiment ses arrivants en chemin vers les 1 000 membres, il faut compter toi-même',
          items: [
            { title: 'Rétention et départs sur le dashboard', body: 'La page Statistiques de Kotbo suit les arrivées, les départs, les cohortes et les heures d’activité sans attendre le seuil de Discord (7 jours d’historique en gratuit, historique complet avec Plus)' },
            { title: 'Commandes /serverstats et /pulse', body: 'Affiche un résumé visuel sur 7, 30 ou 90 jours dans Discord ou le score de santé quotidien sur cinq axes (activité, engagement, croissance, modération, santé)' },
            { title: 'Audit des salons morts', body: 'La commande /channelhealth analyse (module Santé des salons, offre Plus en bêta) repère les salons vides qui alourdissent l’accueil d’un nouveau membre arrivé par la Découverte' },
          ],
        },
        {
          h2: 'Avoir une page publique dès le jour un',
          body: 'Attendre 1 000 membres pour exister sur Google bloque beaucoup de projets associatifs, de jeux ou d’équipes techniques. Même avec 50 membres, tu peux préparer un aperçu privé puis publier une vitrine maîtrisée avec le module Site communautaire de Kotbo (offre Plus, en bêta)',
          points: [
            'Une adresse publique dédiée sur dash.kotbo.fr/s/ton-serveur avec tes propres pages, ton règlement, un wiki (/wiki) et un blog',
            'Les salons forum publics choisis peuvent être recopiés sur le site pour répondre aux recherches Google sans exposer tes salons de chat en direct',
            'Le bouton Rejoindre passe par une invitation suivie qui compte les visiteurs, les clics, les arrivées et les membres encore présents après 7 jours',
          ],
          links: [
            { href: '/blog/creer-site-serveur-discord', label: 'Créer un site public pour son serveur Discord' },
          ],
        },
      ],
      faq: [
        {
          q: 'Combien de membres faut-il pour la Découverte Discord ?',
          a: 'Il faut au minimum 1 000 membres, un serveur en mode Communauté créé depuis au moins 8 semaines, l’exigence 2FA pour la modération et une activité jugée saine par Discord',
        },
        {
          q: 'Pourquoi mon serveur de plus de 1 000 membres n’est-il pas éligible à la Découverte ?',
          a: 'Les blocages les plus fréquents sont un serveur de moins de 8 semaines, l’oubli de la 2FA modération dans les paramètres de sécurité, des salons ou un nom classés NSFW, ou une activité jugée trop faible par les métriques internes de Discord',
        },
        {
          q: 'Comment empêcher les messages de mon serveur découvrable d’aller sur Google ?',
          a: 'Ouvre Paramètres du serveur puis Web Presence pour décocher les salons publics concernés ou désactiver complètement la présence web du serveur',
        },
        {
          q: 'Un serveur de moins de 1 000 membres peut-il apparaître dans la Découverte ?',
          a: 'Non pour l’annuaire officiel Discord, sauf exceptions rares gérées par Discord. En attendant ce seuil, tu peux créer une vitrine publique indexée sur Google avec le site communautaire de Kotbo et les annuaires de serveurs classiques',
        },
        {
          q: 'La Découverte Discord active-t-elle automatiquement le mode Communauté ?',
          a: 'C’est l’inverse : tu dois d’abord activer le mode Communauté et définir un salon de règles ainsi qu’un salon d’annonces communautaires avant de pouvoir demander la Découverte',
        },
      ],
    },
    en: {
      title: 'Discord Server Discovery: Requirements & Web Pages',
      h1: 'Discord Server Discovery: eligibility requirements and how server web pages work',
      description:
        'Discord Server Discovery requirements (1,000 members, 8 weeks, 2FA), Web Presence controls for server web pages, and how Kotbo helps before 1,000.',
      lead: 'Discord Server Discovery puts your community inside Discord’s built-in browse directory and gives it a public server web page indexed by search engines. Getting in requires meeting strict size, age, moderation, and activity rules. Here is every requirement to check, how Web Presence works for server web pages, and how to grow publicly even under 1,000 members',
      tldr: 'To qualify for Discord Server Discovery, you need a Community server with at least 1,000 members, 8 weeks of server age, 2FA required for moderation, SFW naming, and steady organic activity. Discoverable servers also get a Google-indexed server web page controlled under Web Presence, while Kotbo gives any server retention analytics from day one and a Community site (Plus plan, in beta) at any size',
      sections: [
        {
          h2: 'Discord Server Discovery requirements',
          body: 'You can inspect your live eligibility status under Server Settings, Access, Discoverable. Every row needs a green check before you can set up a public profile',
          table: {
            caption: 'Official Server Discovery prerequisites and where to verify each one',
            headers: ['Requirement', 'Discord rule', 'Where to check'],
            rows: [
              ['Community mode', 'Enabled with rules and updates channels', 'Server Settings, Enable Community'],
              ['Member count', 'At least 1,000 members', 'Server member list'],
              ['Server age', 'At least 8 weeks (56 days) old', 'Server creation date'],
              ['Moderation 2FA', '2FA required for moderator actions', 'Safety Setup or /audit in Kotbo'],
              ['Healthy activity', 'Consistent real engagement', 'Server Insights when available'],
              ['Safe content', 'SFW name, banner, tags, and channels', 'Discovery Guidelines and ToS'],
            ],
          },
          links: [
            { href: '/en/blog/discord-2fa-moderation', label: 'Require 2FA for moderation on Discord' },
          ],
        },
        {
          h2: 'How to apply in Server Settings',
          body: 'Once Discord marks every prerequisite green, publishing your Discovery listing takes a few minutes',
          steps: [
            { title: 'Pass safety settings first', body: 'Set verification to at least Low, turn on explicit media scanning for all members, and have the server owner enable 2FA for moderation' },
            { title: 'Open the Discoverable tab', body: 'Go to Server Settings, scroll to Access, click Discoverable, and confirm all status checks show green' },
            { title: 'Complete your Discovery profile', body: 'Pick accurate category tags, a clear description, primary language, and a readable banner so visitors know what your channels cover' },
            { title: 'Keep activity and member count steady', body: 'Dropping back below 1,000 members or leaving inactive channels unmoderated can drop your server from Discovery' },
          ],
        },
        {
          h2: 'Server web pages and Google search',
          body: 'Since late 2026, every Discoverable server automatically gets a public Discord server web page. It can show automated channel topic summaries and, depending on your settings, messages from public channels in search results',
          points: [
            'Open Server Settings, Web Presence to choose which public channels feed topic summaries or web message previews',
            'Keep help or showcase channels enabled if you want search traffic, and exclude casual lounge channels or disable Web Presence altogether',
            'Individual users can also opt their own messages out under User Settings, Data and Privacy',
          ],
          links: [
            { href: '/en/blog/discord-messages-on-google', label: 'How to keep Discord messages off Google' },
          ],
        },
        {
          h2: 'Tracking growth under 1,000 members',
          body: 'Discord does not publish its exact message-volume threshold for Discovery, and small servers cannot view Server Insights right away. Tracking retention yourself keeps growth from stalling around 400 or 600 members',
          items: [
            { title: 'Retention cohorts and departures', body: 'Kotbo’s Statistics page measures joins, leaves, 7-day retention cohorts, and active hours at any server size (7-day history free, full history on Plus)' },
            { title: 'Quick snapshots with /serverstats and /pulse', body: 'Pull a 7, 30, or 90-day server stats card or check your daily server health score across activity, engagement, growth, moderation, and channel health' },
            { title: 'Clean up dead channels before applying', body: 'Use /channelhealth analyse (Channel health module, Plus plan, in beta) to spot dead or overloaded channels so new Discovery visitors land in active spaces' },
          ],
        },
        {
          h2: 'A public website at any server size',
          body: 'You do not need 1,000 members to show up on Google or give newcomers a clear overview before they join. Kotbo’s Community site module (Plus plan, in beta, with free private preview) gives any server a curated web presence without exposing live chat',
          points: [
            'Get a public address at dash.kotbo.fr/s/your-server with custom pages, rules, a searchable wiki (/wiki), and a blog',
            'Mirror selected Discord forum channels to the web so helpful threads rank on search engines while casual chat stays private',
            'Track the full join funnel on the dashboard: site visitors, Join clicks, tracked invite arrivals, and members still on the server 7 days later',
          ],
          links: [
            { href: '/en/blog/website-for-discord-server', label: 'Create a website for your Discord server' },
          ],
        },
      ],
      faq: [
        {
          q: 'How many members do you need for Discord Server Discovery?',
          a: 'You need at least 1,000 members, an 8-week-old Community server, moderation 2FA enabled, SFW server details, and healthy ongoing activity',
        },
        {
          q: 'Why am I still ineligible for Server Discovery with 1,000 members?',
          a: 'The most common blockers are a server younger than 8 weeks, missing 2FA Requirement for Moderation, NSFW flags in channel names or descriptions, or activity metrics below Discord’s internal threshold',
        },
        {
          q: 'How do I turn off my Discord server web page on Google?',
          a: 'Go to Server Settings, Web Presence. From there you can exclude specific channels from summaries and web messages or turn off web presence for your server',
        },
        {
          q: 'Can I get on Discord Server Discovery under 1,000 members?',
          a: 'No, 1,000 members is a hard floor for Discord’s built-in Discovery tab. Until you cross that mark, build an indexed community website with Kotbo and use public server directories',
        },
        {
          q: 'Does Server Discovery cost money or Nitro boosts?',
          a: 'No. Server Discovery is free and does not require Server Boosts; eligibility depends on Community mode, member count, age, safety settings, and activity',
        },
      ],
    },
  },
};
