/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'permissions-discord-expliquees', en: 'discord-permissions-explained' },
  date: '2027-01-12',
  author: 'Kotbo',
  modules: ['staff_roles'],
  series: 'discord',
  text: {
    fr: {
      title: 'Permissions Discord expliquées : rôles, salons et priorité',
      h1: 'Permissions Discord expliquées : rôles, surcharges de salon et ordre de priorité',
      description:
        'Comprendre les permissions Discord : base des rôles, surcharges par salon, ordre de priorité, piège de @everyone et calculateur de permissions.',
      lead: 'Tu retires la permission d’écrire à un rôle, pourtant le membre parle encore dans le salon général. Sur Discord, les droits ne s’additionnent pas au hasard ni selon l’ordre visuel des rôles dans la liste : ils suivent une cascade précise entre les réglages globaux du serveur et les surcharges de chaque salon',
      tldr: 'Discord calcule tes permissions dans un ordre fixe : d’abord la somme des rôles globaux du serveur, puis la surcharge de @everyone dans le salon, puis les surcharges des rôles du membre dans ce salon (où Autoriser l’emporte sur Refuser), et enfin la surcharge nominative du membre. La position verticale d’un rôle ne décide pas de l’accès aux salons, elle sert à la hiérarchie de modération',
      sections: [
        {
          h2: 'Rôles serveur vs surcharges de salon',
          body: 'Discord sépare deux étages complètement différents. Le premier se règle dans Paramètres du serveur > Rôles : chaque rôle ne peut qu’accorder des droits, jamais en retirer. Un membre cumule donc l’addition de tous ses rôles plus @everyone. Le second étage se règle dans Modifier le salon > Permissions : ici apparaissent trois états par droit, Refuser (croix rouge), Neutre (slash gris) et Autoriser (coche verte)',
          points: [
            'Au niveau serveur, laisser un interrupteur éteint ne bloque rien si un autre rôle du membre l’active',
            'Dans un salon, le slash gris veut dire « hériter du réglage serveur » et la croix rouge coupe le droit pour ce salon précis',
            'L’ordre vertical de la liste des rôles dans les paramètres du serveur ne change pas qui gagne dans un salon : il sert uniquement à savoir quel rôle peut modérer ou attribuer un autre rôle',
          ],
        },
        {
          h2: 'L’ordre exact de priorité Discord',
          body: 'Pour savoir si un membre peut lire, écrire ou lancer une commande dans un salon donné, Discord évalue quatre couches de bas en haut. Chaque couche écrase la précédente, avec deux exceptions absolues : le propriétaire du serveur et tout rôle qui porte la case Administrateur passent au-dessus de toutes les restrictions de salon',
          table: {
            caption: 'Ordre de résolution des permissions Discord dans un salon',
            headers: ['Étape', 'Portée', 'Règle de résolution'],
            rows: [
              ['1. Base serveur', '@everyone + tous les rôles du membre', 'Somme purement additive (OU logique)'],
              ['2. Salon @everyone', 'Surcharge de @everyone sur le salon', 'Les refus puis les autorisations écrasent la base'],
              ['3. Salon par rôle', 'Surcharges des rôles portés sur ce salon', 'Tous les Refuser, puis tous les Autoriser (Autoriser gagne entre deux rôles)'],
              ['4. Salon par membre', 'Surcharge ciblant l’utilisateur précis', 'Les refus puis les autorisations écrasent tous les rôles'],
            ],
          },
        },
        {
          h2: 'Les erreurs qui ouvrent un salon',
          body: 'La majorité des fuites de salons staff ou des blocages inexplicables viennent de trois pièges dans cette cascade',
          items: [
            {
              title: 'Cocher Autoriser sur plusieurs rôles',
              body: 'Si un membre a deux rôles et qu’un seul des deux porte la coche verte « Voir le salon », la coche verte bat la croix rouge de l’autre rôle. Pour un rôle Mute, ne mets pas une croix rouge en pensant bloquer un rôle qui a déjà une coche verte : préfère un timeout ou retire ses rôles',
            },
            {
              title: 'Laisser des droits sensibles à @everyone',
              body: 'Accorder « Mentionner @everyone », « Créer des fils publics » ou « Gérer les messages » à @everyone au niveau serveur force ensuite à les couper salon par salon. Garde @everyone au strict minimum sur le serveur',
            },
            {
              title: 'Donner Administrateur par facilité',
              body: 'Un rôle avec Administrateur contourne toutes les croix rouges de tous les salons privés. Réserve cette case au fondateur et à une ou deux personnes de confiance maximum',
            },
          ],
          links: [
            { href: '/blog/anti-nuke-discord-compte-staff-pirate', label: 'Limiter les dégâts si un compte staff est compromis' },
          ],
        },
        {
          h2: 'Synchroniser les catégories sans casse',
          body: 'Chaque salon rangé sous une catégorie peut être synchronisé avec elle ou rester indépendant. Quand un salon est synchronisé, il copie exactement les surcharges de sa catégorie. Dès que tu modifies une seule case sur le salon lui-même, Discord casse le lien : la catégorie ne sert plus de couche intermédiaire et le salon garde sa propre liste complète',
          steps: [
            {
              title: 'Pose les règles communes sur la catégorie',
              body: 'Par exemple, pour une catégorie Staff, refuse Voir le salon à @everyone et autorise-le au rôle Staff sur la catégorie',
            },
            {
              title: 'Crée les salons dedans',
              body: 'Un salon créé directement dans la catégorie hérite d’office des surcharges et affiche « Permissions synchronisées avec la catégorie »',
            },
            {
              title: 'Resynchronise après un test',
              body: 'Si un salon dévie sans raison, ouvre Modifier le salon > Permissions et clique sur Synchroniser maintenant pour réaligner sur la catégorie',
            },
          ],
        },
        {
          h2: 'Auditer et cadrer les droits avec Kotbo',
          body: 'Sur un serveur avec vingt salons et quinze rôles, repérer à la main quelle surcharge ouvre une faille prend des heures. Kotbo rassemble trois garde-fous pour éviter de tout casser',
          items: [
            {
              title: 'Calculateur de permissions gratuit',
              body: 'Notre outil web calcule ou décode n’importe quel entier 64 bits (bitfield) de l’API Discord et prépare un lien d’invitation OAuth2 sans la case Administrateur',
            },
            {
              title: 'Audit de sécurité (/audit)',
              body: 'La commande /audit scanne tes rôles et salons : elle signale les droits dangereux sur @everyone, les surcharges de salon qui exposent @everyone, les rôles privilégiés sans détenteur et les bots administrateurs',
            },
            {
              title: 'Validation des admins et rôles staff',
              body: 'La validation des admins bloque ou annule tout octroi non approuvé de la permission Administrateur, tandis que le module Hiérarchie & rôles staff (offre Plus) organise les grades de ton équipe sur le dashboard',
            },
          ],
          links: [
            { href: '/outils/permissions-discord', label: 'Ouvrir le calculateur de permissions Discord gratuit' },
            { href: '/gestion-staff-discord', label: 'Découvrir la gestion du staff dans Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'Pourquoi un membre peut-il encore voir un salon malgré un rôle qui le refuse ?',
          a: 'Au niveau des surcharges de rôle dans un salon, Autoriser (coche verte) l’emporte toujours sur Refuser (croix rouge) si le membre porte un autre rôle qui autorise ce droit, ou s’il possède Administrateur',
        },
        {
          q: 'La position d’un rôle dans la liste change-t-elle ses permissions de salon ?',
          a: 'Non. Monter un rôle au-dessus d’un autre dans Paramètres du serveur > Rôles ne change pas qui a raison dans les surcharges d’un salon. La hauteur ne compte que pour savoir qui peut sanctionner ou modifier les rôles d’un membre',
        },
        {
          q: 'Quelle est la différence entre le slash gris et la croix rouge sur Discord ?',
          a: 'Le slash gris laisse passer la permission telle qu’elle est réglée au niveau global du serveur (ou héritée d’un rôle). La croix rouge bloque activement cette permission dans ce salon précis',
        },
        {
          q: 'Que fait exactement la permission Administrateur sur Discord ?',
          a: 'Elle donne toutes les permissions du serveur et ignore toutes les croix rouges des salons privés. Seul le propriétaire du serveur et les rôles placés au-dessus restent hors de portée pour les actions hiérarchiques',
        },
      ],
    },
    en: {
      title: 'Discord Permissions Explained: Roles, Channels & Priority',
      h1: 'Discord permissions explained: role baseline, channel overwrites and priority order',
      description:
        'How Discord calculates permissions: server-wide roles, channel overwrites, exact priority order, category syncing and a free bitfield calculator.',
      lead: 'You deny Send Messages on a role, yet the member keeps typing in general chat. Discord does not pick whichever role sits higher in the server role list. Instead, it resolves every permission through a fixed pipeline from server-wide roles down to channel and member overwrites',
      tldr: 'Discord evaluates channel permissions in four steps: server-wide roles combined, the channel’s @everyone overwrite, the channel’s role overwrites combined (where Allow beats Deny across roles), and finally any member-specific overwrite. Dragging a role higher in Server Settings controls moderation hierarchy, not who wins in a channel',
      sections: [
        {
          h2: 'Server roles vs channel overwrites',
          body: 'Discord splits permissions into two layers. Under Server Settings > Roles, switches are purely additive: a member gets the union of every role they hold plus @everyone, and leaving a switch off never blocks another role from granting it. Under Edit Channel > Permissions, every toggle has three states: Deny (red X), Inherit (grey slash), and Allow (green check)',
          points: [
            'At the server level, turning a permission off on one role does nothing if another role on that user grants it',
            'Inside a channel, the grey slash inherits from the server baseline, while the red X actively removes that permission in that channel',
            'Role order in Server Settings > Roles has no effect on channel access: it only governs moderation and role-assignment hierarchy',
          ],
        },
        {
          h2: 'Exact permission priority order',
          body: 'When checking whether a user can view a channel, post messages, or run an action there, Discord walks through four layers in strict order. Each layer overrides the one before it, with two absolute exceptions: the server owner and any role carrying Administrator bypass every channel restriction',
          table: {
            caption: 'Discord channel permission resolution order',
            headers: ['Layer', 'Scope', 'How conflicts resolve'],
            rows: [
              ['1. Server baseline', '@everyone + all roles held by the user', 'Purely additive across every role (logical OR)'],
              ['2. Channel @everyone', 'Channel overwrite for @everyone', 'Denies apply, then Allows override the baseline'],
              ['3. Channel role overwrites', 'Channel overwrites for any role the user holds', 'All role Denies apply, then all role Allows apply (Allow wins over Deny)'],
              ['4. Channel member overwrite', 'Overwrite targeting that specific user ID', 'Denies apply, then Allows override all role settings'],
            ],
          },
        },
        {
          h2: 'Common mistakes that leak channels',
          body: 'Most leaked staff channels and stubborn permission bugs trace back to three habits in that four-step order',
          items: [
            {
              title: 'Relying on Deny against an Allow role',
              body: 'If a member wears two roles and one role has a green check on View Channel in that channel, a red X on their second role will not hide it. Among role overwrites, Allow beats Deny',
            },
            {
              title: 'Leaving dangerous flags on @everyone',
              body: 'Granting Mention Everyone, Manage Messages, or Manage Threads to @everyone at the server level forces you to deny them channel by channel. Keep @everyone minimal on Server Settings > Roles',
            },
            {
              title: 'Handing out Administrator as a shortcut',
              body: 'Administrator ignores every red X across private channels and logs. Reserve it for the server owner and at most one or two trusted admins',
            },
          ],
          links: [
            { href: '/en/blog/discord-anti-nuke-compromised-staff', label: 'How to limit damage if a staff account is compromised' },
          ],
        },
        {
          h2: 'Category sync and private channels',
          body: 'Channels inside a category can sync with it or maintain independent overwrites. Synced channels copy the category’s overwrites directly. As soon as you edit a single permission on the channel itself, Discord breaks the sync and stops reading the category as a fallback',
          steps: [
            {
              title: 'Set the baseline on the category',
              body: 'For a Staff category, deny View Channel for @everyone and set Allow for your Staff role at the category level',
            },
            {
              title: 'Create channels inside that category',
              body: 'New channels inherit the category overwrites automatically and display a Synced status',
            },
            {
              title: 'Re-sync after any cleanup',
              body: 'If one channel behaves differently, open Edit Channel > Permissions and click Sync Now to restore the category rules',
            },
          ],
        },
        {
          h2: 'Auditing permissions with Kotbo',
          body: 'Once a server grows past twenty channels and fifteen roles, checking every overwrite by hand takes hours. Kotbo includes tools to inspect bitfields and catch risky settings before someone exploits them',
          items: [
            {
              title: 'Free permissions calculator',
              body: 'Build or decode any 64-bit Discord permissions integer (bitfield) in your browser and generate an OAuth2 bot invite link without Administrator',
            },
            {
              title: 'Security audit (/audit)',
              body: 'Kotbo’s /audit command scans roles, channels, bots, and webhooks to flag dangerous @everyone permissions, leaky channel overwrites, and orphan admin roles',
            },
            {
              title: 'Admin approval and staff ranks',
              body: 'Admin approval blocks or reverts unauthorized Administrator grants, while the Staff roles module (Plus plan) structures internal team tiers on the dashboard',
            },
          ],
          links: [
            { href: '/en/tools/discord-permissions-calculator', label: 'Open the free Discord Permissions Calculator' },
            { href: '/en/discord-staff-management', label: 'See how Kotbo manages staff roles and permissions' },
          ],
        },
      ],
      faq: [
        {
          q: 'Why can a user still see a channel when a role has View Channel denied?',
          a: 'Across role overwrites in the same channel, Allow always overrides Deny. If any other role the user holds has a green check on View Channel (or they have Administrator), they still see the channel',
        },
        {
          q: 'Does role order in Server Settings affect channel permissions?',
          a: 'No. Moving a role higher in Server Settings > Roles only affects moderation actions and which roles someone can assign. It has zero impact on channel overwrite priority',
        },
        {
          q: 'What is the difference between the grey slash and red X in Discord?',
          a: 'The grey slash inherits the permission from the server-wide role settings. The red X explicitly blocks that permission inside that specific channel',
        },
        {
          q: 'What does the Administrator permission bypass on Discord?',
          a: 'Administrator grants every permission on the server and bypasses all channel overwrites, including private channels. Only role hierarchy above the admin still applies to moderation actions',
        },
      ],
    },
  },
};
