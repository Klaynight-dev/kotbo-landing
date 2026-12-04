/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'proteger-mineurs-serveur-discord', en: 'protect-minors-discord-server' },
  date: '2027-02-09',
  author: 'Kotbo',
  modules: ['security_verification', 'automod', 'raid_protection'],
  series: 'security',
  text: {
    fr: {
      title: 'Protéger les mineurs sur Discord : NSFW, MP et filtre IA',
      h1: 'Protéger les mineurs sur un serveur Discord : salons NSFW, MP et modération IA',
      description:
        'Safer Internet Day : protéger les mineurs sur ton serveur Discord avec les réglages natifs (salons NSFW, filtre média, MP) et la modération IA Kotbo.',
      lead: 'À l’occasion du Safer Internet Day, un serveur qui accueille des adolescents doit aller plus loin qu’un simple « interdit aux comportements toxiques » dans le règlement. Entre les salons sensibles, les messages privés non sollicités et les insultes déguisées, la protection repose sur un socle Discord natif bien réglé et des filtres adaptés',
      tldr: 'Commence par les réglages Discord natifs : filtre de contenu explicite sur tous les membres, séparation stricte des salons avec limite d’âge et niveau de vérification au moins Moyen. Ajoute ensuite une vérification d’entrée contre les bots, les signalements anonymes (/protection reports activer), le verrouillage des MP si besoin (/protection dmlock on) et les filtres AutoMod ou AegisAI de Kotbo contre le harcèlement ciblé et les signaux de détresse',
      sections: [
        {
          h2: 'Les réglages natifs Discord de base',
          body: 'Discord applique déjà des protections par défaut aux comptes déclarés ou estimés adolescents (13 à 17 ans) : floutage ou blocage des médias sensibles, filtrage des MP d’inconnus et alertes sur les demandes d’ami. Côté serveur, trois réglages natifs restent indispensables',
          items: [
            {
              title: 'Filtre de contenu explicite sur tous les membres',
              body: 'Dans Paramètres du serveur › Configuration de sécurité, règle le filtre de médias explicites pour analyser les images et vidéos de tous les membres, sans exclure les comptes anciens',
            },
            {
              title: 'Niveau de vérification au moins Moyen',
              body: 'Exige un compte vérifié par e-mail et créé depuis plus de 5 minutes (ou téléphone vérifié sur les grands serveurs ouverts) pour freiner les comptes jetables',
            },
            {
              title: 'Notifications par défaut sur Mentions uniquement',
              body: 'Évite qu’un message inapproprié envoyé dans un salon actif notifie sur téléphone tous les membres mineurs du serveur',
            },
          ],
          links: [
            { href: '/blog/verification-age-discord-admins', label: 'Vérification d’âge sur Discord : ce que les admins doivent savoir' },
          ],
        },
        {
          h2: 'Encadrer les salons NSFW et l’âge',
          body: 'Un serveur tout public ne devrait pas héberger de contenu réservé aux adultes à côté de salons ouverts aux plus jeunes. Si certains espaces abordent des thèmes matures ou sensibles, le cloisonnement doit être net',
          points: [
            'Active le commutateur Salon avec limite d’âge sur tout salon réservé aux adultes : Discord en bloque l’accès aux comptes adolescents ou d’âge non confirmé',
            'Pour les sujets sérieux qui ne relèvent pas d’un contenu sexuel ou graphique adulte (entraide, actualité), préfère des salons avec avertissement spoiler plutôt qu’un classement NSFW',
            'Ne demande jamais de pièce d’identité par bot ou en message privé : renvoie toujours vers Paramètres utilisateur › Mon compte › État du compte pour la vérification d’âge officielle de Discord',
            'Un captcha d’arrivée (comme celui de Kotbo avec /protection captcha activer) filtre les comptes automatisés, pas l’âge réel des membres',
          ],
          links: [
            { href: '/blog/verification-captcha-discord', label: 'Mettre une vérification par captcha à l’arrivée' },
          ],
        },
        {
          h2: 'Réduire les risques liés aux MP',
          body: 'La plupart des approches problématiques (manipulation, harcèlement, sollicitations) quittent vite les salons publics pour continuer en message privé. Même si le staff ne lit pas les MP, le serveur peut limiter le point de contact',
          steps: [
            {
              title: 'Affiche un guide vie privée à l’arrivée',
              body: 'Dans le salon d’accueil ou le règlement, montre en deux clics comment décocher Messages privés dans les paramètres de confidentialité du serveur et comment fonctionne le Centre familial Discord pour les parents',
            },
            {
              title: 'Active les signalements anonymes',
              body: 'Lance /protection reports activer avec l’option anonyme:True : un jeune membre hésite moins à signaler un comportement déplacé s’il sait que son pseudo reste masqué dans l’alerte staff',
            },
            {
              title: 'Verrouille les MP en cas d’incident',
              body: 'Si un compte démarche tes membres en privé, /protection dmlock on suspend les MP issus du serveur au-delà de la limite native de 24 heures de Discord jusqu’au retour au calme',
            },
          ],
        },
        {
          h2: 'Filtres AutoMod et modération IA AegisAI',
          body: 'Les filtres par mots-clés arrêtent les gros mots évidents, mais ratent les phrases agressives tournées poliment, les insultes avec fautes volontaires ou le harcèlement répété sur une cible. Kotbo réunit les deux niveaux dans Protection › Filtres et Protection › AegisAI',
          table: {
            caption: 'Couches de filtrage disponibles dans Kotbo pour protéger les membres',
            headers: ['Couche Kotbo', 'Offre', 'Ce qu’elle couvre'],
            rows: [
              ['AutoMod natif synchronisé', 'Gratuit', 'Active les listes Discord (insultes et grossièretés, contenu sexuel, propos haineux) et jusqu’à 1 000 mots bannis'],
              ['Revue IA AegisAI', 'Gratuit', 'Note la toxicité et remonte les messages suspects au staff pour vérification, sans sanction automatique'],
              ['AegisAI complet (seuils + modules)', 'Plus (5 € HT/mois)', 'Action automatique au-dessus du seuil haut, Escalade (mode lent auto), Harcèlement ciblé et alertes de Détresse'],
              ['Audit de sécurité /audit', 'Gratuit', 'Vérifie d’un coup le filtre de contenu explicite, le niveau de vérification, la 2FA modération et les règles AutoMod actives'],
            ],
          },
          points: [
            'Le module Harcèlement ciblé d’AegisAI repère plusieurs messages toxiques envoyés en réponse ou mention vers le même membre et prévient le staff (ou applique un timeout)',
            'Le module Détresse détecte une forte tristesse ou peur et envoie une alerte discrète dans un salon privé du staff pour prendre des nouvelles, sans jamais appliquer de sanction',
          ],
          links: [
            { href: '/blog/moderation-ia-discord-aegisai', label: 'Régler les seuils et alertes d’AegisAI dans Kotbo' },
          ],
        },
        {
          h2: 'Signalements anonymes et plan d’action',
          body: 'La technique ne remplace pas un protocole clair pour ton équipe de modération, surtout face à un signalement sensible impliquant un mineur',
          points: [
            'Définis à l’avance qui traite les signalements sensibles et les alertes Détresse : limite l’accès du salon d’alertes aux modérateurs formés et majeurs si possible',
            'Conserve les preuves (identifiant du compte, captures, liens de messages) avant de bannir pour pouvoir transmettre un signalement complet à Discord Trust & Safety si nécessaire',
            'En cas de danger immédiat ou d’atteinte à un mineur, oriente toujours vers les autorités compétentes et les lignes d’écoute officielles (en France, le 3018 contre le harcèlement et les violences numériques)',
          ],
        },
      ],
      faq: [
        {
          q: 'Comment bloquer les salons NSFW aux mineurs sur Discord ?',
          a: 'Active l’option Salon avec limite d’âge dans les paramètres de chaque salon adulte. Discord en bloque alors l’accès aux comptes classés adolescents (13 à 17 ans) ou dont l’âge n’est pas confirmé',
        },
        {
          q: 'Un admin Discord peut-il savoir l’âge réel d’un membre ?',
          a: 'Non. La tranche d’âge estimée ou vérifiée par Discord n’est visible ni sur le profil public ni pour les modérateurs. Ne demande jamais de carte d’identité sur un serveur',
        },
        {
          q: 'Comment empêcher les inconnus d’envoyer des MP aux mineurs sur mon serveur ?',
          a: 'Explique à tes membres comment désactiver les Messages privés dans les paramètres de confidentialité du serveur, active les signalements /report avec anonyme:True et utilise /protection dmlock on en cas de campagne suspecte',
        },
        {
          q: 'La modération IA AegisAI sanctionne-t-elle un membre en détresse ?',
          a: 'Jamais. Le module Détresse d’AegisAI envoie uniquement une alerte discrète dans un salon restreint au staff afin qu’un modérateur puisse prendre des nouvelles avec tact',
        },
      ],
    },
    en: {
      title: 'Protect minors on a Discord server: NSFW, DMs and AI',
      h1: 'How to protect minors on a Discord server: NSFW channels, DMs and AI filtering',
      description:
        'Safer Internet Day guide for Discord admins: age-restricted NSFW channels, explicit media filters, DM protection, anonymous reports and AI moderation.',
      lead: 'Marking Safer Internet Day means checking whether your server settings actually protect younger members rather than relying on a single line in #rules. Between age-restricted channels, unsolicited DMs and disguised harassment, solid minor safety pairs Discord’s native controls with targeted moderation tools',
      tldr: 'Start with Discord’s built-in protections: scan explicit media from all members, lock adult topics strictly inside Age-Restricted channels and set your verification level to at least Medium. Then add join verification against automated accounts, anonymous /report queues (/protection reports enable), /protection dmlock on during DM waves and Kotbo’s AutoMod plus AegisAI for targeted harassment and distress alerts',
      sections: [
        {
          h2: 'Core Discord native safety settings',
          body: 'Discord already enforces Teen Safety Assist defaults on accounts registered or estimated as teens (13 to 17): blurring or blocking sensitive images, routing stranger DMs to message requests and warning on unfamiliar friend requests. As an admin, lock in three server-level settings first',
          items: [
            {
              title: 'Explicit media filter for all members',
              body: 'Under Server Settings › Safety Setup, set the Explicit Media Content Filter to scan images and videos from all members, not just members without roles',
            },
            {
              title: 'Verification level at Medium or higher',
              body: 'Require a verified email and a 5-minute account age (or verified phone on large public servers) so throwaway accounts cannot post immediately',
            },
            {
              title: 'Default notifications set to Only @mentions',
              body: 'Stops spam or inappropriate posts in busy channels from pushing mobile notifications to every young member on the server',
            },
          ],
          links: [
            { href: '/en/blog/discord-age-verification-for-admins', label: 'Discord age verification: what admins need to know' },
          ],
        },
        {
          h2: 'Separate NSFW channels and age gates',
          body: 'All-ages servers should keep adult content completely off the server or strictly isolated. Never mix mature spaces with open community channels',
          points: [
            'Enable the Age-Restricted Channel toggle on every adult channel so Discord blocks access for teen and unconfirmed accounts',
            'Use spoiler warnings or topic channels for sensitive non-adult discussions (such as support or news) instead of tagging general channels as NSFW',
            'Never ask members for ID photos through a bot or DM: direct members to User Settings › My Account › Account Standing for Discord’s official age status',
            'Keep in mind that a join captcha (such as /protection captcha enable in Kotbo) stops automated bots, not underage sign-ups',
          ],
          links: [
            { href: '/en/blog/discord-verification-captcha-bot', label: 'Set up join captcha verification on Discord' },
          ],
        },
        {
          h2: 'Cut down direct message risks',
          body: 'Predatory outreach, grooming and scam scripts almost always try to move conversations out of moderated channels into private DMs. Your server can still reduce exposure and make reporting quick',
          steps: [
            {
              title: 'Post a two-step DM privacy tip in #rules',
              body: 'Show members how to toggle off Direct Messages under your server’s Privacy Settings, and mention Discord’s Family Center for parents and teens',
            },
            {
              title: 'Turn on anonymous member reports',
              body: 'Run /protection reports enable with anonymous set to true so younger members can flag uncomfortable DMs or behavior without exposing their username to every mod',
            },
            {
              title: 'Pause server DMs during active targeting',
              body: 'Run /protection dmlock on to block server-originating DMs beyond Discord’s 24-hour Incident Actions cap until your team removes the offender',
            },
          ],
        },
        {
          h2: 'AutoMod presets and AegisAI filtering',
          body: 'Static word lists catch obvious slurs, yet miss disguised spelling, polite bullying and sustained harassment aimed at one member. Kotbo covers both layers under Protection › Filters and Protection › AegisAI',
          table: {
            caption: 'Kotbo filtering layers for safer community spaces',
            headers: ['Kotbo layer', 'Plan', 'What it covers'],
            rows: [
              ['Synced native AutoMod', 'Free', 'Enables Discord’s Profanity, Sexual content and Slurs presets plus up to 1,000 custom banned words'],
              ['AegisAI review mode', 'Free', 'Scores toxicity and sends borderline or severe messages to staff for manual review with no automatic punishment'],
              ['Full AegisAI (thresholds + modules)', 'Plus (€5/mo excl. VAT)', 'Adds auto actions above your high threshold, Escalation auto-slowmode, Targeted harassment detection and Distress alerts'],
              ['Security audit (/audit)', 'Free', 'Checks your explicit media filter, verification level, 2FA moderation setting and active AutoMod rules in seconds'],
            ],
          },
          points: [
            'AegisAI’s Targeted harassment module watches for repeated toxic replies or mentions aimed at the same member and alerts staff or applies a timeout',
            'The Distress module detects high sadness or fear and posts a discreet alert in a restricted staff channel so someone can check in, without ever issuing a sanction',
          ],
          links: [
            { href: '/en/blog/ai-moderation-discord-aegisai', label: 'How to configure AegisAI thresholds and alerts' },
          ],
        },
        {
          h2: 'Anonymous reports and server checklist',
          body: 'Automated filters never replace a clear moderation protocol when a report involves a minor’s safety',
          points: [
            'Restrict the reports and Distress alert channel to vetted, trained moderators so sensitive situations stay private',
            'Save user IDs, message links and screenshots before banning so you can file a complete report with Discord Trust & Safety',
            'If a report indicates immediate danger or child exploitation, escalate promptly to Discord Trust & Safety and local authorities or dedicated helplines (such as NCMEC CyberTipline in the US or 3018 in France)',
          ],
        },
      ],
      faq: [
        {
          q: 'How do I block minors from NSFW channels on Discord?',
          a: 'Turn on the Age-Restricted Channel toggle in the channel’s settings. Discord automatically hides and blocks that channel for teen (13 to 17) and unconfirmed accounts',
        },
        {
          q: 'Can Discord server admins check a member’s real age?',
          a: 'No. Discord’s estimated or verified age group is never shown on user profiles or to server moderators, and admins should never collect ID documents on a server',
        },
        {
          q: 'How do I stop strangers from DMing minors on my Discord server?',
          a: 'Show members how to disable server DMs in Privacy Settings, enable anonymous /report queues with /protection reports enable and use /protection dmlock on if scammers or predators target members in DMs',
        },
        {
          q: 'Does Kotbo’s AegisAI punish members flagged by the Distress module?',
          a: 'Never. The Distress module only sends a discreet notification to a private staff channel so a moderator can check in empathetically',
        },
      ],
    },
  },
};
