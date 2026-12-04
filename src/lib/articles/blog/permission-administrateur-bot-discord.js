/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'permission-administrateur-bot-discord', en: 'discord-bot-administrator-permission' },
  date: '2027-02-17',
  author: 'Kotbo',
  modules: ['security_verification'],
  series: 'security',
  text: {
    fr: {
      title: 'Permission Administrateur bot Discord : risques et audit',
      h1: 'Pourquoi éviter la permission Administrateur sur tes bots Discord (et comment les auditer)',
      description:
        'Pourquoi ne pas donner la permission Administrateur à chaque bot Discord : risques réels, droits minimaux par type de bot et audit complet avec Kotbo.',
      lead: 'La plupart des liens d’invitation de bots Discord cochent la case Administrateur par défaut. Cliquer sur Autoriser prend deux secondes, mais chaque bot administrateur devient capable de lire tes salons privés, de modifier tes rôles et de bannir tes membres si son compte ou son token fuite. Voici ce que cette permission ouvre vraiment, les droits à laisser selon chaque usage et comment auditer tes bots sans tout casser',
      tldr: 'Sur Discord, la permission Administrateur contourne toutes les restrictions de salon et donne tous les droits du serveur à un bot. Réserve-la uniquement quand aucune alternative ciblée ne suffit, remplace-la par les droits exacts de chaque bot, puis lance un /audit régulier pour repérer les bots et rôles trop exposés',
      sections: [
        {
          h2: 'Ce qu’ouvre la permission Administrateur',
          body: 'Donner Administrateur à un rôle de bot ne revient pas à lui accorder « un peu plus de confort ». Sur Discord, cette seule case active toutes les permissions du serveur d’un coup et annule chaque croix rouge posée sur tes salons privés',
          points: [
            'Le bot voit et lit tous les salons staff, les salons de logs, les tickets confidentiels et les archives de modération',
            'Il peut créer, modifier ou supprimer n’importe quel salon et n’importe quel rôle placé sous le sien dans la liste',
            'Si le serveur du développeur est piraté, si le token du bot fuite ou si une mise à jour dérape, l’attaquant prend le contrôle complet en quelques secondes',
            'Un bot tiers qui collecte des messages pour une fonction annexe accède techniquement à des conversations privées qu’il n’a aucune raison de voir',
          ],
        },
        {
          h2: 'Quelles permissions selon le bot',
          body: 'Avant de retirer Administrateur, regarde ce que le bot fait réellement. Presque aucun bot utilitaire ou communautaire n’a besoin d’un accès total au serveur',
          table: {
            caption: 'Droits minimaux recommandés par catégorie de bot Discord',
            headers: ['Usage du bot', 'Permissions utiles', 'Permissions à décocher'],
            rows: [
              ['Bot d’annonces ou d’embeds', 'Voir les salons, Envoyer des messages, Intégrer des liens, Joindre des fichiers', 'Administrateur, Gérer le serveur, Gérer les rôles'],
              ['Bot de rôles à boutons', 'Voir les salons, Envoyer des messages, Gérer les rôles', 'Administrateur, Gérer les salons, Bannir'],
              ['Bot de modération', 'Modérer les membres, Expulser, Bannir, Gérer les messages, Voir le journal d’audit', 'Administrateur (sauf besoin anti-nuke), Gérer les webhooks'],
              ['Bot de musique ou vocal', 'Voir les salons, Se connecter, Parler', 'Administrateur, Déplacer des membres, Gérer les salons'],
            ],
          },
          links: [
            { href: '/blog/permissions-discord-expliquees', label: 'Comprendre la priorité des permissions sur Discord' },
            { href: '/outils/permissions-discord', label: 'Calculer une invitation OAuth2 sans Administrateur' },
          ],
        },
        {
          h2: 'Auditer les bots déjà installés',
          body: 'Faire le ménage sur un serveur existant prend dix minutes si tu suis toujours le même ordre. Commence par les bots qui ont accès à tout, puis descends vers les permissions sensibles',
          steps: [
            {
              title: 'Liste les bots dans Paramètres du serveur',
              body: 'Ouvre Paramètres du serveur > Intégrations > Bots et applications pour voir tous les bots actifs, puis ouvre Paramètres du serveur > Rôles',
            },
            {
              title: 'Repère les rôles avec Administrateur',
              body: 'Inspecte le rôle d’intégration de chaque bot ainsi que tout rôle manuel que tu lui aurais ajouté. Décoche Administrateur sur ceux qui n’en ont pas besoin',
            },
            {
              title: 'Vérifie les quatre droits à risque',
              body: 'Contrôle Gérer le serveur (ajout de bots et règles AutoMod), Gérer les rôles (escalade de droits), Gérer les webhooks (contournement de l’AutoMod) et Gérer les salons',
            },
            {
              title: 'Ouvre les salons privés nécessaires',
              body: 'Une fois Administrateur retiré, ajoute le rôle du bot uniquement dans les salons précis où il doit agir, comme ton salon de logs ou ton panneau de tickets',
            },
            {
              title: 'Supprime les bots inutilisés',
              body: 'Un bot ajouté pour un test il y a six mois garde ses droits tant qu’il reste sur le serveur. Expulse tout bot dont personne ne se sert',
            },
          ],
          links: [
            { href: '/blog/ajouter-bot-discord-serveur', label: 'Vérifier les cases dès l’ajout d’un bot' },
          ],
        },
        {
          h2: 'Les autres permissions piégeuses',
          body: 'Retirer Administrateur ne suffit pas si un bot garde une permission capable de contourner tes garde-fous ou d’ouvrir la porte à un autre compte',
          items: [
            {
              title: 'Gérer les webhooks',
              body: 'Un webhook publie dans un salon sans compte utilisateur et échappe aux règles AutoMod. Si un bot compromis possède ce droit, il peut diffuser des liens de phishing en boucle',
            },
            {
              title: 'Gérer les rôles et position haute',
              body: 'Un bot doté de Gérer les rôles peut attribuer n’importe quel rôle placé strictement sous le sien, y compris un rôle de modérateur si la hiérarchie est mal rangée',
            },
            {
              title: 'Gérer le serveur',
              body: 'Ce droit autorise la lecture des invitations et la modification des règles AutoMod natives. Ne le laisse qu’aux bots qui gèrent vraiment la sécurité ou les invitations',
            },
          ],
        },
        {
          h2: 'L’audit et le mode restreint Kotbo',
          body: 'Sur le dashboard et dans son lien d’invitation direct, Kotbo propose un mode « Utiliser les permissions au détail… » sans la case Administrateur : chaque droit nécessaire aux modules (salons, rôles, modération, messages, vocal) est demandé séparément. Pour garder le contrôle sur tous tes bots, trois outils intégrés complètent le tri manuel',
          commands: [
            {
              name: '/audit',
              body: 'Analyse huit familles de sécurité, attribue une note sur 100 et liste les bots tiers qui détiennent Administrateur, Gérer le serveur, Gérer les rôles ou Gérer les webhooks',
            },
            {
              name: '/bypass bot',
              body: 'Quand la protection anti-ajout de bot est active dans Protection > Filtres, seul le propriétaire peut inviter un bot, ou accorder une exemption unique de 10 minutes avec cette commande',
            },
          ],
          points: [
            'L’audit signale aussi si un module Kotbo activé manque d’une permission précise (par exemple Gérer les messages ou Voir le journal d’audit) pour éviter les pannes silencieuses',
            'La validation des admins (verrou administrateur) annule automatiquement toute attribution non approuvée du droit Administrateur sur le serveur',
          ],
        },
      ],
      faq: [
        {
          q: 'Faut-il donner la permission Administrateur à un bot Discord ?',
          a: 'Non, sauf cas très précis comme un anti-nuke qui doit intervenir sur tous les salons privés. Dans la grande majorité des cas, accorder uniquement les permissions liées à ses fonctions protège ton serveur sans gêner le bot',
        },
        {
          q: 'Un bot sans Administrateur peut-il quand même modérer le serveur ?',
          a: 'Oui. Avec Modérer des membres, Expulser, Bannir, Gérer les messages et un rôle placé au-dessus des membres visés dans la liste des rôles, un bot applique toutes les sanctions courantes',
        },
        {
          q: 'Pourquoi certains bots demandent-ils Administrateur à l’invitation ?',
          a: 'Par simplicité pour leur support, afin d’éviter qu’un salon mal configuré bloque une commande. Tu peux toujours décocher Administrateur sur l’écran OAuth2 et cocher les droits utiles à la main',
        },
        {
          q: 'Comment savoir quels bots ont Administrateur sur mon serveur ?',
          a: 'Dans Discord, vérifie chaque rôle dans Paramètres du serveur > Rôles. Avec Kotbo, lance /audit pour obtenir la liste directe des bots tiers ayant Administrateur ou des droits étendus',
        },
        {
          q: 'Que risque un serveur si un bot administrateur est piraté ?',
          a: 'L’attaquant peut supprimer les salons, modifier les rôles placés sous le bot, bannir les membres et vider les salons publics ou privés en quelques secondes',
        },
      ],
    },
    en: {
      title: 'Discord Bot Administrator Permission: Risks and Audit',
      h1: 'Why you should not give every Discord bot Administrator (and how to audit them)',
      description:
        'Why Discord bots should rarely get Administrator permission: real security risks, least-privilege permissions by bot type, and how to audit bots with Kotbo.',
      lead: 'Most Discord bot invite links pre-check the Administrator box by default. Clicking Authorize takes two seconds, yet every bot holding Administrator can read private staff channels, edit roles, and ban members if its token or developer account is ever breached. Here is what that single flag actually opens, which permissions each bot type needs, and how to audit your server',
      tldr: 'On Discord, the Administrator permission bypasses every channel deny overwrite and grants every server flag at once. Uncheck it on bots that do not genuinely need total access, grant least-privilege flags instead, and run /audit regularly to catch over-privileged bots and roles',
      sections: [
        {
          h2: 'What Administrator grants a Discord bot',
          body: 'Ticking Administrator on a bot role does far more than prevent missing-permission errors. On Discord, that single flag enables every server permission simultaneously and overrides every red X in your private channels',
          points: [
            'The bot can read private staff chats, log channels, confidential support tickets, and moderator discussions',
            'It can create, rename, or delete channels and edit any role positioned below its own highest role',
            'If the bot developer’s account or token is compromised, an attacker can wipe channels and ban members before staff react',
            'Any third-party integration technically gains read access to private channels it has no business touching',
          ],
        },
        {
          h2: 'Least-privilege rights by bot type',
          body: 'Before stripping Administrator from an existing bot, match its role permissions to the tasks it actually runs on your server',
          table: {
            caption: 'Recommended Discord permissions by bot category',
            headers: ['Bot category', 'Permissions needed', 'Flags to uncheck'],
            rows: [
              ['Embed or announcement bot', 'View Channels, Send Messages, Embed Links, Attach Files', 'Administrator, Manage Server, Manage Roles'],
              ['Reaction or button role bot', 'View Channels, Send Messages, Manage Roles', 'Administrator, Manage Channels, Ban Members'],
              ['Moderation bot', 'Moderate Members, Kick, Ban, Manage Messages, View Audit Log', 'Administrator (unless anti-nuke), Manage Webhooks'],
              ['Voice or music bot', 'View Channels, Connect, Speak', 'Administrator, Move Members, Manage Channels'],
            ],
          },
          links: [
            { href: '/en/blog/discord-permissions-explained', label: 'How Discord role and channel permission priority works' },
            { href: '/en/tools/discord-permissions-calculator', label: 'Build an OAuth2 invite link without Administrator' },
          ],
        },
        {
          h2: 'How to audit existing bots step by step',
          body: 'Cleaning up bot permissions on a live server takes ten minutes when you inspect the highest-risk flags first and test channel access right after',
          steps: [
            {
              title: 'List every bot on the server',
              body: 'Open Server Settings > Integrations > Bots and Apps to review active bots, then move to Server Settings > Roles',
            },
            {
              title: 'Inspect Administrator flags',
              body: 'Check each bot’s managed integration role and any extra roles assigned to it. Toggle off Administrator on bots that do not require server-wide override access',
            },
            {
              title: 'Review four high-risk flags',
              body: 'Check Manage Server (can add bots or edit native AutoMod), Manage Roles (can escalate permissions below its role), Manage Webhooks (bypasses AutoMod), and Manage Channels',
            },
            {
              title: 'Grant private channel access explicitly',
              body: 'Once Administrator is off, add the bot’s role only to the specific private channels it needs, such as your mod log or ticket category',
            },
            {
              title: 'Kick abandoned bots',
              body: 'Bots invited months ago for a one-off test retain their permissions as long as they stay in the member list. Remove anything your staff no longer uses',
            },
          ],
          links: [
            { href: '/en/blog/how-to-add-a-bot-to-discord-server', label: 'How to check permissions before adding a new bot' },
          ],
        },
        {
          h2: 'Other risky bot permissions to watch',
          body: 'Removing Administrator still leaves gaps if a bot holds flags that bypass AutoMod or alter your role hierarchy',
          items: [
            {
              title: 'Manage Webhooks',
              body: 'Webhooks post without a normal user account and bypass Discord AutoMod completely. A compromised bot with Manage Webhooks can spam scam links in public channels',
            },
            {
              title: 'Manage Roles with a high role',
              body: 'Any bot with Manage Roles can assign every role sitting below its highest role, including moderator roles if the hierarchy is sloppy',
            },
            {
              title: 'Manage Server',
              body: 'Lets an integration inspect server invites and alter native AutoMod rules. Keep it limited to security or moderation bots that actively manage those rules',
            },
          ],
        },
        {
          h2: 'Auditing bot permissions with Kotbo',
          body: 'From the dashboard and its direct invite flow, Kotbo offers a “Use detailed permissions…” mode without Administrator, requesting each flag needed by its modules (channels, roles, moderation, messages, voice) individually. Three built-in safeguards help keep the rest of your bot stack tight',
          commands: [
            {
              name: '/audit',
              body: 'Scans eight security categories, produces a 0 to 100 score, and lists every third-party bot holding Administrator, Manage Server, Manage Roles, or Manage Webhooks',
            },
            {
              name: '/bypass bot',
              body: 'When anti-bot protection is enabled under Protection > Filters, only the server owner can add bots or grant a 10-minute one-time bypass with this command',
            },
          ],
          points: [
            'The audit also checks Kotbo’s own permissions against your active modules so missing flags like Manage Messages or View Audit Log are flagged right away',
            'Admin approval (Admin Lock) automatically reverts unauthorized Administrator role grants made directly inside Discord',
          ],
        },
      ],
      faq: [
        {
          q: 'Should you give a Discord bot Administrator permission?',
          a: 'No, unless a bot genuinely needs access across locked private channels, such as an anti-nuke guard. Most bots work normally when given only the specific permissions tied to their features',
        },
        {
          q: 'Can a moderation bot work without Administrator?',
          a: 'Yes. With Moderate Members, Kick Members, Ban Members, Manage Messages, and View Audit Log, plus a role placed above regular members, a bot handles normal moderation',
        },
        {
          q: 'Why do so many Discord bots ask for Administrator?',
          a: 'Developers often tick it by default to cut down on support tickets caused by missing channel permissions. You can uncheck Administrator on the OAuth2 prompt and grant exact rights instead',
        },
        {
          q: 'How can I check which bots have Administrator on my server?',
          a: 'Check each bot’s role under Server Settings > Roles. If you use Kotbo, run /audit to see every third-party bot holding Administrator or high-risk flags in one report',
        },
        {
          q: 'What happens if a bot with Administrator is hacked?',
          a: 'Anyone controlling that bot can read private channels, delete public channels, edit roles below the bot, and ban members until the server owner removes the bot',
        },
      ],
    },
  },
};
