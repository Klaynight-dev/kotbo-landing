/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'roles-staff-discord-liste', en: 'discord-staff-roles-list' },
  date: '2027-01-09',
  author: 'Kotbo',
  modules: ['staff_roles'],
  series: 'staff',
  text: {
    fr: {
      title: 'Rôles staff Discord : organiser grades et permissions',
      h1: 'Organiser les rôles staff sur Discord sans donner Administrateur à tous',
      description:
        'Liste type des rôles staff Discord (helpeur, modo, responsable, admin), permissions exactes à accorder et synchronisation des grades dans Kotbo.',
      lead: 'Créer un rôle Modérateur et cocher Administrateur prend trois secondes, jusqu’au jour où un modérateur junior supprime un salon par erreur ou se fait pirater son compte. Une bonne liste de rôles staff sépare l’affichage, la portée des permissions et l’ordre hiérarchique dans Discord',
      tldr: 'Organise ton staff en quatre ou cinq grades (Essai, Helpeur, Modérateur, Responsable, Admin), limite chaque grade aux droits utiles et garde Administrateur pour le propriétaire. Dans Kotbo (offre Plus), Hiérarchie & rôles staff synchronise les rôles Discord, publie une liste à jour et délègue le dashboard sans Administrateur',
      sections: [
        {
          h2: 'Pourquoi limiter les permissions staff',
          body: 'Discord autorise jusqu’à 250 rôles par serveur, mais multiplier les grades ou cocher Administrateur par confort crée plus de risques que de clarté',
          points: [
            'Un compte modérateur compromis avec Administrateur peut bannir l’équipe, vider les salons et créer des webhooks en quelques secondes',
            'Donner la même portée à un helpeur en test et à un responsable empêche toute progression claire',
            'Quand tout le monde peut modifier les rôles et les permissions de salon, personne ne sait plus qui a ouvert un salon privé',
            'Exiger la double authentification pour la modération dans les réglages de sécurité du serveur ne protège que si les rôles sensibles sont bien séparés',
          ],
          links: [
            { href: '/blog/anti-nuke-discord-compte-staff-pirate', label: 'Limiter les dégâts si un compte staff est piraté' },
          ],
        },
        {
          h2: 'Liste type des rôles staff et droits',
          body: 'Voici une grille de départ adaptée à la plupart des serveurs de 200 à 20 000 membres. Ajuste les noms à ton serveur, mais garde le principe du moindre privilège : chaque rôle ne reçoit que ce dont il a besoin pour sa mission quotidienne',
          table: {
            caption: 'Grades staff recommandés et permissions Discord associées',
            headers: ['Grade', 'Rôle dans l’équipe', 'Permissions Discord clés', 'À ne pas cocher'],
            rows: [
              ['Staff en essai', 'Nouvelle recrue accompagnée sur les salons publics', 'Voir les salons staff, Gérer les messages, Exclure temporairement', 'Expulser, Bannir, Gérer les salons'],
              ['Helpeur / Support', 'Accueil des membres, réponses aux questions et tickets', 'Gérer les fils, Gérer les messages dans ses salons, Déplacer en vocal', 'Bannir, Gérer les rôles, Gérer le serveur'],
              ['Modérateur', 'Application du règlement, sanctions courantes, vocal', 'Exclure temporairement, Expulser, Bannir, Couper le micro et le casque en vocal', 'Gérer les rôles, Gérer les webhooks, Administrateur'],
              ['Responsable / Head Mod', 'Gestion des litiges, appels, coordination des modos', 'Voir les logs d’audit, Gérer les fils, Bannir, Gérer les pseudos', 'Administrateur, Gérer le serveur'],
              ['Administrateur', 'Architecture du serveur, bots, réglages sensibles', 'Gérer le serveur, Gérer les rôles (sous son rôle), Gérer les salons', 'Administrateur réservé au propriétaire et 1 ou 2 adjoints'],
            ],
          },
          links: [
            { href: '/outils/permissions-discord', label: 'Vérifier le bitfield exact avec le calculateur de permissions' },
          ],
        },
        {
          h2: 'Bien placer les rôles dans Discord',
          body: 'Dans Paramètres du serveur, l’ordre vertical des rôles obéit à des règles précises que beaucoup de fondateurs mélangent au départ',
          steps: [
            { title: 'Place les rôles de séparation au-dessus', body: 'Si tu utilises des rôles titres non attribués pour classer la liste des membres, garde-les au-dessus du grade visé, sans aucune permission' },
            { title: 'Respecte l’escalade de modération', body: 'Un modérateur ne peut sanctionner ni éditer les rôles d’un membre dont le plus haut rôle est égal ou supérieur au sien : Admin reste au-dessus de Responsable et de Modérateur' },
            { title: 'Garde le rôle du bot au-dessus du staff bas', body: 'Pour qu’un bot attribue un grade en promotion ou retire un rôle en sanction, son propre rôle doit se situer au-dessus des grades gérés' },
            { title: 'Sépare rôle d’affichage et rôle fonctionnel', body: 'Un pôle (Modération, Animation, Support) porte la couleur et l’affichage séparé, tandis que les grades internes gèrent les droits fins' },
          ],
        },
        {
          h2: 'Construire sa hiérarchie dans Kotbo',
          body: 'Sans outil dédié, dès qu’un modérateur monte en grade ou passe en période d’essai, il faut éditer trois rôles à la main dans Discord et mettre à jour le message épinglé de l’équipe. Dans Kotbo (inclus dans l’offre Plus à 5 € HT/mois, ou 2,50 € HT/mois à l’année), la page Gestion du staff centralise cette structure',
          items: [
            { title: 'Hiérarchies et pôles séparés', body: 'Crée plusieurs branches indépendantes, par exemple Modération, Animation et Support, avec un responsable désigné, un rôle de pôle et une hiérarchie parente si une branche rend compte à une autre' },
            { title: 'Grades liés et poids numérique', body: 'Chaque grade porte un poids (de 1 à 10 000), une couleur, un statut de responsable et un rôle Discord lié. Glisser-déposer un grade ajuste l’échelle de promotion' },
            { title: 'Rôles transverses automatiques', body: 'Définis un rôle de base staff, un rôle pour la période de test et un rôle d’ancien staff : promouvoir, rétrograder ou sortir un membre met ses rôles Discord à jour automatiquement' },
            { title: 'Séparateurs réalignés', body: 'Choisis un style de séparateur par hiérarchie et réaligne l’ensemble des rôles séparateurs en un clic depuis l’onglet Rôles' },
          ],
          figure: {
            screen: 'staff',
            caption: 'Organigramme et grades du staff dans le dashboard Kotbo (aperçu sur équipe fictive)',
          },
          links: [
            { href: '/gestion-staff-discord', label: 'Découvrir toute la gestion du staff dans Kotbo' },
          ],
        },
        {
          h2: 'Publier la liste du staff sur Discord',
          body: 'Un salon #équipe-staff épinglé finit toujours périmé après deux recrutements et un départ. Dans l’onglet Rôles de Kotbo, les panneaux liste du staff génèrent un message classé par grade avec les membres actifs, sans notifier personne à chaque mise à jour. Dès qu’un grade change ou qu’un modérateur est suspendu, la liste s’actualise seule',
          points: [
            'Tu peux créer un panneau global pour tout le serveur ou un panneau par hiérarchie (par exemple uniquement l’équipe Modération)',
            'Les membres en période d’essai s’affichent à leur grade, tandis que les membres suspendus sont automatiquement masqués du panneau',
          ],
        },
        {
          h2: 'Déléguer le dashboard sans droit Admin',
          body: 'Beaucoup de serveurs donnent Administrateur ou Gérer le serveur juste pour ouvrir les logs ou le recrutement sur le web. Dans Kotbo, chaque module règle ses droits par rôle Discord : voir, modérer, configurer et supprimer. Tu ouvres ainsi l’annuaire du staff (gratuit) ou les candidatures sans toucher aux droits critiques de Discord',
        },
      ],
      faq: [
        {
          q: 'Faut-il donner la permission Administrateur aux modérateurs Discord ?',
          a: 'Non. La permission Administrateur contourne toutes les restrictions de salon et donne un contrôle total sur le serveur. Donne uniquement les permissions ciblées : Exclure temporairement, Gérer les messages, Expulser ou Bannir selon le grade',
        },
        {
          q: 'Combien de grades staff créer sur un serveur Discord ?',
          a: 'Trois à cinq grades suffisent dans la majorité des communautés : un grade en essai ou helpeur, un grade modérateur confirmé, un responsable d’équipe et un administrateur. Au-delà, la liste des membres devient illisible et les permissions se chevauchent',
        },
        {
          q: 'Dans quel ordre placer les rôles staff dans Discord ?',
          a: 'Du plus gradé en haut vers le moins gradé en bas, avec le rôle du bot de modération au-dessus des grades qu’il doit attribuer ou modérer. Cet ordre vertical règle la hiérarchie des sanctions et l’attribution des rôles',
        },
        {
          q: 'Comment garder une liste du staff à jour dans un salon Discord ?',
          a: 'Sans bot, il faut modifier le message épinglé à chaque arrivée, promotion ou départ. Avec Kotbo (offre Plus), les panneaux de liste du staff publient les membres par grade et actualisent le message automatiquement sans notifier l’équipe',
        },
        {
          q: 'Quelle est la limite de rôles sur un serveur Discord ?',
          a: 'Discord fixe un plafond de 250 rôles par serveur, en comptant aussi les rôles gérés automatiquement par les bots',
        },
      ],
    },
    en: {
      title: 'Discord Staff Roles List: Ranks & Permissions Setup',
      h1: 'How to organize Discord staff roles without giving everyone Administrator',
      description:
        'A practical Discord staff roles list (helper, mod, senior mod, admin) with exact permissions to grant and how Kotbo keeps rank roles synced.',
      lead: 'Making a Moderator role and ticking Administrator takes three seconds, right up until a junior mod deletes a channel by accident or loses an account to a phishing link. A clean staff role list separates member-list display, channel powers and moderation hierarchy',
      tldr: 'Keep your Discord staff structure to four or five ranks (Trial, Helper, Moderator, Lead Mod, Admin), give each rank only the permissions it actually uses, and reserve Administrator for the server owner. In Kotbo (Plus plan), the Staff ranks & roles module syncs Discord roles on promotion, maintains a live staff list embed and delegates dashboard access per role without Administrator',
      sections: [
        {
          h2: 'Why you should split staff permissions',
          body: 'Discord allows up to 250 roles per server, yet handing out Administrator out of convenience creates far more risk than it saves time',
          points: [
            'A compromised moderator account holding Administrator can ban members, wipe channels and spin up webhooks in seconds',
            'Giving a brand-new trial helper the same reach as a head mod leaves no clear path for trust or promotion',
            'When four different roles can edit channel overwrites, nobody knows who accidentally opened a private staff channel',
            'Requiring 2FA for moderation in Server Settings only protects critical actions when dangerous permissions stay isolated',
          ],
          links: [
            { href: '/en/blog/discord-anti-nuke-compromised-staff', label: 'Limit the damage from a compromised staff account' },
          ],
        },
        {
          h2: 'Sample Discord staff roles list',
          body: 'Use this baseline for communities from a few hundred to tens of thousands of members. Rename the tiers to match your server theme, while keeping least privilege intact at every step',
          table: {
            caption: 'Recommended Discord staff ranks and permission boundaries',
            headers: ['Rank', 'Scope', 'Discord permissions to grant', 'Keep unchecked'],
            rows: [
              ['Trial Staff', 'New recruits shadowing active mods in public text', 'View staff category, Manage Messages, Timeout Members', 'Kick, Ban, Manage Channels'],
              ['Helper / Support', 'Answering member questions and handling support tickets', 'Manage Threads, Manage Messages in support, Move Members', 'Ban, Manage Roles, Manage Server'],
              ['Moderator', 'Enforcing rules across text and voice channels', 'Timeout Members, Kick, Ban, Mute/Deafen Members in voice', 'Manage Roles, Manage Webhooks, Administrator'],
              ['Senior / Head Mod', 'Handling ban appeals, escalations and mod coordination', 'View Audit Log, Manage Nicknames, Manage Threads, Ban', 'Administrator, Manage Server'],
              ['Administrator', 'Server structure, bots and sensitive configuration', 'Manage Server, Manage Roles (below theirs), Manage Channels', 'Reserve Administrator for owner and 1 to 2 trusted co-owners'],
            ],
          },
          links: [
            { href: '/en/tools/discord-permissions-calculator', label: 'Check exact permission integers with the calculator' },
          ],
        },
        {
          h2: 'Setting up role order in Discord',
          body: 'In Server Settings under Roles, vertical order controls moderation power rather than channel access. Four habits keep the stack predictable',
          steps: [
            { title: 'Put divider roles cleanly above', body: 'If you use decorative divider roles in the member sidebar, keep them completely empty of permissions' },
            { title: 'Respect the moderation ladder', body: 'A member cannot timeout, kick, ban or edit roles for anyone whose highest role sits at or above theirs, so Admin must always sit above Head Mod and Moderator' },
            { title: 'Keep your bot above managed ranks', body: 'For any bot to assign a rank on promotion or remove roles during moderation, its managed role must sit higher than those staff roles' },
            { title: 'Separate display role from rank roles', body: 'Use one department role (Moderation, Events, Support) for sidebar color and hoisting, and individual rank roles for permissions' },
          ],
        },
        {
          h2: 'Syncing ranks and branches with Kotbo',
          body: 'Managing promotions by hand means editing three Discord roles every time someone passes probation or changes teams. In Kotbo (included in the Plus plan at €5/month excl. VAT, or €2.50/month billed yearly), the Staff Management section ties Discord roles directly to your org structure',
          items: [
            { title: 'Separate branches and leads', body: 'Create distinct hierarchies such as Moderation, Events and Support, each with a designated lead, department role and optional parent hierarchy' },
            { title: 'Weighted ranks and drag-and-drop', body: 'Every rank carries a numeric weight (1 to 10,000), a chief flag and a linked Discord role. Dragging a rank updates your promotion ladder automatically' },
            { title: 'Automatic base, trial and alumni roles', body: 'Configure a base staff role, a trial role and a former-staff role once: promoting, demoting or offboarding a member updates every linked Discord role at once' },
            { title: 'Visual separators in one click', body: 'Pick a separator style per branch and realign every divider role directly from the Roles tab' },
          ],
          figure: {
            screen: 'staff',
            caption: 'Staff org chart and rank structure inside Kotbo (fictional demo team)',
          },
          links: [
            { href: '/en/discord-staff-management', label: 'Explore full staff management in Kotbo' },
          ],
        },
        {
          h2: 'Live staff list panels in Discord',
          body: 'A pinned #meet-the-team message goes stale after two hires and one resignation. Under Kotbo’s Roles tab, staff list panels publish a clean embed grouped by rank from highest to lowest and keep it synced whenever ranks change, without pinging anyone during edits',
          points: [
            'Publish one server-wide directory panel or one dedicated panel per hierarchy (for example Moderation only)',
            'Suspended staff members drop off the public list automatically until restored',
          ],
        },
        {
          h2: 'Dashboard access without Admin rights',
          body: 'Many server owners hand out Discord Administrator just so a team lead can read logs or sort applications in a bot’s web panel. In Kotbo, each module has its own role-based access rules with four granular toggles: view, moderate, configure and delete. You can grant your recruitment lead access to applications or let helpers view the free staff directory without touching Discord server permissions',
        },
      ],
      faq: [
        {
          q: 'Should Discord moderators have Administrator permission?',
          a: 'No. Administrator bypasses every channel deny overwrite and grants full control over the server. Give moderators only the exact permissions their rank needs, such as Timeout Members, Manage Messages, Kick Members and Ban Members',
        },
        {
          q: 'How many staff roles should a Discord server have?',
          a: 'Three to five ranks work for most servers: Trial or Helper, Moderator, Senior or Head Mod, and Admin. More tiers than that usually create overlapping permissions and clutter the member list',
        },
        {
          q: 'What order should staff roles be in on Discord?',
          a: 'Place higher ranks above lower ranks from top to bottom, and place your moderation bot’s role above every staff rank it needs to assign or remove',
        },
        {
          q: 'How do you keep a Discord staff list channel updated automatically?',
          a: 'Discord has no native auto-updating staff directory. With Kotbo’s Plus plan, staff list panels group active team members by rank and update the channel message automatically without pinging anyone',
        },
        {
          q: 'What is the maximum number of roles on a Discord server?',
          a: 'Discord caps every server at 250 roles total, including managed roles created automatically by bots',
        },
      ],
    },
  },
};
