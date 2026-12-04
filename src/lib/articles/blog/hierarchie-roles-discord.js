/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'hierarchie-roles-discord', en: 'discord-role-hierarchy' },
  date: '2027-01-22',
  author: 'Kotbo',
  modules: ['reaction_roles', 'staff_roles'],
  series: 'discord',
  text: {
    fr: {
      title: 'Hiérarchie rôles Discord : réparer un bot bloqué',
      h1: 'Hiérarchie des rôles Discord : résoudre l’erreur quand un bot ne peut pas donner un rôle',
      description:
        'Comprendre la hiérarchie des rôles Discord et corriger l’erreur Missing Permissions quand un bot n’arrive pas à attribuer ou retirer un rôle.',
      lead: 'Ton bot a bien la permission Gérer les rôles, pourtant il renvoie Missing Permissions dès qu’un membre clique sur un bouton de rôle ou qu’un modérateur lance une commande. Dans presque tous les cas, le problème vient de la position verticale du rôle du bot dans les paramètres du serveur',
      tldr: 'Sur Discord, un bot (ou un modérateur) ne peut attribuer, retirer ou sanctionner que les rôles placés strictement en dessous de son rôle le plus élevé. Si le rôle cible est au-dessus, au même niveau, ou géré par une intégration comme Server Booster, Discord bloque l’action. Ouvre Paramètres du serveur > Rôles et glisse le rôle du bot au-dessus des rôles qu’il doit gérer',
      sections: [
        {
          h2: 'Comment fonctionne la hiérarchie Discord',
          body: 'Dans Paramètres du serveur > Rôles, Discord classe tous les rôles du haut vers le bas, avec @everyone tout en bas. Plus un rôle est haut dans cette pile, plus son rang hiérarchique est élevé. Attention à ne pas confondre deux règles distinctes : cette hauteur décide uniquement qui peut gérer qui (attribuer un rôle, expulser, bannir, timeout, renommer), jamais qui peut lire un salon',
          points: [
            'Un rôle ne peut gérer que les rôles placés strictement en dessous de lui : être au même niveau bloque aussi',
            'Un membre ou un bot cumule la position de son rôle le plus haut : un modérateur avec un rôle « Mod » en haut et un rôle « Couleur » en bas reste protégé par son rôle « Mod »',
            'Même avec la permission Administrateur, un bot reste soumis à la hiérarchie des rôles lorsqu’il attribue un rôle ou sanctionne un membre',
          ],
          links: [
            { href: '/blog/permissions-discord-expliquees', label: 'Différence entre hiérarchie des rôles et permissions de salon' },
          ],
        },
        {
          h2: 'Pourquoi le bot ne peut pas agir',
          body: 'Quand un bot échoue à donner ou retirer un rôle, l’une de ces quatre causes explique le blocage dans presque 100 % des serveurs',
          table: {
            caption: 'Causes fréquentes d’échec d’attribution de rôle par un bot Discord',
            headers: ['Cause du blocage', 'Pourquoi Discord refuse', 'Solution exacte'],
            rows: [
              ['Rôle cible au-dessus du bot', 'Le rôle à donner est placé plus haut que le rôle le plus élevé du bot', 'Glisser le rôle du bot au-dessus dans Paramètres du serveur > Rôles'],
              ['Rôle cible au même rang', 'La position doit être strictement inférieure (<), jamais égale', 'Placer le rôle du bot au moins un cran plus haut'],
              ['Rôle géré par intégration', 'Les rôles automatiques (Server Booster, autre bot, Twitch) sont verrouillés par Discord', 'Choisir un rôle classique créé à la main'],
              ['Droit manquant ou 2FA serveur', 'La case Gérer les rôles est décochée, ou la 2FA est requise sans être active côté bot/exécutant', 'Cocher Gérer les rôles pour le bot et vérifier les droits du staff'],
            ],
          },
        },
        {
          h2: 'Corriger l’erreur en quatre étapes',
          body: 'Le réglage prend trente secondes depuis Discord, mais il faut vérifier que tu ne déplaces pas un rôle tout neuf au-dessus du bot sans t’en rendre compte',
          steps: [
            {
              title: 'Ouvre Paramètres du serveur > Rôles',
              body: 'Repère la liste complète des rôles. Le rôle créé à l’invitation du bot porte généralement son nom',
            },
            {
              title: 'Glisse le rôle du bot vers le haut',
              body: 'Place-le au-dessus des rôles de récompense, des rôles réaction, des rôles de niveau et du rôle Quarantaine qu’il doit attribuer ou retirer',
            },
            {
              title: 'Garde les rôles au-dessus sous contrôle',
              body: 'Seul le propriétaire et les rôles d’administration critique doivent rester au-dessus d’un bot de modération. Enregistre les changements avant de quitter la page',
            },
            {
              title: 'Teste avec un rôle inférieur',
              body: 'Si tu es propriétaire du serveur, garde en tête que Discord ne laisse jamais un bot modifier tes propres rôles ni te sanctionner : teste toujours sur un compte membre normal ou un second compte',
            },
          ],
          links: [
            { href: '/blog/ajouter-bot-discord-serveur', label: 'Vérifier les permissions d’un bot dès son ajout' },
          ],
        },
        {
          h2: 'Cas des modérateurs et du rôle staff',
          body: 'Un autre piège courant touche l’équipe de modération : un modérateur utilise une commande du bot pour donner un rôle admin ou un grade supérieur au sien, ou un nouveau rôle staff est créé tout en bas de la liste et ne donne plus aucune autorité sur les membres',
          points: [
            'Règle anti-élévation : un bot bien conçu refuse qu’un modérateur lui fasse attribuer ou retirer un rôle égal ou supérieur au rôle le plus haut de ce modérateur',
            'Création d’un nouveau rôle : chaque rôle créé dans Discord apparaît juste au-dessus de @everyone tout en bas. Pense à le remonter au bon palier tout de suite, sinon il n’a aucune prise hiérarchique',
            'Ordre des grades internes : garde un écart net entre membres, animateurs, modérateurs et administrateurs pour éviter qu’un animateur puisse éditer un rôle modérateur',
          ],
        },
        {
          h2: 'Prévenir ces blocages avec Kotbo',
          body: 'Au lieu de laisser un bouton silencieux échouer devant tes membres, Kotbo contrôle la hiérarchie avant et pendant l’usage sur plusieurs modules',
          items: [
            {
              title: 'Alerte avant publication (Rôles par réaction)',
              body: 'Sur la page Rôles par réaction du dashboard, Kotbo vérifie la hauteur de chaque rôle choisi par rapport au bot et prévient avant même de publier le panneau. Si un rôle remonte plus tard, le propriétaire reçoit au maximum une alerte par heure et par rôle au lieu d’être noyé à chaque clic',
            },
            {
              title: 'Commande /role sécurisée',
              body: 'Les commandes /role add et /role remove bloquent tout rôle géré, tout rôle au-dessus du bot, et tout rôle égal ou supérieur au modérateur qui tape la commande (sauf le propriétaire). Si le rôle contient Administrateur, la validation des admins prend le relais',
            },
            {
              title: 'Audit de hiérarchie (/audit)',
              body: 'La commande /audit signale si le rôle de Kotbo est trop bas dans la liste et indique combien de rôles et de membres restent hors de sa portée',
            },
            {
              title: 'Hiérarchie & rôles staff',
              body: 'Sur le dashboard, le module Hiérarchie & rôles staff (offre Plus) organise tes grades et hiérarchies internes par niveau et les relie à tes rôles Discord',
            },
          ],
          links: [
            { href: '/blog/role-reaction-discord', label: 'Créer des menus de rôles à boutons fiables avec Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'Pourquoi mon bot dit Missing Permissions alors qu’il a Gérer les rôles ?',
          a: 'Presque toujours parce que le rôle qu’il essaie d’attribuer est placé au-dessus ou au même niveau que le rôle le plus haut du bot dans Paramètres du serveur > Rôles. Remonte le rôle du bot au-dessus',
        },
        {
          q: 'Un bot avec Administrateur peut-il donner un rôle placé au-dessus de lui ?',
          a: 'Non. La permission Administrateur contourne les permissions des salons, mais jamais la hiérarchie des rôles Discord. Le rôle du bot doit toujours être au-dessus du rôle ciblé',
        },
        {
          q: 'Pourquoi le bot ne peut pas attribuer le rôle Server Booster ou un rôle d’un autre bot ?',
          a: 'Ce sont des rôles gérés automatiquement par une intégration Discord. Discord interdit à tout utilisateur et à tout bot de les ajouter ou de les retirer à la main',
        },
        {
          q: 'Où placer le rôle d’un bot de modération dans la hiérarchie Discord ?',
          a: 'Place-le juste sous les rôles de fondation ou d’administration réservés aux propriétaires, et au-dessus de tous les rôles de membres, de récompenses, de niveaux et de modérateurs qu’il doit pouvoir gérer ou sanctionner',
        },
      ],
    },
    en: {
      title: 'Discord Role Hierarchy: Fix Bot Role Errors',
      h1: 'Discord role hierarchy: why a bot cannot assign a role and how to fix it',
      description:
        'How Discord role hierarchy works, why bots fail with Missing Permissions when assigning roles, and how to order bot, staff and member roles safely.',
      lead: 'Your bot has the Manage Roles permission, yet it still throws Missing Permissions every time a member clicks a role button or a moderator runs a role command. In almost every case, the problem is not a missing checkbox: the bot’s role sits too low in your server’s role list',
      tldr: 'Discord only lets a bot or moderator assign, remove, or moderate roles sitting strictly below their own highest role. If the target role sits higher, at the same position, or belongs to a managed integration such as Server Booster, Discord blocks the action. Open Server Settings > Roles and drag the bot’s role above the roles it manages',
      sections: [
        {
          h2: 'How Discord role hierarchy works',
          body: 'Under Server Settings > Roles, Discord orders roles vertically from top to bottom, with @everyone anchored at the bottom. Higher position in that stack determines who can manage whom: assigning roles, kicking, banning, timing out, or editing nicknames. It has no effect on who can read or write in channels',
          points: [
            'A role can only act on roles sitting strictly below it: sharing the exact same position fails too',
            'Discord looks only at a member’s or bot’s single highest role, so a moderator with an upper Mod role stays protected even if they also carry lower color roles',
            'Even the Administrator permission does not bypass role hierarchy when a bot assigns roles or moderates members',
          ],
          links: [
            { href: '/en/blog/discord-permissions-explained', label: 'How role hierarchy differs from channel permission priority' },
          ],
        },
        {
          h2: 'Four reasons a bot fails to give a role',
          body: 'When a bot fails to assign or remove a role, one of four checks in Discord’s API is rejecting the request',
          table: {
            caption: 'Why Discord blocks a bot from assigning or removing a role',
            headers: ['Cause', 'Why Discord blocks it', 'How to fix it'],
            rows: [
              ['Target role is above the bot', 'The role sits higher than the bot’s highest role in Server Settings', 'Drag the bot’s role above the target role and save changes'],
              ['Same position conflict', 'Target role must sit strictly below (<), not equal', 'Move the bot’s role at least one slot higher'],
              ['Managed integration role', 'Auto-managed roles (Server Booster, bot roles, Twitch) cannot be granted manually', 'Pick a regular user-created role instead'],
              ['Missing Manage Roles flag', 'Manage Roles is unchecked on the bot’s role, or server 2FA blocks the action', 'Enable Manage Roles on the bot’s role'],
            ],
          },
        },
        {
          h2: 'Fix the role order in four steps',
          body: 'Fixing role hierarchy takes less than a minute inside Discord settings, as long as you watch where newly created roles land',
          steps: [
            {
              title: 'Open Server Settings > Roles',
              body: 'Find the bot’s role in the vertical list (usually named after the bot when you invited it)',
            },
            {
              title: 'Drag the bot role upward',
              body: 'Place it above every reaction role, level reward, color role, and quarantine role the bot needs to grant or remove',
            },
            {
              title: 'Keep top owner roles above it',
              body: 'Leave only your owner or top admin roles above a moderation bot, then save your role order changes',
            },
            {
              title: 'Test on a regular member account',
              body: 'Discord never lets a bot moderate the server owner or touch roles above its own, so always test role commands on a standard member account',
            },
          ],
          links: [
            { href: '/en/blog/how-to-add-a-bot-to-discord-server', label: 'How to review bot permissions cleanly on invite' },
          ],
        },
        {
          h2: 'Moderator limits and staff rank order',
          body: 'Hierarchy mistakes also cause headaches inside staff teams when someone tries to use a bot command to hand out a higher rank or creates a brand-new staff role without moving it up',
          points: [
            'Privilege escalation guard: a well-built role command blocks moderators from assigning or removing any role equal to or higher than their own top role',
            'Brand-new roles start at the bottom: Discord places every newly created role right above @everyone, so move new staff roles into position immediately',
            'Clear rank gaps: keep helpers, moderators, and admins cleanly ordered so lower tiers cannot edit or override higher staff roles',
          ],
        },
        {
          h2: 'Catching hierarchy blocks in Kotbo',
          body: 'Instead of letting members click dead role buttons in silence, Kotbo checks role hierarchy before you publish and while commands run',
          items: [
            {
              title: 'Pre-flight check in Reaction roles',
              body: 'Kotbo’s dashboard checks every button role against the bot’s top role position before publishing. If a role gets moved above Kotbo later, the server owner gets at most one alert per hour per role instead of spam on every click',
            },
            {
              title: 'Safe /role commands',
              body: 'Kotbo’s /role add and /role remove reject managed roles, roles above Kotbo, and roles at or above the moderator running the command (except the server owner). Granting Administrator roles routes through Admin approval',
            },
            {
              title: 'Hierarchy check in /audit',
              body: 'Running /audit warns you when Kotbo’s role sits too low and counts how many roles and members stay out of reach',
            },
            {
              title: 'Staff roles',
              body: 'The Staff roles module (Plus plan) lets you structure internal team hierarchies and keep Discord roles aligned from the dashboard',
            },
          ],
          links: [
            { href: '/en/blog/discord-reaction-roles', label: 'Set up button reaction roles that check hierarchy automatically' },
          ],
        },
      ],
      faq: [
        {
          q: 'Why does Discord say Missing Permissions when the bot has Manage Roles?',
          a: 'Almost always because the role the bot is trying to assign sits above or at the same level as the bot’s highest role in Server Settings > Roles. Drag the bot’s role above it',
        },
        {
          q: 'Can a bot with Administrator assign a role higher than its own?',
          a: 'No. Administrator bypasses channel permissions, not Discord’s role hierarchy. The bot’s highest role must still sit strictly above any role it grants or removes',
        },
        {
          q: 'Why can’t my bot assign the Server Booster role or another bot’s role?',
          a: 'Those are managed integration roles controlled automatically by Discord or another app. Discord prevents bots and humans from assigning them manually',
        },
        {
          q: 'Where should a moderation bot’s role sit in the Discord hierarchy?',
          a: 'Place it directly beneath your server owner or top admin roles, and above all member, reward, level, and lower staff roles you expect the bot to manage or moderate',
        },
      ],
    },
  },
};
