/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'autorole-discord', en: 'discord-autorole' },
  date: '2027-02-23',
  author: 'Kotbo',
  modules: ['welcome_goodbye'],
  series: 'discord',
  text: {
    fr: {
      title: 'Autorole Discord : rôle à l’arrivée vs après vérification',
      h1: 'Donner un rôle automatiquement sur Discord : rôle d’entrée ou après vérification',
      description:
        'Configurer un autorole Discord : limites de l’Onboarding natif, quand donner un rôle dès l’arrivée ou après vérification (règlement, captcha) avec Kotbo.',
      lead: 'Donner un rôle Membre à la main à chaque arrivant devient impossible dès dix entrées par jour. Mais poser un rôle d’accès complet dès l’arrivée contourne ta vérification. Voici comment séparer rôle d’entrée et rôle après vérification dans Kotbo',
      tldr: 'Discord n’attribue pas de rôle unique automatique à l’arrivée sans bot. Sur un serveur ouvert, un rôle d’entrée (Bienvenue et départs dans Kotbo) suffit ; sur un serveur filtré, garde un rôle minimal à l’arrivée et donne le rôle Membre après le captcha ou le bouton J’accepte du règlement, gratuitement.',
      sections: [
        {
          h2: 'Ce que Discord propose sans bot',
          body: 'Dans les paramètres d’un serveur sans bot, tu ne peux pas attribuer un rôle unique automatiquement dès qu’un compte clique sur l’invitation. Discord s’arrête à deux mécanismes',
          points: [
            'L’Onboarding (serveur Communauté requis) : les nouveaux membres choisissent des salons ou des rôles en répondant à des questions, mais ils peuvent ignorer certaines étapes ou modifier leurs choix ensuite',
            'L’écran d’acceptation du règlement natif : il demande de cocher les règles avant de parler, sans attribuer aucun rôle ni débloquer de rôle Vérifié',
            'Aucun rôle séparé pour les bots : si tu donnes un rôle à tout le monde via des outils basiques, un bot invité risque de recevoir le rôle des membres humains',
          ],
          links: [
            { href: '/blog/onboarding-discord', label: 'Configurer l’Onboarding natif de Discord étape par étape' },
          ],
        },
        {
          h2: 'Rôle d’entrée vs après vérification',
          body: 'La décision clé consiste à séparer le rôle posé à la seconde où quelqu’un rejoint de celui qui ouvre l’accès complet aux discussions',
          table: {
            caption: 'Comparaison entre rôle donné à l’arrivée et rôle donné après vérification',
            headers: ['Critère', 'Rôle à l’arrivée (entrée)', 'Rôle après vérification'],
            rows: [
              ['Quand il est posé', 'Dès l’événement d’arrivée sur le serveur', 'Après clic sur J’accepte ou résolution du captcha'],
              ['Idéal pour', 'Serveur ouvert, tag Visiteur ou accès aux salons d’accueil', 'Serveur modéré, protection anti-raid et accès complet'],
              ['Réglage dans Kotbo', 'Bienvenue et départs > Rôles automatiques', 'Règlement (bouton J’accepte) ou Anti-raid (Captcha)'],
              ['Effet si le bot est en pause', 'Le membre reste sans rôle jusqu’à attribution manuelle', 'Le membre reste bloqué dans le sas de vérification'],
              ['Offre Kotbo', 'Gratuit (module Accueil & départ)', 'Gratuit (modules Règlement et Protection anti-raid)'],
            ],
          },
          links: [
            { href: '/blog/verification-captcha-discord', label: 'Mettre en place un sas de vérification avec captcha' },
          ],
        },
        {
          h2: 'Configurer l’autorole dans Kotbo',
          body: 'Pour un rôle automatique donné immédiatement à l’arrivée, tout se règle sur dash.kotbo.fr dans la page Bienvenue et départs, onglet Rôles automatiques, même si tu laisses les messages de bienvenue éteints',
          steps: [
            { title: 'Crée le rôle cible dans Discord', body: 'Dans Paramètres du serveur > Rôles, crée un rôle simple (par exemple Membre ou Arrivant) sans aucune permission Administrateur ni modération' },
            { title: 'Vérifie la hiérarchie des rôles', body: 'Glisse le rôle de Kotbo au-dessus du rôle à distribuer dans la liste des rôles Discord, et vérifie que Kotbo possède la permission Gérer les rôles' },
            { title: 'Sélectionne le rôle d’entrée', body: 'Dans Kotbo > Bienvenue et départs > Rôles automatiques, choisis ce rôle dans le menu Auto-rôle à l’arrivée et enregistre' },
            { title: 'Sépare les bots si besoin', body: 'Dans Modération auto > Bots et admins (Rôles des bots), définis des rôles dédiés aux bots invités pour qu’ils ne reçoivent pas le rôle humain' },
          ],
          links: [
            { href: '/blog/hierarchie-roles-discord', label: 'Comprendre la hiérarchie des rôles sur Discord' },
          ],
        },
        {
          h2: 'Rôle après règlement ou captcha',
          body: 'Pour filtrer les raids ou afficher tes règles avant le tchat général, ne donne jamais le rôle d’accès complet à l’arrivée. Utilise l’un des deux parcours gratuits de Kotbo',
          items: [
            { title: 'Rôle après acceptation du règlement', body: 'Dans Règlement > Vérification, active le bouton J’accepte et choisis le rôle donné au clic (Kotbo crée un rôle Vérifié si le champ reste vide), en masquant au besoin les autres salons avant validation' },
            { title: 'Rôle après captcha anti-raid', body: 'Dans Protection anti-raid (ou Règlement > Vérification), définis un rôle Non vérifié à l’arrivée et un rôle Vérifié attribué après réussite du captcha' },
            { title: 'Rôles à la carte dans les salons', body: 'Une fois entré, laisse les membres choisir leurs rôles de notifications ou de jeux avec le module gratuit Rôles par réaction' },
          ],
        },
        {
          h2: 'Les auto-rôles de profil dans Kotbo',
          body: 'Le même onglet Rôles automatiques de Kotbo propose deux règles dynamiques qui donnent puis retirent un rôle en suivant le profil du membre',
          items: [
            { title: 'Auto-rôle tag du serveur', body: 'Donne un rôle dès qu’un membre affiche le tag officiel de ton serveur à côté de son pseudo, et le retire s’il change de tag' },
            { title: 'Auto-rôle mot-clé dans la présence', body: 'Détecte un mot-clé (ex. lien d’invitation) dans le statut personnalisé, l’activité ou les deux, sauf pour les membres retirés avec /opt-out presence. La bio À propos de moi n’est pas lisible par les bots' },
            { title: 'Bouton de rescan complet', body: 'Les deux auto-rôles de profil ne voient que les changements survenus après activation : clique sur le bouton de rescan pour mettre à jour les membres déjà présents' },
          ],
        },
        {
          h2: 'Erreurs qui bloquent un autorole',
          body: 'Quand un rôle automatique ne tombe pas, la cause vient presque toujours des droits Discord plutôt que du bot lui-même',
          points: [
            'Le rôle de Kotbo est placé sous le rôle cible dans Paramètres du serveur > Rôles : Discord refuse silencieusement toute attribution',
            'Le rôle choisi contient la permission Administrateur : Kotbo refuse par sécurité d’attribuer automatiquement un rôle administrateur',
            'Deux systèmes se contredisent : donner le rôle Membre à l’arrivée tout en essayant de cacher les salons avec un rôle Non vérifié donne deux jeux de permissions opposés',
            'Le serveur utilise le filtrage natif d’accueil et un bot retire un rôle avant la fin de l’écran Discord : teste toujours l’arrivée avec un compte secondaire sans droits',
          ],
        },
      ],
      faq: [
        {
          q: 'Comment mettre un autorole sur Discord sans bot ?',
          a: 'Discord n’attribue pas automatiquement un rôle unique à tous les arrivants sans bot. Tu peux seulement proposer des rôles via les questions d’Onboarding sur un serveur Communauté, ou passer par un bot comme Kotbo',
        },
        {
          q: 'Pourquoi mon bot ne donne pas le rôle automatique à l’arrivée ?',
          a: 'Vérifie trois points : le bot doit avoir la permission Gérer les rôles, son rôle le plus haut doit être placé au-dessus du rôle à attribuer dans la liste des rôles Discord, et le rôle cible ne doit pas avoir la permission Administrateur',
        },
        {
          q: 'Faut-il donner le rôle Membre dès l’arrivée ou après le règlement ?',
          a: 'Si ton serveur est ouvert sans filtre d’entrée, le rôle d’arrivée suffit. Si tu utilises un captcha ou un bouton J’accepte pour bloquer les spams, ne donne qu’un rôle Non vérifié (ou aucun rôle) à l’arrivée et attribue le rôle Membre uniquement après validation',
        },
        {
          q: 'L’autorole de Kotbo est-il gratuit ?',
          a: 'Oui. Le rôle automatique à l’arrivée, les auto-rôles tag et présence du module Accueil & départ, la vérification par règlement et le captcha anti-raid sont tous inclus dans l’offre gratuite de Kotbo',
        },
        {
          q: 'Peut-on donner un rôle différent aux bots qui rejoignent le serveur ?',
          a: 'Oui. Dans Modération auto > Bots et admins, Kotbo propose des rôles des bots afin qu’ils ne reçoivent pas le rôle automatique prévu pour les membres humains',
        },
      ],
    },
    en: {
      title: 'Discord Autorole: Join Role vs Verified Role Guide',
      h1: 'How to set up a Discord autorole: join role vs post-verification role',
      description:
        'Set up a Discord autorole properly: native Onboarding limits, when to assign a role on join or after rules and captcha verification, and free setup in Kotbo.',
      lead: 'Handing out a Member role manually stops working the moment your server gets more than a handful of joins a day. Yet dropping a full-access role on everyone the second they click your invite breaks any verification gate you put in front of them. Here is when to use a join autorole versus a verified role, and how to wire both cleanly in Kotbo',
      tldr: 'Discord does not assign a silent default role on join without a bot. Use a join autorole (in Kotbo’s free Welcome & goodbyes page) on open servers, or hold back full channel access until members pass your Rules acceptance button or anti-raid captcha.',
      sections: [
        {
          h2: 'What Discord offers without a bot',
          body: 'Out of the box, Discord has no simple switch to hand every newcomer a base role the instant they join. You only have two built-in tools',
          points: [
            'Community Onboarding: lets new members pick channels and self-assign roles during setup, though they can skip optional prompts or change picks later',
            'Native Membership Screening (Rules): asks newcomers to read and accept your rules before chatting, without granting any role on completion',
            'No separate bot-role handling: simple built-in prompts do not distinguish between human members and utility bots added by admins',
          ],
          links: [
            { href: '/en/blog/discord-onboarding', label: 'How to set up Discord’s native Onboarding flow' },
          ],
        },
        {
          h2: 'Join role vs post-verification role',
          body: 'The main mistake on growing servers is giving full-access permissions on join while also trying to gate channels behind verification. Separate the two steps',
          table: {
            caption: 'Choosing between a join autorole and a post-verification role',
            headers: ['Criteria', 'Join autorole', 'Post-verification role'],
            rows: [
              ['When assigned', 'Immediately on member join', 'After clicking I accept or passing captcha'],
              ['Best for', 'Open communities, Newcomer tag or lobby access', 'Moderated servers, raid protection and full access'],
              ['Where in Kotbo', 'Welcome & goodbyes > Auto roles', 'Rules (I accept button) or Anti-raid (Captcha)'],
              ['If bot is down', 'Member lands without the base role', 'Member stays inside the verification lobby'],
              ['Kotbo plan', 'Free (Welcome & goodbye module)', 'Free (Rules and Anti-raid modules)'],
            ],
          },
          links: [
            { href: '/en/blog/discord-verification-captcha-bot', label: 'Set up a Discord captcha gate for new joins' },
          ],
        },
        {
          h2: 'Setting up autorole in Kotbo',
          body: 'To assign a role automatically the moment someone joins, open dash.kotbo.fr, go to Welcome & goodbyes and open the Auto roles tab. It works even if your welcome channel message is turned off',
          steps: [
            { title: 'Create a safe base role', body: 'In Discord Server Settings > Roles, create a role such as Member or Newcomer without Administrator or moderation permissions' },
            { title: 'Check role hierarchy', body: 'Drag Kotbo’s highest role above the role you want to assign, and confirm Kotbo has the Manage Roles permission' },
            { title: 'Pick the join autorole', body: 'In Kotbo > Welcome & goodbyes > Auto roles, select your role under Join auto-role and save' },
            { title: 'Separate bots if needed', body: 'Under Auto moderation > Bots and admins (Bot roles), you can assign dedicated bot roles so invited bots receive their own role instead of the human join role' },
          ],
          links: [
            { href: '/en/blog/discord-role-hierarchy', label: 'How Discord role hierarchy controls bot permissions' },
          ],
        },
        {
          h2: 'Post-rules and post-captcha roles',
          body: 'If you want newcomers to read your rules or prove they are human before opening the rest of your channels, leave the join autorole empty or set it to a restricted Unverified role',
          items: [
            { title: 'Role after accepting rules', body: 'In Kotbo > Rules > Verification, enable the I accept button and choose the role granted on click (leave it blank and Kotbo creates a Verified role automatically). You can also hide all other channels until they accept' },
            { title: 'Role after solving captcha', body: 'In Kotbo > Anti-raid protection (also linked from Rules > Verification), set an Unverified role on join and a Verified role granted only once the captcha passes' },
            { title: 'Optional self-assign roles later', body: 'Once verified, let members pick ping, game or pronoun roles on their own with Kotbo’s free Reaction roles button panels' },
          ],
        },
        {
          h2: 'Profile-based autoroles in Kotbo',
          body: 'Inside the same Auto roles tab, Kotbo includes two dynamic rules that grant and remove a role automatically as a member’s Discord profile changes',
          items: [
            { title: 'Server tag autorole', body: 'Grants a role whenever a member displays your server’s official tag next to their name, and removes it if they take the tag off' },
            { title: 'Presence keyword autorole', body: 'Watches custom status, active game/activity text or both for a keyword such as your invite link, skipping members who opted out via /opt-out presence. Discord does not expose the About Me bio to bots' },
            { title: 'One-click member rescan', body: 'Profile autoroles react to live updates after setup: hit the rescan button in the tab to catch up on members already in the server' },
          ],
        },
        {
          h2: 'Common autorole mistakes to avoid',
          body: 'When a join role stops applying, the cause is almost always a Discord permission or role-order conflict',
          points: [
            'Kotbo’s role sits below the target role in Server Settings > Roles, causing Discord to reject the role add',
            'The target role includes Administrator permission: Kotbo refuses to auto-grant admin roles for safety',
            'Granting a full Member role on join while also gating channels with an Unverified role creates conflicting overwrites',
            'Never test your join flow with an admin account: join with a fresh non-staff alt account to see what a real newcomer sees',
          ],
        },
      ],
      faq: [
        {
          q: 'Can you set up an autorole on Discord without a bot?',
          a: 'Discord cannot silently assign a single role to every newcomer on join without a bot. Without a bot, you can only offer self-selected roles inside Community Onboarding prompts',
        },
        {
          q: 'Why isn’t my autorole bot giving roles on join?',
          a: 'Check three things: the bot must have the Manage Roles permission, the bot’s highest role must sit above the role it is trying to assign in Server Settings > Roles, and the target role cannot carry Administrator permission',
        },
        {
          q: 'Should I give the Member role on join or after verification?',
          a: 'On an open server without a gate, giving it on join is fine. If you use a rules button or captcha to stop spam and raids, keep join permissions minimal (or assign an Unverified role) and grant Member only after verification passes',
        },
        {
          q: 'Is Kotbo’s autorole feature free?',
          a: 'Yes. The join autorole, server tag and presence autoroles in Welcome & goodbyes, plus Rules acceptance and captcha verification roles are all included in Kotbo’s free tier',
        },
        {
          q: 'How do I stop bots from getting the human Member autorole?',
          a: 'In Kotbo, configure dedicated bot roles under Auto moderation > Bots and admins: when a bot joins the server, Kotbo applies those roles instead of your human join autorole',
        },
      ],
    },
  },
};
