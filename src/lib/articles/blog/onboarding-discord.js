/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'onboarding-discord', en: 'discord-onboarding' },
  date: '2027-01-27',
  author: 'Kotbo',
  modules: ['welcome_goodbye', 'reaction_roles'],
  series: 'discord',
  text: {
    fr: {
      title: 'Onboarding Discord : configurer accueil et rôles',
      h1: 'Onboarding Discord : salons par défaut, questions et accueil complet',
      description:
        'Configurer l’Onboarding natif de Discord (questions, salons par défaut et guide du serveur), puis ajouter message de bienvenue et rôles avec Kotbo.',
      lead: 'Quand un nouveau membre rejoint un serveur avec cinquante salons, il repart souvent avant d’avoir écrit une ligne. L’Onboarding natif de Discord trie les salons dès l’arrivée selon quelques questions. Il ne poste pourtant ni message d’accueil, ni fil privé, ni rôles liés au profil : un bot comme Kotbo prend le relais là où Discord s’arrête',
      tldr: 'L’Onboarding de Discord demande un serveur Communauté, au moins 7 salons par défaut (dont 5 ouverts à l’écriture) et quelques questions avant ou après l’arrivée. Kotbo complète ce tri natif avec un message et une image de bienvenue, un fil d’accueil guidé, des rôles automatiques et des panneaux de rôles à boutons',
      sections: [
        {
          h2: 'Prérequis de l’Onboarding natif',
          body: 'L’Onboarding vit dans Paramètres du serveur, rubrique Accueil (Onboarding). Discord impose deux conditions avant de pouvoir le publier auprès de tes membres',
          points: [
            'Activer le mode Communauté sur le serveur, avec un salon de règlement et un salon pour les mises à jour Discord',
            'Définir au moins 7 salons par défaut visibles par @everyone dès l’arrivée',
            'Laisser la permission d’envoyer des messages à @everyone dans au moins 5 de ces salons par défaut',
            'Donner la permission Administrateur, ou Gérer le serveur et Gérer les rôles, à la personne qui configure le parcours',
          ],
        },
        {
          h2: 'Questions et salons par défaut',
          body: 'Discord sépare ce que tout le monde voit d’office de ce que les membres débloquent en répondant. Plus tes questions restent courtes, moins les arrivants ferment l’écran en chemin',
          steps: [
            { title: 'Trie tes salons par défaut', body: 'Garde les salons centraux que tout membre doit voir, comme #annonces, #général, #médias ou un salon d’entraide, sans dépasser le strict utile' },
            { title: 'Rédige 2 ou 3 questions pré-arrivée', body: 'Active « Demander avant de rejoindre » pour les choix qui orientent aussitôt le membre : centre d’intérêt, plateforme ou langue. Garde 4 à 6 choix maximum par question' },
            { title: 'Place le reste en post-arrivée', body: 'Les notifications optionnelles ou les salons secondaires restent accessibles à tout moment dans l’onglet Salons et rôles, sans rallonger l’écran d’entrée' },
            { title: 'Remplis le Guide du serveur', body: 'Ajoute un court mot de bienvenue de l’équipe, trois à cinq tâches rapides (se présenter, lire le règlement) et les salons ressources à garder épinglés en haut' },
          ],
        },
        {
          h2: 'Ce que Discord ne fait pas tout seul',
          body: 'L’Onboarding classe les salons, mais il reste silencieux dans le chat. Dès que tu veux accueillir quelqu’un publiquement, suivre les départs ou attribuer des rôles sans action manuelle, il faut un bot à côté',
          table: {
            caption: 'Répartition entre l’Onboarding natif de Discord et Kotbo',
            headers: ['Besoin à l’arrivée', 'Onboarding Discord', 'Kotbo'],
            rows: [
              ['Trier les salons affichés au membre', 'Natif (questions et salons par défaut)', 'Non concerné (rôles possibles)'],
              ['Poster un message et une carte de bienvenue', 'Absent', 'Onglet Accueil (texte, variables, carte d’avatar)'],
              ['Annoncer les départs et les boosts', 'Absent', 'Onglets Départs et Boosts'],
              ['Accompagner un membre en privé', 'Absent', 'Fil d’accueil (séquence de messages + menu)'],
              ['Rôle donné d’office ou selon le tag serveur', 'Absent', 'Onglet Rôles automatiques'],
              ['Comparer deux accueils sur la rétention', 'Absent', 'Tests A/B à J+1, J+7 et J+30'],
            ],
          },
          links: [
            { href: '/blog/message-bienvenue-discord', label: 'Créer un message de bienvenue Discord avec variables et carte' },
            { href: '/blog/reglement-serveur-discord', label: 'Publier un règlement avec bouton J’accepte' },
          ],
        },
        {
          h2: 'Configurer l’accueil dans Kotbo',
          body: 'Sur dash.kotbo.fr, ouvre la page Bienvenue et départs. Tu peux activer uniquement ce qui manque à ton Onboarding, sans doubler les questions déjà posées par Discord',
          items: [
            { title: 'Message et carte d’accueil', body: 'Dans l’onglet Accueil, choisis le salon de diffusion, écris ton texte avec {user}, {server} ou {memberCount} et coche la bannière d’avatar si tu veux un visuel' },
            { title: 'Rôles automatiques', body: 'Dans l’onglet Rôles automatiques, attribue un rôle dès l’arrivée, un rôle à ceux qui portent le tag officiel du serveur et un rôle sur mot-clé de statut' },
            { title: 'Fil d’accueil pas à pas', body: 'L’onglet Fil d’accueil ouvre un fil public ou privé au nom du membre, envoie plusieurs messages espacés avec indicateur de saisie et termine sur un menu à boutons ou déroulant' },
            { title: 'Tests A/B sur la rétention', body: 'Teste deux variantes d’accueil auprès d’arrivants répartis au hasard et vérifie laquelle garde le plus de membres actifs à J+1, J+7 et J+30' },
          ],
        },
        {
          h2: 'Ajouter des panneaux de rôles en salon',
          body: 'Même avec l’onglet Salons et rôles de Discord, beaucoup de membres préfèrent cliquer dans un salon dédié. Dans Kotbo, la page Rôles par réaction déploie des messages à boutons (jusqu’à 25 boutons par message) avec trois modes : Plusieurs (bascule), Un seul (exclusif) ou Plusieurs, pour de bon (attribution définitive), à partir de modèles prêts (Couleurs, Pronoms, Notifications) ou d’un panneau vierge. Place toujours le rôle de Kotbo au-dessus des rôles distribués dans les paramètres Discord',
          links: [
            { href: '/blog/role-reaction-discord', label: 'Mettre en place des rôles par boutons avec Kotbo' },
          ],
        },
        {
          h2: 'Éviter un parcours trop lourd',
          body: 'Empiler un écran de règlement, cinq questions d’Onboarding, un captcha, un fil privé et trois panneaux de rôles décourage les vrais membres avant leur premier message',
          points: [
            'Ne répète jamais les mêmes choix entre les questions d’Onboarding et tes panneaux de rôles par boutons',
            'Garde un seul lieu pour valider le règlement, soit l’écran natif Discord, soit le bouton J’accepte de Kotbo relié au casier des sanctions',
            'Vérifie le rendu avec un compte test sans permission staff : tu verras tout de suite quels salons apparaissent ou restent cachés',
          ],
        },
      ],
      faq: [
        {
          q: 'Faut-il le mode Communauté pour activer l’Onboarding Discord ?',
          a: 'Oui. Discord impose le mode Communauté, puis au moins 7 salons par défaut dont 5 où @everyone peut écrire, avant de laisser publier l’Onboarding',
        },
        {
          q: 'Quelle différence entre Onboarding Discord et Welcome Screen ?',
          a: 'L’ancien Welcome Screen affichait seulement quelques salons recommandés dans une fenêtre. L’Onboarding le remplace avec des questions qui donnent des rôles, le tri des salons par défaut et le Guide du serveur',
        },
        {
          q: 'L’Onboarding Discord envoie-t-il un message de bienvenue dans un salon ?',
          a: 'Non. L’Onboarding configure les salons et les rôles visibles par le membre, sans poster dans le chat. Utilise le message système Discord ou Kotbo pour écrire un accueil dans un salon',
        },
        {
          q: 'Peut-on utiliser Kotbo en même temps que l’Onboarding Discord ?',
          a: 'Oui. Laisse l’Onboarding trier les salons par défaut et poser deux questions simples, puis confie à Kotbo le message de bienvenue, les rôles automatiques de profil et le suivi de rétention',
        },
        {
          q: 'Pourquoi les nouveaux membres ne voient-ils pas mes salons après l’Onboarding ?',
          a: 'Vérifie que ces salons figurent bien dans les salons par défaut ou sont liés aux réponses de tes questions, et que le rôle donné à l’arrivée n’a pas une permission de refus qui bloque la lecture',
        },
      ],
    },
    en: {
      title: 'Discord Onboarding Setup: Questions, Channels & Welcome',
      h1: 'Discord Onboarding: set up default channels, questions and member welcome',
      description:
        'How to set up native Discord Onboarding (default channels, questions and Server Guide), plus welcome messages, autoroles and role panels with Kotbo.',
      lead: 'When someone joins a server with fifty channels, they often leave before typing a word. Discord’s native Onboarding trims the channel list on arrival using a few quick questions. It still does not post a welcome message, open a private thread or track retention: pairing it with Kotbo fills those gaps without making arrival heavier',
      tldr: 'Discord Onboarding requires a Community server, at least 7 default channels (5 open for @everyone to send messages) and short pre-join or post-join questions. Kotbo adds welcome messages and avatar cards, a guided welcome thread, profile autoroles and A/B retention tests alongside it',
      sections: [
        {
          h2: 'What native Onboarding requires',
          body: 'You find Onboarding under Server Settings, in the Onboarding tab. Discord checks four rules before letting you turn it on for newcomers',
          points: [
            'Community mode must be turned on, with a designated rules channel and community updates channel',
            'At least 7 default channels must be visible to @everyone on arrival',
            'At least 5 of those default channels must let @everyone send messages',
            'You need Administrator, or both Manage Server and Manage Roles, to configure it',
          ],
        },
        {
          h2: 'Default channels and questions',
          body: 'Onboarding splits your server into core spaces every member sees and optional channels opened by answers. Shorter screens lead to fewer drop-offs',
          steps: [
            { title: 'Pick your default channels', body: 'Include core spaces everyone needs, such as #announcements, #general, #media or a help channel, without stuffing every niche room in' },
            { title: 'Add 2 or 3 pre-join questions', body: 'Tick “Ask before join” only for broad picks like interests, platform or language. Keep each question to around 4 to 6 choices at most' },
            { title: 'Leave extras for Channels & Roles', body: 'Ping opt-ins and side topics stay available in the Channels & Roles tab after joining, instead of cluttering the entry screen' },
            { title: 'Fill out the Server Guide', body: 'Write a short welcome note from your team, add three to five quick to-do tasks and pin key resource channels at the top' },
          ],
        },
        {
          h2: 'Where Discord Onboarding stops',
          body: 'Onboarding organizes channel visibility well, yet it never posts a greeting in chat or checks who sticks around a week later. Knowing where native ends helps you decide what to hand over to a bot',
          table: {
            caption: 'Native Discord Onboarding compared with Kotbo',
            headers: ['Arrival task', 'Discord Onboarding', 'Kotbo'],
            rows: [
              ['Filter channels shown on join', 'Native (default channels & questions)', 'Handled via roles if needed'],
              ['Post welcome text and avatar card', 'Not included', 'Welcome tab (variables + generated card)'],
              ['Announce leaves and server boosts', 'Not included', 'Goodbyes and Boosts tabs'],
              ['Walk a newcomer through steps', 'Not included', 'Welcome thread (timed sequence + menu)'],
              ['Give role on join or server tag', 'Not included', 'Auto roles tab (join, tag, status keyword)'],
              ['Measure Day 1, 7 and 30 retention', 'Not included', 'A/B tests tab on welcome flows'],
            ],
          },
          links: [
            { href: '/en/blog/discord-welcome-message', label: 'Build a Discord welcome message with variables and cards' },
            { href: '/en/blog/discord-server-rules-bot', label: 'Publish server rules with an accept button' },
          ],
        },
        {
          h2: 'Adding welcome flows with Kotbo',
          body: 'Open dash.kotbo.fr and go to Welcome & goodbye. Turn on only the pieces your Onboarding does not cover, so newcomers never answer the same thing twice',
          items: [
            { title: 'Welcome messages and cards', body: 'Pick a channel in the Welcome tab, use variables like {user}, {server} or {memberCount} and toggle the avatar banner if you want a visual greeting' },
            { title: 'Auto roles beyond questions', body: 'Assign a join role automatically, grant a role when someone wears your server tag and scan status keywords under the Auto roles tab' },
            { title: 'Guided welcome thread', body: 'Open a public or private thread named after the newcomer, send timed messages with a typing indicator and finish with a button or dropdown menu' },
            { title: 'A/B retention testing', body: 'Split newcomers randomly between two welcome setups and compare who is still active on day 1, day 7 and day 30' },
          ],
        },
        {
          h2: 'In-channel button role panels',
          body: 'Even with Channels & Roles at the top of the sidebar, many members still look for a role pickup channel. In Kotbo’s Reaction roles page, you can publish clean button panels (up to 25 buttons per message) in Several (toggle), Just one (exclusive) or Several, for good (grant-only) mode, starting from ready-made Colors, Pronouns or Notifications templates. Keep Kotbo’s role positioned above every role it assigns',
          links: [
            { href: '/en/blog/discord-reaction-roles', label: 'Set up button reaction roles in Kotbo' },
          ],
        },
        {
          h2: 'Keeping arrival lightweight',
          body: 'Stacking a rules gate, five Onboarding prompts, a captcha, a private welcome thread and three button panels makes real people leave before saying hello',
          points: [
            'Never duplicate the exact same role choices across Onboarding questions and button panels',
            'Pick one rules check: either Discord’s built-in screening or Kotbo’s I accept button linked to sanction reports',
            'Test the full join flow on an alt account with zero staff roles so you see the exact channels a newcomer gets',
          ],
        },
      ],
      faq: [
        {
          q: 'Do I need Community enabled to use Discord Onboarding?',
          a: 'Yes. Discord requires Community mode to be active, along with at least 7 default channels where 5 allow @everyone to send messages',
        },
        {
          q: 'What replaced the old Discord Welcome Screen?',
          a: 'Onboarding and the Server Guide replaced the old Welcome Screen popup, combining default channel setup, role questions and starter tasks in one place',
        },
        {
          q: 'Does Discord Onboarding post a welcome message in chat?',
          a: 'No. Onboarding configures which channels and roles a newcomer gets, without sending chat messages. Use Discord’s system channel or Kotbo for public greetings',
        },
        {
          q: 'Can I run Discord Onboarding and Kotbo together?',
          a: 'Yes. Let Onboarding handle default channels and two short questions, then use Kotbo for custom welcome messages, server-tag autoroles and retention A/B tests',
        },
        {
          q: 'Why are my channels hidden after setting up Onboarding?',
          a: 'Check that those channels are listed under Default Channels or linked to at least one Onboarding answer, and make sure your join role does not carry a channel deny override',
        },
      ],
    },
  },
};
