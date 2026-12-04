/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'acces-dashboard-staff-discord', en: 'give-staff-dashboard-access' },
  date: '2027-03-18',
  author: 'Kotbo',
  modules: ['settings'],
  series: 'staff',
  text: {
    fr: {
      title: 'Accès dashboard staff Discord : déléguer par module',
      h1: 'Donner accès au dashboard Discord à ton staff sans ouvrir les réglages critiques',
      description:
        'Déléguer l’accès au dashboard Discord par rôle et par module : éviter la permission Administrateur, séparer Voir, Modérer et Configurer avec Kotbo.',
      lead: 'Quand un serveur grandit, le fondateur finit souvent par cocher la case Administrateur pour quelques modérateurs qui doivent ouvrir un outil web ou gérer les tickets. Ce raccourci ouvre aussi les sauvegardes, les webhooks et les clés d’API. Mieux vaut découper l’accès rôle par rôle et module par module',
      tldr: 'Ne donne jamais Administrateur ni Gérer le serveur juste pour ouvrir un panel web. Attribue un rôle Discord limité aux actions de terrain, puis règle la matrice des accès de Kotbo (Réglages du serveur, onglet Accès par rôle) pour attribuer Voir, Modérer, Configurer ou Supprimer sur chaque module',
      sections: [
        {
          h2: 'Le piège de la case Administrateur',
          body: 'Beaucoup de bots ne reconnaissent que deux niveaux : propriétaire ou détenteur de Gérer le serveur. Pour laisser un membre éditer des tickets ou lancer un giveaway, le fondateur accorde donc des droits Discord trop larges',
          points: [
            'Un rôle Administrateur contourne toutes les croix rouges des salons privés et peut modifier les rôles sous lui',
            'Gérer le serveur donne prise sur le nom du serveur, les invitations, les intégrations et les réglages des bots',
            'Si un compte modérateur est piégé par un lien malveillant, tout le serveur est exposé au lieu d’un seul pôle',
            'Les modérateurs en période d’essai n’ont pas à voir les sauvegardes, les clés IA ou la discipline interne',
          ],
          links: [
            { href: '/blog/anti-nuke-discord-compte-staff-pirate', label: 'Limiter les dégâts si un compte staff est compromis' },
          ],
        },
        {
          h2: 'Ce que Discord sépare nativement',
          body: 'Avant de régler un dashboard externe, Discord sépare déjà la modération quotidienne de l’administration. Préparer des rôles propres côté serveur évite de bricoler des exceptions plus tard',
          items: [
            {
              title: 'Des rôles par mission plutôt qu’un rôle unique',
              body: 'Sépare au minimum le rôle qui modère les salons, le rôle support des tickets et le rôle d’administration, chacun avec ses seules permissions utiles',
            },
            {
              title: 'Modération sans Gérer le serveur',
              body: 'Exclure des membres, Expulser et Bannir suffisent pour agir en salon sans toucher aux réglages généraux ni aux intégrations',
            },
            {
              title: 'Permissions natives des commandes slash',
              body: 'Dans Paramètres du serveur > Intégrations, tu décides quels rôles voient et lancent chaque commande d’un bot dans Discord',
            },
          ],
          links: [
            { href: '/blog/permissions-discord-expliquees', label: 'Comprendre les priorités de permissions Discord' },
            { href: '/outils/permissions-discord', label: 'Calculateur de permissions Discord gratuit' },
          ],
        },
        {
          h2: 'Les quatre droits par module',
          body: 'Dans Kotbo, un membre qui porte le rôle Modérateur configuré sur le serveur, ou une permission de modération Discord (exclure, expulser ou bannir), ouvre dash.kotbo.fr au niveau modérateur. Chaque module accepte ensuite quatre droits distincts',
          items: [
            {
              title: 'Voir',
              body: 'Ouvre la page en lecture seule. Sans ce droit, le module disparaît du menu latéral et la route est refusée par l’API',
            },
            {
              title: 'Modérer',
              body: 'Autorise les actions courantes (traiter un ticket, trancher un appel, valider ou rejeter une alerte) sans modifier les réglages',
            },
            {
              title: 'Configurer',
              body: 'Autorise la modification et l’enregistrement des paramètres du module (seuils AutoMod, formulaires, règles de niveaux)',
            },
            {
              title: 'Supprimer',
              body: 'Réservé aux suppressions définitives dans la section : réunions, déclencheurs, avertissements staff ou quêtes',
            },
          ],
        },
        {
          h2: 'Régler la matrice des accès',
          body: 'La matrice vit sur dash.kotbo.fr dans Réglages du serveur, onglet Accès par rôle. Elle reste réservée aux administrateurs Discord (propriétaire, Administrateur ou Gérer le serveur) pour empêcher toute auto-promotion',
          steps: [
            {
              title: 'Déclare tes rôles d’équipe',
              body: 'Choisis ton rôle Modérateur dans Réglages du serveur > Salons et rôles, et rattache tes pôles dans Rôles du staff. Seuls ces rôles figurent dans la matrice',
            },
            {
              title: 'Comprends la liste blanche',
              body: 'Sans aucune règle sur un module, tout le staff du dashboard le voit. Dès la première règle posée, le module passe en liste blanche pour les seuls rôles cochés',
            },
            {
              title: 'Alterne vue par module et par rôle',
              body: 'La vue par module sert à fermer un outil sensible comme les sanctions. La vue par rôle montre d’un coup tout ce qu’un grade peut ouvrir',
            },
            {
              title: 'Copie ou pars d’un modèle',
              body: 'Copie les droits d’un rôle vers d’autres en un clic, ou applique un des trois modèles de départ (Communauté générale, Gaming / Esport, Dev / tech)',
            },
          ],
        },
        {
          h2: 'Un modèle d’accès selon trois pôles',
          body: 'Voici une répartition claire pour un serveur qui sépare support, modération et animation : Modérer sur les tâches du pôle, Voir pour le contexte, Configurer aux administrateurs',
          table: {
            caption: 'Exemple de matrice d’accès par rôle sur Kotbo',
            headers: ['Pôle ou rôle', 'Voir + Modérer', 'Voir seul', 'Fermé'],
            rows: [
              ['Support', 'Tickets support, Suggestions', 'Membres, Casier (lecture)', 'AutoMod, Anti-raid, Sauvegardes, Discipline'],
              ['Modérateurs', 'Sanctions, Appels de ban, Doubles comptes, Tickets', 'AutoMod, Logs, Analytics', 'Sauvegardes, Webhooks, Clés MCP, Commandes'],
              ['Animateurs', 'Giveaways, Événements & quiz, Drops', 'Actualités, Embeds', 'Sanctions, Doubles comptes, Logs, Réglages'],
              ['Admins', 'Tous les modules opérationnels', 'Journal d’activité', 'Aucun (niveau administrateur)'],
            ],
          },
        },
        {
          h2: 'Pages admin et suivi confidentiel à part',
          body: 'Même avec des modules ouverts par défaut, les zones d’infrastructure restent réservées aux administrateurs Discord',
          points: [
            'Réglages du serveur, Modules, Commandes, Sauvegardes, Tâches planifiées, Webhooks sortants, Connecter une IA (clés MCP), Identité et l’onglet Permissions du staff exigent le niveau administrateur',
            'Suivi confidentiel (médiation) n’apparaît jamais dans la matrice des accès : son ouverture suit sa propre liste et chaque accès d’urgence est journalisé',
            'Les clés MCP figurent aussi dans la matrice des accès pour limiter une intégration IA aux modules utiles',
            'Une règle avec les quatre cases décochées ferme la section à un rôle sans rouvrir le module à tout le staff',
          ],
        },
        {
          h2: 'Cadrer aussi les commandes slash',
          body: 'Limiter l’interface web ne suffit pas si toutes les commandes slash restent ouvertes sur Discord. La page Commandes du dashboard complète les réglages d’Intégrations Discord : tu peux couper une commande, la réserver à certains rôles ou salons, ou bloquer un membre précis',
        },
      ],
      faq: [
        {
          q: 'Comment donner accès à un dashboard de bot Discord sans la permission Administrateur ?',
          a: 'Dans Discord, donne seulement les permissions de modération utiles au rôle (Exclure des membres, Expulser, Bannir). Dans Kotbo, définis ton rôle Modérateur dans Réglages du serveur > Salons et rôles, puis coche uniquement les modules voulus dans l’onglet Accès par rôle',
        },
        {
          q: 'Pourquoi un rôle voit encore un module alors que je ne lui ai rien coché ?',
          a: 'Dans la matrice des accès de Kotbo, un module sans aucune règle de rôle reste ouvert à tout le staff. Dès que tu ajoutes une règle pour un premier rôle (ou une règle vide pour un rôle à exclure), le module bascule en liste blanche',
        },
        {
          q: 'Un modérateur peut-il modifier ses propres permissions sur Kotbo ?',
          a: 'Non. La page Réglages du serveur (et son onglet Accès) vérifie le statut administrateur Discord côté interface et côté API : un modérateur sans Administrateur ni Gérer le serveur reçoit un refus 403',
        },
        {
          q: 'Quelle différence entre Voir, Modérer et Configurer ?',
          a: 'Voir affiche la page en lecture. Modérer autorise les actions courantes comme répondre aux tickets ou traiter un signalement. Configurer donne le droit d’enregistrer les réglages du module',
        },
        {
          q: 'Le suivi des accès est-il inclus dans l’offre gratuite de Kotbo ?',
          a: 'Oui. Les modules cœur comme Paramètres, Modules, Commandes et Réglages du serveur (matrice d’accès par rôle incluse) font partie de l’offre gratuite, tandis que les rôles multi-pôles de Hiérarchie & rôles staff relèvent de l’offre Plus',
        },
      ],
    },
    en: {
      title: 'Give Staff Discord Bot Dashboard Access Safely',
      h1: 'How to give staff Discord bot dashboard access without handing out admin',
      description:
        'Delegate Discord bot dashboard access by role and module: skip Administrator permission, split View, Moderate, and Configure rights safely with Kotbo.',
      lead: 'As a server grows, owners often tick Administrator for two or three moderators just to let them open a web panel or answer tickets. That shortcut hands over backups, webhooks, API keys, and every private channel. Splitting access by role and module avoids turning routine delegation into a single point of failure',
      tldr: 'Never grant Administrator or Manage Server just to open a bot panel. Scope Discord roles to on-server actions, then use Kotbo’s Access Matrix under Server settings > Role access to grant View, Moderate, Configure, or Delete rights per module and staff role',
      sections: [
        {
          h2: 'The Administrator permission trap',
          body: 'Many legacy Discord bot dashboards only check two states: server owner or Manage Server. When a support lead needs to edit a ticket panel or an event host needs to launch a giveaway, admins hand out broad Discord permissions to bypass that limitation',
          points: [
            'Administrator overrides every red X on private channels and lets the role edit or delete any role below it',
            'Manage Server grants control over server name, invites, integrations, and critical settings across multiple bots',
            'If one moderator account falls for a phishing link, an over-privileged role exposes the entire server instead of one workflow',
            'Trial moderators do not need access to backups, MCP keys, or internal staff discipline records',
          ],
          links: [
            { href: '/en/blog/discord-anti-nuke-compromised-staff', label: 'How to limit damage if a staff account is compromised' },
          ],
        },
        {
          h2: 'What Discord separates natively',
          body: 'Before touching any web dashboard, clean Discord role design already separates day-to-day moderation from server configuration. Setting those boundaries early keeps overrides simple',
          items: [
            {
              title: 'Separate roles by job instead of one catch-all rank',
              body: 'Split chat moderators, support helpers, and senior admins into distinct Discord roles, each carrying only the permissions its job needs',
            },
            {
              title: 'Moderation without Manage Server',
              body: 'Moderate Members, Manage Messages, Kick Members, and Ban Members cover channel moderation without opening Server Settings or bot integrations',
            },
            {
              title: 'Native slash command permissions',
              body: 'Under Server Settings > Integrations, you can restrict who sees and runs each bot’s slash commands directly inside Discord',
            },
          ],
          links: [
            { href: '/en/blog/discord-permissions-explained', label: 'How Discord role priority and overwrites work' },
            { href: '/en/tools/discord-permissions-calculator', label: 'Free Discord Permissions Calculator without Administrator' },
          ],
        },
        {
          h2: 'Four permission levels per module',
          body: 'In Kotbo, dashboard access is not all-or-nothing. Any member holding your configured Moderator role, or Discord’s Moderate Members, Kick Members, or Ban Members permissions, enters dash.kotbo.fr at the moderator level. Inside, each module supports four separate rights',
          items: [
            {
              title: 'View',
              body: 'Opens the page and shows its content in read-only mode. Without View, the item disappears from the sidebar and the API blocks direct URLs',
            },
            {
              title: 'Moderate',
              body: 'Lets staff act day to day inside the section (claim tickets, review ban appeals, confirm or dismiss alerts) without changing module settings',
            },
            {
              title: 'Configure',
              body: 'Allows editing and saving the module’s settings, such as AutoMod thresholds, form templates, or leveling rules',
            },
            {
              title: 'Delete',
              body: 'Gates destructive removals inside a section, including deleting meetings, triggers, staff warnings, or quests',
            },
          ],
        },
        {
          h2: 'Set up the Access Matrix in Kotbo',
          body: 'The Access Matrix lives on dash.kotbo.fr under Server settings > Role access. Only Discord administrators (owner, Administrator, or Manage Server) can open it, so delegated roles cannot escalate their own rights',
          steps: [
            {
              title: 'Register your staff roles',
              body: 'Pick your base Moderator role under Server settings > Channels and roles, and link specialized roles under Staff roles. Those declared roles populate the matrix',
            },
            {
              title: 'Remember how allowlisting flips on',
              body: 'A module with zero role rules stays visible to all dashboard staff. As soon as you add at least one role rule, that module switches to an allowlist and locks out every role without an explicit rule',
            },
            {
              title: 'Switch between By module and By role',
              body: 'Use By module when locking down sensitive areas like alt detection or sanctions. Switch to By role to audit everything a single team tier can touch on one screen',
            },
            {
              title: 'Copy rights or start from a preset',
              body: 'Copy an existing role’s permissions onto another role in one click, or reset the matrix with one of the three built-in presets (General community, Gaming / Esports, Dev / Tech)',
            },
          ],
        },
        {
          h2: 'Role blueprint for a multi-team staff',
          body: 'A practical setup gives each team Moderate rights on its own tools, View rights where context helps, and keeps Configure restricted to administrators',
          table: {
            caption: 'Sample role-by-module access layout in Kotbo',
            headers: ['Team role', 'View + Moderate', 'View only', 'Blocked completely'],
            rows: [
              ['Support helpers', 'Support tickets, Suggestions', 'Members, Sanction records', 'AutoMod, Anti-raid, Backups, Staff discipline'],
              ['Moderators', 'Sanctions, Ban appeals, Alt accounts, Tickets', 'AutoMod, Discord logs, Analytics', 'Backups, Webhooks, MCP keys, Commands'],
              ['Event hosts', 'Giveaways, Events & quizzes, Drops', 'News, Embed builder', 'Sanctions, Alt accounts, Logs, Server settings'],
              ['Senior leads / Admins', 'All operational modules', 'Activity log', 'None (admin-level access)'],
            ],
          },
        },
        {
          h2: 'Pages that stay admin-only or isolated',
          body: 'Even before you add custom matrix rules, Kotbo hard-locks infrastructure routes and sensitive modules behind strict boundaries',
          points: [
            'Core configuration pages (Server settings, Modules, Commands, Backups, Scheduled tasks, Outgoing webhooks, Connect an AI for MCP keys, Identity, and Staff permissions) always require Discord Administrator or Manage Server',
            'Confidential follow-up (mediation records) never appears in the Access Matrix: its own restricted list controls access, MCP keys and REST API stay blocked, and emergency views are logged',
            'MCP keys created for AI assistants appear as rows in the same Access Matrix, letting you restrict an AI key to specific modules',
            'Adding a rule with all four boxes unchecked blocks that specific role from a section without reopening the module to the rest of the team',
          ],
        },
        {
          h2: 'Match slash command access to roles',
          body: 'Scoping the web dashboard only solves half the job if every slash command stays open in Discord. Kotbo’s Commands page works alongside Discord’s native Integrations settings so you can disable specific commands, restrict them to certain staff roles or staff-only channels, or block individual user IDs. That keeps in-Discord actions aligned with dashboard permissions',
        },
      ],
      faq: [
        {
          q: 'How do I give staff access to a Discord bot dashboard without Administrator?',
          a: 'Keep their Discord role limited to moderation flags such as Moderate Members, Kick Members, or Ban Members. In Kotbo, select that role under Server settings > Channels and roles, then grant per-module rights in Server settings > Role access',
        },
        {
          q: 'Why can a moderator still see a module I did not check for them?',
          a: 'In Kotbo’s Access Matrix, a module with no role rules at all stays open to everyone who can enter the dashboard. Add a rule on that module for the authorized roles (or an empty rule for a blocked role) to switch it into allowlist mode',
        },
        {
          q: 'Can a moderator raise their own dashboard permissions?',
          a: 'No. Server settings and its Access tab check for Discord Administrator or Manage Server both in the interface and on the API, returning a 403 error to anyone else',
        },
        {
          q: 'What is the difference between View, Moderate, and Configure?',
          a: 'View lets a member open and read the page. Moderate allows day-to-day actions such as handling tickets or appeals. Configure lets them edit and save module settings',
        },
        {
          q: 'Is per-module dashboard access free in Kotbo?',
          a: 'Yes. Core pages including Server settings, the Access Matrix, Modules, and Commands are included in the free plan, while full multi-tier Hierarchy & Roles is part of Plus',
        },
      ],
    },
  },
};
