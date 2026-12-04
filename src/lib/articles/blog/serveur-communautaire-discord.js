/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'serveur-communautaire-discord', en: 'discord-community-server' },
  date: '2027-02-12',
  author: 'Kotbo',
  modules: ['regulation'],
  series: 'discord',
  text: {
    fr: {
      title: 'Serveur communautaire Discord : prérequis et activation',
      h1: 'Serveur communautaire Discord : prérequis, salons obligatoires et bénéfices',
      description:
        'Activer le mode Communauté sur Discord : les 4 prérequis imposés par Discord, les salons obligatoires, les fonctions débloquées et le rôle de Kotbo.',
      lead: 'Par défaut, un nouveau serveur Discord est prévu pour un groupe d’amis : pas de salon forum, pas d’Onboarding, pas de statistiques d’activité ni d’écran de règlement. Passer en mode Communauté reste gratuit et ouvre ces outils à tout serveur, à condition de remplir quatre règles de sécurité fixées par Discord',
      tldr: 'Pour activer le mode Communauté sur Discord, il faut un niveau de vérification par e-mail minimum, l’analyse des médias explicites pour tous les membres, un salon de règlement et un salon privé pour les mises à jour Discord. Tu gagnes alors les salons forum, annonces, conférences, l’Onboarding et les statistiques serveur',
      sections: [
        {
          h2: 'Les 4 prérequis imposés par Discord',
          body: 'Discord refuse l’activation du mode Communauté tant que ces quatre protections de base ne sont pas en place. L’assistant d’activation te propose de les régler ou de créer les salons manquants en direct',
          points: [
            'Niveau de vérification : au moins « Faible » (compte avec e-mail vérifié avant de pouvoir écrire)',
            'Filtre de contenu explicite : réglé sur « Analyser les médias de tous les membres »',
            'Salon de règlement (#règlement) : un salon textuel visible qui présente les règles de la communauté',
            'Salon de mises à jour communautaires : un salon privé réservé aux admins et modérateurs où Discord envoie ses annonces officielles et alertes de sécurité',
          ],
        },
        {
          h2: 'Activer le mode Communauté étape par étape',
          body: 'L’opération prend deux minutes et se fait depuis Paramètres du serveur. Assure-toi d’avoir la permission Administrateur ou d’être propriétaire du serveur',
          steps: [
            { title: 'Ouvre la section Communauté', body: 'Clique sur le nom du serveur en haut à gauche, ouvre Paramètres du serveur puis descends jusqu’à Activer la communauté dans le menu de gauche' },
            { title: 'Valide les contrôles de sécurité', body: 'Coche le niveau de vérification par e-mail vérifié et le filtre média pour tous les membres si ce n’est pas déjà fait' },
            { title: 'Désigne les deux salons obligatoires', body: 'Sélectionne ton #règlement existant et ton salon privé pour les mises à jour Discord, ou laisse Discord les créer pour toi' },
            { title: 'Définis langue et description', body: 'Choisis la langue principale du serveur, accepte les règles communautaires de Discord et termine la configuration' },
          ],
          links: [
            { href: '/blog/securiser-serveur-discord-checklist', label: 'Vérifier les 10 réglages de sécurité d’un serveur' },
          ],
        },
        {
          h2: 'Ce que le mode Communauté ajoute',
          body: 'Une fois le mode activé, plusieurs fonctions réservées aux communautés apparaissent dans les paramètres et lors de la création de salons',
          items: [
            { title: 'Salons Forum et Annonces', body: 'Les forums rangent chaque sujet dans son propre fil avec étiquettes ; les salons Annonces laissent d’autres serveurs suivre tes publications' },
            { title: 'Salons Conférence (Stage)', body: 'Des salons audio avec orateurs désignés et public muet par défaut, adaptés aux Q&R, podcasts ou présentations' },
            { title: 'Écran de règles (Rules Screening)', body: 'Un formulaire natif oblige les arrivants à valider le règlement avant d’écrire ou d’envoyer des messages privés via le serveur' },
            { title: 'Onboarding et Guide du serveur', body: 'Un parcours d’accueil qui trie les salons par défaut et pose des questions pour attribuer des rôles dès l’arrivée' },
            { title: 'Statistiques serveur (Insights)', body: 'Des graphiques natifs sur la provenance des arrivées, la rétention et l’activité globale de la communauté' },
          ],
          links: [
            { href: '/blog/onboarding-discord', label: 'Configurer l’Onboarding et les salons par défaut' },
          ],
        },
        {
          h2: 'Limites natives et apport de Kotbo',
          body: 'Le mode Communauté pose le cadre Discord, mais il reste basique sur la modération quotidienne, les règles citées en sanction et le suivi individuel des membres',
          table: {
            caption: 'Fonctions natives du mode Communauté face aux modules Kotbo',
            headers: ['Besoin communautaire', 'Mode Communauté Discord', 'Complément Kotbo'],
            rows: [
              ['Règlement du serveur', 'Bloc de texte unique sans numérotation', 'Articles numérotés, bouton J’accepte, citation par /regle'],
              ['Lien règlement → sanctions', 'Absent', 'Raison de sanction liée à l’article enfreint + casier'],
              ['Contrôle des réglages sécurité', 'À vérifier à la main', 'Commande /audit (score sur 100, note et recommandations, correctifs sur le dashboard)'],
              ['Messages supprimés et modifiés', 'Absents du journal d’audit natif', 'Module Logs Discord avant/après par événement'],
              ['Statistiques détaillées', 'Courbes globales agrégées', 'Activité par salon et membre (Analytics) et Santé des salons (Plus, bêta)'],
            ],
          },
          links: [
            { href: '/blog/reglement-serveur-discord', label: 'Rédiger des articles de règlement liés aux sanctions' },
          ],
        },
        {
          h2: 'Vérifier ton serveur avec /audit et /regle',
          body: 'Une fois la communauté activée, deux commandes Kotbo aident ton équipe à vérifier les réglages et à appliquer le règlement sans coller de longs pavés dans le chat',
          commands: [
            { name: '/audit', body: 'Analyse la configuration Discord (niveau de vérification, 2FA modération, filtre média, salon de règlement, permissions à risque) et donne une note de A à F avec un score sur 100' },
            { name: '/regle article:<numéro ou titre>', body: 'Cite directement un article du règlement configuré dans le dashboard, avec lien vers le message publié' },
          ],
        },
      ],
      faq: [
        {
          q: 'Combien de membres faut-il pour activer le mode Communauté sur Discord ?',
          a: 'Aucun minimum de membres n’est exigé pour activer le mode Communauté. Tu peux l’activer dès la création du serveur, tant que les quatre prérequis de sécurité et de salons sont remplis',
        },
        {
          q: 'Est-ce que le mode Communauté rend mon serveur public dans la Découverte Discord ?',
          a: 'Non. Le mode Communauté est seulement une condition préalable. L’accès à la Découverte de serveurs reste séparé et demande d’autres critères d’ancienneté et d’activité fixés par Discord',
        },
        {
          q: 'Peut-on désactiver le mode Communauté plus tard ?',
          a: 'Oui, depuis Paramètres du serveur, Vue d’ensemble de la communauté. Les salons Forum ou Annonces déjà créés perdent alors leurs fonctions communautaires spécifiques',
        },
        {
          q: 'Qui doit voir le salon des mises à jour communautaires ?',
          a: 'Réserve ce salon uniquement aux administrateurs et modérateurs. Discord y envoie des informations destinées à l’équipe de gestion, pas aux membres',
        },
        {
          q: 'Faut-il garder un salon #règlement si l’écran de règles Discord est actif ?',
          a: 'Oui, Discord impose de toute façon un salon de règlement pour activer la communauté. Structurer ce salon avec Kotbo laisse aussi tes modérateurs citer chaque article avec /regle',
        },
      ],
    },
    en: {
      title: 'Discord Community Server: Setup, Requirements & Features',
      h1: 'Discord Community Server: requirements, mandatory channels and benefits',
      description:
        'How to turn on Discord Community mode: the 4 official requirements, required rules and updates channels, added features and Kotbo tools.',
      lead: 'A brand-new Discord server starts in friends-and-small-group mode: no Forum channels, no Onboarding, no Insights and no Rules Screening gate. Turning on Community mode is free for any server, provided you meet four baseline safety rules enforced by Discord',
      tldr: 'Enabling a Discord Community Server requires email verification for members, an explicit media filter scanning all members, a rules channel and a private community updates channel for staff. In return you gain Forum, Announcement and Stage channels, Onboarding and Server Insights',
      sections: [
        {
          h2: 'The 4 Discord Community requirements',
          body: 'Discord will not switch your server to Community until four safety and channel checks pass. The setup wizard lets you turn on missing protections or create the required channels inline',
          points: [
            'Verification level: set to at least Low, requiring members to have a verified email on their Discord account',
            'Explicit media content filter: set to scan media sent by all members',
            'Rules or guidelines channel: a visible text channel where newcomers can read server expectations',
            'Community updates channel: a staff-only channel where Discord sends official policy notices, moderation updates and safety alerts',
          ],
        },
        {
          h2: 'How to enable Community mode',
          body: 'Turning on Community takes two minutes inside Server Settings. You need to be the server owner or hold the Administrator permission',
          steps: [
            { title: 'Open Community settings', body: 'Click your server name in the top left, open Server Settings and select Enable Community in the left sidebar' },
            { title: 'Confirm safety checks', body: 'Enable verified-email member verification and the explicit media filter for all members' },
            { title: 'Assign the two channels', body: 'Pick your existing #rules channel and a private #community-updates room, or let Discord generate them during setup' },
            { title: 'Set primary language and finish', body: 'Choose your server’s main language, review Discord’s community guidelines and click Finish Setup' },
          ],
          links: [
            { href: '/en/blog/discord-server-security-checklist', label: 'Run through our 10-step Discord security checklist' },
          ],
        },
        {
          h2: 'Features you gain in Community mode',
          body: 'Once Community is active, five built-in tools appear in server settings and channel creation',
          items: [
            { title: 'Forum and Announcement channels', body: 'Forums keep every topic in its own tagged thread; Announcement channels let other servers follow and cross-post your updates' },
            { title: 'Stage channels', body: 'Moderated audio rooms with designated speakers and a muted audience, suited to town halls, Q&As and podcasts' },
            { title: 'Rules Screening', body: 'A built-in gate requiring newcomers to agree to your rules before chatting or sending server DMs' },
            { title: 'Onboarding and Server Guide', body: 'A guided arrival screen with default channels, opt-in role questions and starter tasks' },
            { title: 'Server Insights', body: 'Aggregate charts tracking joins, retention and activity across your community' },
          ],
          links: [
            { href: '/en/blog/discord-onboarding', label: 'Configure Discord Onboarding and default channels' },
          ],
        },
        {
          h2: 'Where native tools stop and Kotbo helps',
          body: 'Community mode sets up Discord’s built-in framework, yet daily moderation, numbered rules tied to sanctions and member-level records still call for a dedicated bot',
          table: {
            caption: 'Discord Community features compared with Kotbo',
            headers: ['Community need', 'Native Community mode', 'With Kotbo'],
            rows: [
              ['Server rules', 'Single unnumbered text block', 'Numbered articles, I accept role button, /rule command'],
              ['Rules linked to sanctions', 'Not available', 'Sanction reasons linked to the broken article + case file'],
              ['Security configuration check', 'Manual review in settings', '/audit command (score out of 100, grade and recommendations, fixes on the dashboard)'],
              ['Deleted and edited message logs', 'Not kept in Discord audit log', 'Per-event Discord logs with before/after content'],
              ['Channel & member analytics', 'High-level server trends only', 'Per-channel and member stats (Analytics) plus Channel health (Plus, beta)'],
            ],
          },
          links: [
            { href: '/en/blog/discord-server-rules-bot', label: 'Write numbered server rules and tie them to sanctions' },
          ],
        },
        {
          h2: 'Checking settings with /audit and /rule',
          body: 'After switching Community mode on, two Kotbo slash commands help staff verify security settings and quote exact rules in chat without screenshotting',
          commands: [
            { name: '/audit', body: 'Checks your Discord verification level, moderation 2FA, explicit media filter, rules channel and risky permissions with a 0 to 100 score and A to F grade' },
            { name: '/rule article:<number or title>', body: 'Quotes a specific article from your dashboard Rules module with a direct link to the published rules message' },
          ],
        },
      ],
      faq: [
        {
          q: 'Is there a minimum member count for a Discord Community Server?',
          a: 'No. Any server can turn on Community mode right after creation as long as the four safety and channel requirements are met',
        },
        {
          q: 'Does turning on Community put my server in Discord Discovery?',
          a: 'No. Community mode is only a prerequisite. Server Discovery has separate eligibility requirements set by Discord around server age, size and safety',
        },
        {
          q: 'Can I turn off Discord Community mode later?',
          a: 'Yes, under Server Settings in the Community Overview section. Community-only channel features such as Announcement following and Onboarding stop working if disabled',
        },
        {
          q: 'Who should be able to view the Community Updates channel?',
          a: 'Restrict it to admins and moderators only. Discord uses that channel for staff-facing updates and safety notices, not member announcements',
        },
        {
          q: 'Do I still need a #rules channel if Rules Screening is on?',
          a: 'Yes, Discord still requires a designated rules channel to keep Community mode active. Publishing numbered articles there with Kotbo also lets staff quote any rule via /rule',
        },
      ],
    },
  },
};
