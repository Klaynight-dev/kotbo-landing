/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'ajouter-bot-discord-serveur', en: 'how-to-add-a-bot-to-discord-server' },
  date: '2027-01-19',
  author: 'Kotbo',
  modules: ['settings'],
  series: 'discord',
  text: {
    fr: {
      title: 'Ajouter un bot Discord : étapes et permissions à vérifier',
      h1: 'Comment ajouter un bot sur un serveur Discord sans lui donner trop de droits',
      description:
        'Ajouter un bot sur un serveur Discord étape par étape : droit requis, cases à vérifier sur l’écran OAuth2, pourquoi éviter Administrateur et réglages.',
      lead: 'Inviter un bot Discord prend trente secondes, mais valider l’écran d’autorisation sans lire expose tout ton serveur si le bot ou le compte de son créateur est compromis. Voici la méthode complète pour ajouter un bot depuis un lien fiable, trier les permissions cochées et vérifier ses accès juste après son arrivée',
      tldr: 'Pour ajouter un bot sur un serveur Discord, tu dois en être propriétaire ou avoir la permission Gérer le serveur (ou Administrateur). Passe toujours par le site officiel du bot ou l’App Directory de Discord, décoche Administrateur si aucune fonction ne l’exige, puis vérifie ses salons et la hauteur de son rôle après l’invitation',
      sections: [
        {
          h2: 'Ce qu’il faut avant d’inviter un bot',
          body: 'Quand tu cliques sur un lien d’invitation OAuth2, Discord ouvre un menu déroulant avec tes serveurs. Si ton serveur n’y apparaît pas, il te manque l’autorisation nécessaire ou tu es connecté sur le mauvais compte dans le navigateur',
          points: [
            'Avoir le rôle de propriétaire, ou un rôle qui porte la permission Gérer le serveur ou Administrateur',
            'Vérifier que le lien vient du site officiel du bot, de son serveur support ou de l’App Directory intégré à Discord (jamais d’un lien reçu en message privé)',
            'Contrôler l’URL d’autorisation : elle doit commencer par https://discord.com/oauth2/authorize avec les portées bot et applications.commands',
          ],
        },
        {
          h2: 'Ajouter un bot étape par étape',
          body: 'La procédure est identique sur ordinateur et sur mobile dès que le navigateur ouvre l’écran d’autorisation officiel de Discord',
          steps: [
            {
              title: 'Ouvre le lien officiel du bot',
              body: 'Clique sur le bouton Ajouter à Discord du site officiel ou passe par Paramètres du serveur > App Directory pour éviter les clones au nom similaire',
            },
            {
              title: 'Sélectionne le bon serveur',
              body: 'Dans le menu Ajouter au serveur, choisis le serveur cible puis clique sur Continuer',
            },
            {
              title: 'Relis la liste des permissions',
              body: 'Décoche les cases inutiles pour ton usage. Si un simple bot de bienvenue ou de musique demande Gérer les webhooks, Gérer le serveur ou Administrateur, décoche-les avant de valider',
            },
            {
              title: 'Valide le captcha et ferme l’onglet',
              body: 'Clique sur Autoriser puis passe la vérification demandée par Discord. Le bot rejoint le serveur aussitôt et apparaît dans la liste des membres',
            },
            {
              title: 'Vérifie son rôle dans les paramètres',
              body: 'Discord crée un rôle d’intégration dédié au bot. Ouvre Paramètres du serveur > Rôles pour vérifier sa position et les droits accordés',
            },
          ],
        },
        {
          h2: 'Pourquoi éviter la case Administrateur',
          body: 'Beaucoup de liens d’invitation cochent Administrateur par défaut parce que ça évite au support de t’expliquer quelle permission manque. En pratique, cette seule case annule toutes tes protections internes',
          table: {
            caption: 'Comparaison entre la permission Administrateur et des droits ciblés selon le type de bot',
            headers: ['Type de bot', 'Permissions utiles', 'Risque si Administrateur est coché'],
            rows: [
              ['Bot d’annonces ou d’embeds', 'Voir les salons, Envoyer des messages, Intégrer des liens', 'Peut lire les salons staff et supprimer des salons'],
              ['Bot de modération', 'Expulser, Bannir, Modérer les membres, Gérer les messages, Voir le journal d’audit', 'Peut promouvoir un compte ou modifier les rôles admin'],
              ['Bot de rôles à boutons', 'Voir les salons, Envoyer des messages, Gérer les rôles', 'Peut contourner les salons privés et tout reconfigurer'],
            ],
          },
          links: [
            { href: '/blog/permissions-discord-expliquees', label: 'Comprendre la priorité des permissions par rôle et par salon' },
            { href: '/outils/permissions-discord', label: 'Construire un lien d’invitation OAuth2 sans Administrateur' },
          ],
        },
        {
          h2: 'Vérifier ses salons après l’arrivée',
          body: 'Une fois le bot présent, deux détails posent souvent problème : un bot muet dans un salon précis, ou un bot capable de lire des salons privés qui ne le concernent pas',
          points: [
            'Accès aux salons privés : si le bot n’a pas Administrateur, il ne voit que les salons où son rôle (ou @everyone) a la permission Voir les salons',
            'Position du rôle : un bot ne peut sanctionner ou attribuer que des rôles placés strictement en dessous du sien dans Paramètres du serveur > Rôles',
            'Protection anti-ajout de bots : si un modérateur malveillant ou piraté possède Gérer le serveur, il peut inviter son propre bot pour prendre le contrôle ou contourner l’AutoMod',
          ],
        },
        {
          h2: 'Installer et auditer les bots avec Kotbo',
          body: 'Sur le dashboard, Kotbo propose un mode restreint (« Utiliser les permissions au détail… ») en plus du mode Administrateur : dans ce mode et sur son lien d’invitation direct, chaque droit (modération, journaux, fils de discussion, vocal, webhooks) est demandé au détail sans la case Administrateur. Une fois le bot ajouté, trois commandes aident à garder un serveur propre',
          commands: [
            {
              name: '/setup',
              body: 'Ouvre l’assistant de configuration dans Discord : salon de logs, rôle modérateur, fuseau horaire, règlement, outils de sécurité, alertes de sanction, tickets et accueil',
            },
            {
              name: '/audit',
              body: 'Analyse la sécurité du serveur et liste les bots tiers qui possèdent Administrateur, Gérer le serveur, Gérer les rôles ou Gérer les webhooks',
            },
            {
              name: '/bypass bot',
              body: 'Réservé au propriétaire quand l’anti-bot AutoMod est actif : autorise un bot précis à rejoindre une seule fois dans les 10 minutes sans être expulsé',
            },
          ],
          links: [
            { href: '/blog/un-seul-bot-discord-tout-en-un', label: 'Réduire sa surface d’attaque en limitant le nombre de bots' },
          ],
        },
      ],
      faq: [
        {
          q: 'Quelle permission faut-il pour ajouter un bot sur Discord ?',
          a: 'Tu dois être propriétaire du serveur, ou posséder un rôle avec la permission Gérer le serveur ou Administrateur. Sans l’une de ces permissions, le serveur n’apparaît pas dans la liste OAuth2',
        },
        {
          q: 'Est-il dangereux de donner Administrateur à un bot Discord ?',
          a: 'Oui, si le bot n’en a pas besoin. La permission Administrateur donne accès à tous les salons privés et passe au-dessus de toutes les restrictions : si le bot ou sa clé est piraté, l’attaquant contrôle tout le serveur',
        },
        {
          q: 'Pourquoi mon serveur n’apparaît pas quand j’ajoute un bot ?',
          a: 'Soit tu n’as pas la permission Gérer le serveur sur ce serveur, soit ton navigateur est connecté à un autre compte Discord que ton application de bureau',
        },
        {
          q: 'Comment retirer les droits en trop d’un bot déjà ajouté ?',
          a: 'Ouvre Paramètres du serveur > Rôles, clique sur le rôle du bot (ou un rôle que tu lui as attribué) et décoche Administrateur ou les permissions inutiles dans l’onglet Permissions',
        },
      ],
    },
    en: {
      title: 'How to Add a Bot to a Discord Server (Safely)',
      h1: 'How to add a bot to a Discord server and check its permissions safely',
      description:
        'Step-by-step guide to adding a Discord bot: required server rights, checking the OAuth2 consent screen, why to skip Administrator and post-invite checks.',
      lead: 'Inviting a Discord bot takes thirty seconds, yet clicking Authorize without reading the permission checkboxes exposes your entire server if that bot or its developer account gets breached. Here is how to add a bot from a verified source, trim unnecessary permissions, and check its access once it joins',
      tldr: 'To add a bot to a Discord server, you need Manage Server or Administrator (or be the server owner). Always open the invite link from the bot’s official site or Discord’s App Directory, uncheck Administrator unless a feature genuinely needs it, and verify the bot’s role position and private channel access right after it joins',
      sections: [
        {
          h2: 'What you need before inviting a bot',
          body: 'When you open an OAuth2 bot invite link, Discord shows a dropdown of servers you can manage. If your target server is missing from that list, either your role lacks the required permission or your browser is logged into a different Discord account',
          points: [
            'Hold server ownership or a role with Manage Server or Administrator',
            'Verify the source: use the bot’s official website, official support server, or Discord’s built-in App Directory instead of links sent in direct messages',
            'Inspect the URL: authentic Discord invites open on https://discord.com/oauth2/authorize with bot and applications.commands scopes',
          ],
        },
        {
          h2: 'Add a bot step by step',
          body: 'The invite flow works the same way on desktop and mobile browsers once Discord’s authorization prompt opens',
          steps: [
            {
              title: 'Open the official invite link',
              body: 'Click Add to Discord on the bot’s site or browse Server Settings > App Directory to avoid lookalike clones',
            },
            {
              title: 'Pick your target server',
              body: 'Select the server in the Add to Server dropdown and click Continue',
            },
            {
              title: 'Review every checked permission',
              body: 'Uncheck flags the bot does not need. If a welcome or music bot asks for Manage Webhooks, Manage Server, or Administrator, uncheck those boxes before authorizing',
            },
            {
              title: 'Complete the prompt and authorize',
              body: 'Click Authorize and pass Discord’s human check if prompted. The bot joins your server member list immediately',
            },
            {
              title: 'Check the bot’s managed role',
              body: 'Discord creates an integration role for the bot under Server Settings > Roles. Confirm its permissions and vertical position right away',
            },
          ],
        },
        {
          h2: 'Why you should avoid Administrator',
          body: 'Many invite links tick Administrator by default so the developer does not have to list individual flags. Granting it unnecessarily removes every boundary inside your server',
          table: {
            caption: 'Least-privilege permissions vs Administrator by bot type',
            headers: ['Bot category', 'Permissions actually needed', 'Extra risk if Administrator is granted'],
            rows: [
              ['Embed or announcement bot', 'View Channels, Send Messages, Embed Links', 'Can read private staff logs and delete channels'],
              ['Moderation bot', 'Kick, Ban, Moderate Members, Manage Messages, View Audit Log', 'Can grant admin roles or bypass private channel locks'],
              ['Reaction role bot', 'View Channels, Send Messages, Manage Roles', 'Can override channel locks and change server settings'],
            ],
          },
          links: [
            { href: '/en/blog/discord-permissions-explained', label: 'How Discord role and channel permission priority works' },
            { href: '/en/tools/discord-permissions-calculator', label: 'Build a custom OAuth2 bot invite link without Administrator' },
          ],
        },
        {
          h2: 'Check channel access after invite',
          body: 'Right after adding a bot, two misconfigurations account for most support headaches: the bot cannot reply in a locked channel, or it can read private staff channels it never needed',
          points: [
            'Private channel access: without Administrator, the bot only sees channels where its role (or @everyone) is allowed to View Channel',
            'Role list placement: a bot can only moderate members or assign roles sitting strictly below its own highest role in Server Settings > Roles',
            'Unauthorized bot invites: any user with Manage Server can invite third-party bots unless you restrict that permission or enable anti-bot protection',
          ],
        },
        {
          h2: 'Installing and auditing bots with Kotbo',
          body: 'From the dashboard, Kotbo offers a detailed-permissions mode (“Use detailed permissions…”) alongside Administrator: in that mode and on its direct invite link, each permission (moderation, logs, threads, voice, webhooks) is requested individually without Administrator. Once installed, three built-in commands help keep bot permissions tight',
          commands: [
            {
              name: '/setup',
              body: 'Walks through essential server settings inside Discord: log channel, moderator role, time zone, rules, security tools, sanction alerts, tickets, and welcome messages',
            },
            {
              name: '/audit',
              body: 'Scans the server and flags any third-party bot holding Administrator, Manage Server, Manage Roles, or Manage Webhooks',
            },
            {
              name: '/bypass bot',
              body: 'Owner-only exemption when Kotbo’s AutoMod anti-bot guard is active: lets one chosen bot join once within 10 minutes without being kicked',
            },
          ],
          links: [
            { href: '/en/blog/all-in-one-discord-bot', label: 'Reduce permission risk by replacing five separate bots with one' },
          ],
        },
      ],
      faq: [
        {
          q: 'What permission do I need to add a bot to a Discord server?',
          a: 'You need to be the server owner or have a role with Manage Server or Administrator. Without one of those, the server will not show up in the invite dropdown',
        },
        {
          q: 'Is it safe to give a Discord bot the Administrator permission?',
          a: 'Only if you fully trust the bot and it genuinely requires full server access. Administrator bypasses every private channel restriction and exposes the entire server if the bot is compromised',
        },
        {
          q: 'Why does my server not show up when inviting a Discord bot?',
          a: 'Either your account lacks Manage Server on that server, or your web browser is signed into a different Discord account than your desktop app',
        },
        {
          q: 'How do I remove extra permissions from a bot already on my server?',
          a: 'Go to Server Settings > Roles, select the bot’s role, and toggle off Administrator or any unused flags under Permissions',
        },
      ],
    },
  },
};
