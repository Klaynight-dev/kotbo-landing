/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'communaute-discord-marque', en: 'discord-community-for-brands' },
  date: '2027-04-03',
  author: 'Kotbo',
  modules: ['tickets', 'site', 'site_wiki', 'news'],
  series: 'community',
  text: {
    fr: {
      title: 'Discord de marque, SaaS ou jeu indé : support et site',
      h1: 'Gérer un Discord de marque, SaaS ou jeu indé : support, wiki, site et annonces',
      description:
        'Structurer un Discord de marque, SaaS ou studio indé : support natif et tickets web, wiki indexé sur Google, site public et annonces par rubrique.',
      lead: 'Quand une marque, un SaaS ou un studio indé ouvre son Discord, le tchat général devient vite un mélange de rapports de bugs, de questions répétées et de liens vers la doc. Séparer l’aide privée, la documentation durable et les annonces produit évite d’épuiser ton équipe',
      tldr: 'Utilise d’abord les salons forum et d’annonces natifs de Discord pour trier les bugs et les nouveautés. Kotbo ajoute gratuitement les tickets avec formulaire web et les actualités classées par rubrique en RSS, puis le site communautaire et le wiki indexé sur Google dans l’offre Plus',
      sections: [
        {
          h2: 'Ce qu’un Discord produit attend',
          body: 'Un serveur autour d’un logiciel ou d’un jeu remplit quatre tâches précises. Les laisser dans le même salon noie les réponses utiles',
          points: [
            'Un canal privé pour les comptes clients, factures et captures d’erreur',
            'Une documentation trouvable depuis Google sans fouiller l’historique Discord',
            'Des notes de version séparées des discussions libres',
            'Un espace public d’entraide sur la configuration ou le jeu',
          ],
        },
        {
          h2: 'Ce que Discord gère en natif',
          body: 'En mode Communauté, Discord fournit déjà trois briques gratuites avant même d’installer un bot',
          items: [
            {
              title: 'Salons forum pour bugs et entraide',
              body: 'Chaque question ouvre son propre fil avec des tags (Bug, Question, Résolu). Les tags modérés réservent le statut Résolu à ton équipe',
            },
            {
              title: 'Salons d’annonces suivables',
              body: 'D’autres serveurs suivent tes mises à jour via le bouton Suivre, avec une limite Discord de 10 publications par heure, modifications comprises',
            },
            {
              title: 'Onboarding d’arrivée',
              body: 'L’accueil natif oriente les nouveaux membres vers leurs rôles (plateforme, langue, alertes de patch) dès l’entrée',
            },
          ],
        },
        {
          h2: 'Support privé sur Discord et web',
          body: 'Dès qu’un client partage un reçu ou des journaux système, un forum public ne suffit plus. Dans Kotbo, le module Tickets support est gratuit et centralise Discord, formulaire web public et e-mails entrants dans le même tableau de bord',
          steps: [
            {
              title: 'Sépare les files par type',
              body: 'Crée Support technique, Facturation ou Partenariat avec catégorie, rôle dédié et jusqu’à cinq questions à l’ouverture',
            },
            {
              title: 'Active le formulaire web',
              body: 'Un client hors Discord suit son ticket via un lien web privé sans passer par tes messages privés',
            },
            {
              title: 'Prépare des macros',
              body: 'Ton équipe insère en un clic les procédures de réinitialisation, d’export de logs ou de remboursement',
            },
            {
              title: 'Archive et verrouille',
              body: 'Chaque ticket fermé garde sa transcription, et les dossiers sensibles se verrouillent contre toute suppression',
            },
          ],
          commands: [
            {
              name: '/ticket claim',
              body: 'Attribue le ticket en cours à un membre de l’équipe pour éviter les doublons de réponse',
            },
            {
              name: '/ticket archive',
              body: 'Passe le salon en lecture seule en gardant la transcription et l’historique',
            },
            {
              name: '/ticket lock duree:<durée>',
              body: 'Protège un dossier contre la suppression pour 7, 30, 90 jours ou en permanence, avec une option raison facultative',
            },
          ],
          figure: {
            screen: 'tickets',
            caption: 'L’écran Tickets du dashboard Kotbo : suivi des demandes clients et réponse sans ouvrir Discord. Démo sur des comptes fictifs',
          },
          links: [
            { href: '/blog/bot-ticket-discord', label: 'Guide complet du système de tickets Discord' },
            { href: '/fonctionnalites/tickets-discord', label: 'Découvrir le module Tickets support de Kotbo' },
          ],
        },
        {
          h2: 'Un site public et un wiki indexés',
          body: 'Tout ce qui vit dans Discord reste invisible sur Google et inaccessible sans compte. Dans Kotbo Plus (5 € HT/mois ou 30 € HT/an, quelle que soit la taille du serveur), les modules Site communautaire et Wiki du site publient une vitrine à l’adresse dash.kotbo.fr/s/ton-serveur, prête dès l’installation',
          items: [
            {
              title: 'Wiki structuré avec historique',
              body: 'Range ta documentation par arborescence et étiquettes, avec recherche plein texte et suivi des versions',
            },
            {
              title: 'Rappel instantané dans le tchat',
              body: 'Ton équipe ou tes membres partagent directement une fiche de documentation publique dans Discord sans quitter la conversation',
            },
            {
              title: 'Visibilité réglée par page',
              body: 'Garde la documentation produit publique pour Google, et réserve les guides bêta ou testeurs à certains rôles Discord connectés',
            },
            {
              title: 'Synchronisation des salons forum',
              body: 'Un salon forum Discord public peut être reflété sur le site pour rendre les solutions publiques trouvables depuis une recherche web',
            },
          ],
          commands: [
            {
              name: '/wiki page:<page>',
              body: 'Cherche une page publique du wiki avec autocomplétion et poste son lien avec un aperçu dans le salon',
            },
          ],
          links: [
            { href: '/blog/creer-site-serveur-discord', label: 'Créer un site et un wiki reliés à ton serveur Discord' },
          ],
        },
        {
          h2: 'Annonces, patch notes et suivi',
          body: 'Un serveur SaaS ou jeu indé gagne à séparer ses canaux de diffusion selon l’urgence. Dans Kotbo, le module Actualités & RSS est gratuit et relie la rédaction web aux salons Discord',
          points: [
            'Rédige tes patch notes et annonces en Markdown en brouillon dans le dashboard avant de les publier',
            'Associe chaque catégorie ou sous-catégorie (Patch note, Mise à jour, Staff, API) à un salon Discord distinct',
            'Choisis entre l’envoi complet en embed ou un résumé avec lien vers l’article complet et son flux RSS public',
            'Pour les projets open source ou SDK, active les notifications de releases GitHub dans /config en indiquant tes dépôts',
          ],
        },
        {
          h2: 'Architecture de salons prête à copier',
          body: 'Ce plan en sept salons couvre un serveur de produit ou de jeu sans disperser tes utilisateurs entre vingt canaux vides',
          table: {
            caption: 'Répartition recommandée entre outils natifs Discord et modules Kotbo',
            headers: ['Salon ou espace', 'Rôle exact', 'Outil utilisé'],
            rows: [
              ['#annonces', 'Mises à jour majeures et maintenances', 'Salon d’annonces Discord + module Actualités Kotbo'],
              ['#patch-notes', 'Notes de version et releases GitHub', 'Actualités par catégorie + suivi releases dans /config'],
              ['#reglement-et-liens', 'Règles et accès rapides vers doc et site', 'Embed Kotbo + lien vers Site communautaire'],
              ['#entraide-forum', 'Questions publiques et tutoriels entre pairs', 'Salon Forum Discord (tags Question, Bug, Résolu)'],
              ['#ouvrir-un-ticket', 'Demandes privées (compte, facture, bug sensible)', 'Panneau Tickets Kotbo + formulaire web public'],
              ['#suggestions', 'Idées de fonctionnalités votées par les membres', 'Module Suggestions Kotbo'],
              ['#general-et-vitrine', 'Discussions libres, retours et captures d’écran', 'Salon texte Discord classique'],
            ],
          },
        },
      ],
      faq: [
        {
          q: 'Un serveur Discord de marque apparaît-il dans Google ?',
          a: 'Non, les messages internes à Discord ne sont pas indexés par les moteurs de recherche. Pour rendre ta documentation, tes patch notes et tes discussions d’entraide trouvables sur Google, il faut un site public ou un wiki web relié au serveur',
        },
        {
          q: 'Comment gérer le support client Discord sans que tout le monde voie les tickets ?',
          a: 'Utilise un module de tickets qui ouvre un salon privé ou un fil réservé au demandeur et à ton équipe. Avec Kotbo, les tickets sont gratuits et fonctionnent aussi via un formulaire web public pour les personnes qui ne sont pas encore sur Discord',
        },
        {
          q: 'Faut-il un abonnement pour les tickets et les annonces sur Kotbo ?',
          a: 'Non. Les modules Tickets support et Actualités & RSS font partie de l’offre gratuite de Kotbo, sans limite de durée. Le Site communautaire et le Wiki du site font partie de Kotbo Plus à 5 € HT par mois ou 30 € HT par an',
        },
        {
          q: 'Comment éviter les réponses contradictoires de l’équipe dans un ticket ?',
          a: 'Demande à la personne qui traite la demande de lancer /ticket claim ou de cliquer sur le bouton de prise en charge avant de répondre, et prépare des macros partagées dans le dashboard pour les cas fréquents',
        },
        {
          q: 'Combien de questions peut-on poser avant l’ouverture d’un ticket ?',
          a: 'Chaque type de ticket dans Kotbo accepte jusqu’à cinq champs de formulaire à remplir par l’utilisateur avant la création du salon, par exemple numéro de commande, plateforme et version du jeu ou de l’application',
        },
      ],
    },
    en: {
      title: 'Brand, SaaS & Indie Game Discord: Support, Wiki & Site',
      h1: 'Running a Discord community for a brand, SaaS or indie game',
      description:
        'Organize a brand, SaaS or indie game Discord server: native forums, web and Discord support tickets, searchable wiki, public website and release news.',
      lead: 'When a software brand, SaaS product or indie studio launches a Discord server, general chat quickly fills up with billing questions, bug reports and links people already shared yesterday. Splitting private support, durable documentation and release announcements keeps your community readable without burning out your team',
      tldr: 'Start with Discord’s native Forum and Announcement channels to separate public troubleshooting from updates. With Kotbo, you get free Discord, web and email support tickets plus categorized news with RSS feeds, and Kotbo Plus adds a public community website and Google-indexed wiki linked right into chat',
      sections: [
        {
          h2: 'What product servers actually need',
          body: 'A product or game server handles four distinct jobs. Mixing them inside one text channel buries solutions and forces your team to answer the same question every morning',
          points: [
            'Private help for account lookups, invoices, license keys and crash logs',
            'Durable documentation people can browse and find from Google without scrolling chat history',
            'Clean patch notes and incident notices separated from casual chatter',
            'Public peer-to-peer spaces where players or developers troubleshoot setups together',
          ],
        },
        {
          h2: 'What Discord handles out of the box',
          body: 'Turn on Community mode in Server Settings and Discord gives you three solid native building blocks before you add any bot',
          items: [
            {
              title: 'Forum channels for bugs and Q&A',
              body: 'Every bug report or question gets its own titled thread with tags such as Bug, Question and Solved. Moderated tags restrict the Solved label to your team',
            },
            {
              title: 'Followable announcement channels',
              body: 'Other servers can subscribe to your announcement channel through the Follow button. Keep in mind Discord enforces a cap of 10 publishes per hour, including edits to published posts',
            },
            {
              title: 'Onboarding prompts',
              body: 'Discord Onboarding lets newcomers pick platform, language and release-ping roles the moment they join',
            },
          ],
        },
        {
          h2: 'Private support on Discord and web',
          body: 'Once a user needs to share an order receipt, API key context or private logs, a public forum is the wrong place. Kotbo’s Support tickets module is free and brings Discord tickets, a public web form and inbound email requests into one inbox',
          steps: [
            {
              title: 'Split queues by ticket type',
              body: 'Set up separate types such as Technical Support, Billing or Press with dedicated categories, staff ping roles and up to five pre-open form fields',
            },
            {
              title: 'Enable the public web ticket form',
              body: 'Customers who are not on Discord yet, or locked-out users, can open and track a ticket from a private web link without flooding staff DMs',
            },
            {
              title: 'Save macros for repeat answers',
              body: 'Staff insert step-by-step log export, cache reset or refund instructions in one click',
            },
            {
              title: 'Archive and lock sensitive cases',
              body: 'Closed tickets keep readable transcripts, and key compliance or billing threads can be locked against accidental deletion',
            },
          ],
          commands: [
            {
              name: '/ticket claim',
              body: 'Assigns the ticket to one staff member so two agents do not reply at cross purposes',
            },
            {
              name: '/ticket archive',
              body: 'Switches the ticket channel to read-only while preserving the transcript and message history',
            },
            {
              name: '/ticket lock duree:<duration>',
              body: 'Protects a ticket from deletion for 7 days, 30 days, 90 days or permanently, with an optional logged reason',
            },
          ],
          figure: {
            screen: 'tickets',
            caption: 'Kotbo’s Tickets dashboard view: manage incoming requests and reply without switching back to Discord. Demo with fictional accounts',
          },
          links: [
            { href: '/en/blog/discord-ticket-bot', label: 'Complete Discord support ticket setup guide' },
            { href: '/en/features/discord-tickets', label: 'Explore Kotbo’s Support tickets module' },
          ],
        },
        {
          h2: 'A public site and wiki on Google',
          body: 'Messages inside Discord cannot be indexed by search engines and require an account to read. With Kotbo Plus (€5/month or €30/year excl. VAT, regardless of server size), Community website and Website wiki generate a public site at dash.kotbo.fr/s/your-server ready to review and publish',
          items: [
            {
              title: 'Structured wiki with version history',
              body: 'Organize guides in a page tree with tags, full-text search and revision tracking',
            },
            {
              title: 'Pull docs straight into Discord chat',
              body: 'Helpers and users share verified documentation links inside a thread without leaving Discord',
            },
            {
              title: 'Per-page access control',
              body: 'Keep product documentation public for search engines while gating beta notes or tester guides behind specific Discord roles',
            },
            {
              title: 'Two-way forum mirroring',
              body: 'Mirror a public Discord forum channel onto your site so solved answers show up in web search',
            },
          ],
          commands: [
            {
              name: '/wiki page:<page>',
              body: 'Searches your public wiki with autocomplete and posts the page summary and direct button in Discord',
            },
          ],
          links: [
            { href: '/en/blog/website-for-discord-server', label: 'How to launch a website and wiki for your Discord server' },
          ],
        },
        {
          h2: 'Changelogs, news feeds and releases',
          body: 'Brand and indie game servers stay cleaner when release notes do not collide with minor announcements. Kotbo’s free News & RSS module connects a web draft editor directly to Discord channels',
          points: [
            'Draft patch notes and announcements in Markdown on the dashboard before publishing live',
            'Route each category or subcategory (Patch note, Update, Staff, API) to its own Discord channel',
            'Post either a full embed or a short summary card linking to the public article and its RSS feed',
            'For SDKs or open-source tools, turn on GitHub release notifications inside /config and list your repositories',
          ],
        },
        {
          h2: 'Channel blueprint for a product team',
          body: 'This seven-channel layout covers support, docs, feedback and updates without scattering users across twenty quiet rooms',
          table: {
            caption: 'Recommended split between native Discord channels and Kotbo modules',
            headers: ['Channel or space', 'Purpose', 'Tool used'],
            rows: [
              ['#announcements', 'Major launches and downtime notices', 'Discord Announcement channel + Kotbo News'],
              ['#patch-notes', 'Changelogs and GitHub release alerts', 'Categorized News routing + /config GitHub releases'],
              ['#start-here', 'Rules and links to docs and status pages', 'Kotbo Embed builder + Community website links'],
              ['#community-help', 'Public troubleshooting and user tips', 'Discord Forum channel (Question, Bug, Solved tags)'],
              ['#support-tickets', 'Private account, billing or crash reports', 'Kotbo Tickets panel + public web ticket form'],
              ['#feature-requests', 'Voted roadmap ideas from players or users', 'Kotbo Suggestions module'],
              ['#general-chat', 'Casual discussion, showcases and feedback', 'Standard Discord text channel'],
            ],
          },
        },
      ],
      faq: [
        {
          q: 'Do Discord brand servers show up on Google?',
          a: 'No, messages inside a Discord server are not indexed by search engines. To make your guides, changelogs and solved troubleshooting threads searchable on Google, pair your server with a public wiki or community site',
        },
        {
          q: 'How do I handle private customer support on Discord?',
          a: 'Use a ticket bot that creates a private channel or thread visible only to the user and your support team. Kotbo includes support tickets for free and adds a public web form for users who do not have Discord open',
        },
        {
          q: 'Are support tickets and news feeds free on Kotbo?',
          a: 'Yes. Both Support tickets and News & RSS are part of Kotbo’s free plan with no time limit. The Community website and Website wiki are included in Kotbo Plus (€5/mo or €30/yr excl. VAT)',
        },
        {
          q: 'How do I prevent two agents from replying to the same ticket?',
          a: 'Have the agent run /ticket claim or click the claim button before writing a reply, and set up shared macros in the dashboard for routine troubleshooting steps',
        },
        {
          q: 'How many questions can a Kotbo ticket form ask before opening?',
          a: 'Each ticket type supports up to five custom form fields, such as order number, app version or operating system, collected right before the ticket channel opens',
        },
      ],
    },
  },
};
