/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'idees-roles-discord', en: 'discord-role-ideas' },
  date: '2027-01-31',
  author: 'Kotbo',
  modules: ['reaction_roles'],
  series: 'discord',
  text: {
    fr: {
      title: 'Idées de rôles Discord utiles (sans noyer le serveur)',
      h1: 'Idées de rôles Discord utiles pour organiser ton serveur sans excès',
      description:
        'Idées de rôles Discord classées par usage : staff, accès, notifications, couleurs, jeux et niveaux, avec les règles de couleur et de hiérarchie à suivre.',
      lead: 'Discord autorise jusqu’à 250 rôles par serveur, et pourtant beaucoup de serveurs deviennent illisibles dès qu’ils en dépassent trente. Entre les grades décoratifs que personne ne comprend et les rôles de ping inutilisés, les membres se perdent et le staff se trompe dans les permissions. Voici les catégories qui servent vraiment',
      tldr: 'Un serveur Discord lisible repose sur cinq familles de rôles : accès et modération, équipe staff, pings choisis par les membres, profil ou jeux, et récompenses d’activité. Garde la couleur sur les seuls rôles que tu veux voir ressortir dans la liste, et distribue les rôles optionnels via l’Onboarding ou des boutons Kotbo',
      sections: [
        {
          h2: 'Les 5 familles de rôles qui servent',
          body: 'Avant de créer un rôle, demande-toi ce qu’il change concrètement : une permission, une mention ou une info utile sur le profil. Si la réponse est non, tu n’en as pas besoin',
          table: {
            caption: 'Exemples concrets de rôles Discord par famille',
            headers: ['Famille', 'Exemples de rôles', 'Couleur', 'Attribution'],
            rows: [
              ['Staff', 'Admin, Modérateur, Helper', 'Distincte en haut', 'Manuelle ou page Rôles du staff (offre Plus)'],
              ['Accès et sécurité', 'Vérifié, Nouveau, En quarantaine', 'Par défaut', 'Bouton règlement, captcha ou sanction'],
              ['Notifications', 'Annonces, Giveaways, Événements, Bump', 'Par défaut', 'Panneau de boutons (mode Plusieurs)'],
              ['Profil et jeux', 'Pronoms, Région, Jeux favoris, Couleurs', 'Selon le choix', 'Onboarding Discord ou panneau de boutons'],
              ['Progression', 'Niveau 5, 15, 30, Booster, Tag serveur', 'Subtile ou graduelle', 'Automatique (niveaux Kotbo ou profil)'],
            ],
          },
          links: [
            { href: '/blog/hierarchie-roles-discord', label: 'Comprendre la hiérarchie et l’ordre des rôles Discord' },
          ],
        },
        {
          h2: 'Rôles de staff et d’accès',
          body: 'Ces rôles protègent le serveur et définissent qui voit quoi. Moins il y en a, plus il est facile d’auditer les permissions chaque mois',
          points: [
            'Deux à quatre grades staff suffisent souvent : Fondateur ou Admin, Modérateur, et Helper ou Animateur sans droit de bannir',
            'Un rôle Vérifié ou Membre ouvre les salons publics après le captcha ou l’acceptation du règlement',
            'Un rôle Quarantaine ou Muet isole un compte suspect sans le bannir tout de suite',
            'Un rôle dédié par bot, sans cocher Administrateur quand des permissions précises suffisent',
          ],
          links: [
            { href: '/outils/permissions-discord', label: 'Calculer les permissions d’un rôle Discord' },
          ],
        },
        {
          h2: 'Rôles de ping pour éviter @everyone',
          body: 'Mentionner tout le serveur pour chaque live ou chaque sondage pousse les membres à couper les notifications. Donne-leur plutôt des rôles ciblés qu’ils activent eux-mêmes',
          items: [
            { title: 'Annonces et patch notes', body: 'Pour les infos importantes du serveur ou du jeu sans déranger ceux qui ne passent que pour discuter' },
            { title: 'Giveaways et événements', body: 'Prévient uniquement les personnes qui veulent participer aux tirages, tournois ou soirées vocales' },
            { title: 'Partenariats et bumps', body: 'Sépare les alertes de rappel de bump ou de nouveaux partenariats du flux principal' },
            { title: 'Alertes créateur', body: 'Un rôle par format ou chaîne quand tu diffuses des notifications Twitch ou YouTube' },
          ],
        },
        {
          h2: 'Couleurs, jeux, pronoms et niveaux',
          body: 'Les rôles de personnalisation donnent du relief aux profils, à condition de rester optionnels et bien rangés sous les rôles de modération',
          points: [
            'Couleurs : limite-toi à 6 ou 10 nuances lisibles sur fond sombre et fond clair, en mode exclusif pour qu’un membre n’en porte qu’une seule',
            'Pronoms et langues : utiles dès que la communauté dépasse le cercle d’amis ou accueille plusieurs pays',
            'Jeux et plateformes : servent surtout à trouver des coéquipiers via une mention ou à ouvrir des salons cachés',
            'Niveaux et fidélité : 4 à 6 paliers suffisent pour marquer l’ancienneté sans empiler vingt couleurs différentes',
          ],
        },
        {
          h2: 'Comment Discord affiche les couleurs',
          body: 'Sur Discord, un membre prend toujours la couleur du rôle le plus haut dans la liste qui possède une couleur définie. Tous les rôles réglés sur « Par défaut » restent transparents : laisse donc les rôles de ping, de pronoms et d’accès sans couleur pour qu’ils n’écrasent ni les grades staff ni les couleurs choisies par le membre. Si tu veux que les couleurs cosmétiques priment sur les paliers de niveau, place les rôles de couleur au-dessus des rôles de niveau dans Paramètres du serveur',
        },
        {
          h2: 'Distribuer ces rôles avec Kotbo',
          body: 'Une fois tes rôles créés sur Discord, évite à ton staff de tout distribuer à la main. Kotbo regroupe les panneaux à boutons et les attributions automatiques au même endroit',
          steps: [
            { title: 'Panneaux de rôles par réaction', body: 'Sur dash.kotbo.fr, page Rôles par réaction, crée un panneau en partant d’un modèle prêt (Couleurs, Pronoms, Notifications) ou d’une page vierge' },
            { title: 'Choisis le mode de clic', body: 'Utilise Plusieurs (bascule) pour les notifications, Un seul (exclusif) pour les couleurs ou équipes, et Plusieurs, pour de bon si le rôle ne doit pas être retiré' },
            { title: 'Active les rôles automatiques', body: 'Dans Bienvenue et départs, onglet Rôles automatiques, donne un rôle dès l’arrivée ou quand un membre affiche le tag du serveur' },
            { title: 'Gère les ajouts en lot par commande', body: 'Le staff garde /role add et /role remove pour donner ou retirer un rôle à plusieurs membres mentionnés d’un coup (jusqu’à 20 mentions)' },
          ],
          links: [
            { href: '/blog/role-reaction-discord', label: 'Guide complet des rôles par boutons Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'Combien de rôles faut-il créer sur un serveur Discord ?',
          a: 'Entre 15 et 35 rôles suffisent pour la majorité des serveurs. Au-delà, la liste des rôles devient difficile à maintenir même si Discord en accepte jusqu’à 250',
        },
        {
          q: 'Quels rôles afficher séparément dans la liste des membres ?',
          a: 'N’active l’affichage séparé que pour les rôles repères : staff, modérateurs, boosters ou rôles d’équipes. Trop de groupes cassent la lecture de la colonne de droite',
        },
        {
          q: 'Comment faire pour qu’un rôle de ping ne change pas la couleur du pseudo ?',
          a: 'Laisse la couleur du rôle de ping sur « Par défaut ». Discord garde ainsi la couleur d’un rôle coloré placé en dessous ou au-dessus dans la liste',
        },
        {
          q: 'Comment empêcher un membre de prendre plusieurs rôles de couleur ?',
          a: 'Dans Kotbo, crée un panneau de rôles par réaction et règle le mode sur Un seul (exclusif) : cliquer sur une nouvelle couleur retire l’ancienne automatiquement',
        },
        {
          q: 'Peut-on lier des rôles aux niveaux sans payer ?',
          a: 'Oui. Le module Leveling & XP de Kotbo inclut les rôles de récompense par palier gratuitement dans l’offre de base',
        },
      ],
    },
    en: {
      title: 'Discord Role Ideas That Keep Your Server Clean',
      h1: 'Useful Discord role ideas: organize your server without role bloat',
      description:
        'Practical Discord role ideas for staff, access, ping notifications, colors, games and levels, plus color priority rules and button role setup.',
      lead: 'Discord lets a server hold up to 250 roles, yet many communities become messy past thirty. Decorative ranks nobody understands and dead ping roles clutter profiles and make permissions harder to audit. These role groups earn their spot on your server',
      tldr: 'A tidy Discord server sticks to five role groups: access and safety, staff, opt-in notification pings, profile or game tags, and activity rewards. Keep colors only on roles meant to stand out, and hand out self-serve roles through Onboarding or Kotbo button panels',
      sections: [
        {
          h2: 'Five role groups that earn their place',
          body: 'Before adding a role, check what it actually changes: a permission, a ping target or useful profile context. If it does none of those, skip it',
          table: {
            caption: 'Practical Discord role blueprint by category',
            headers: ['Category', 'Example roles', 'Color setting', 'How it is given'],
            rows: [
              ['Staff', 'Admin, Moderator, Helper', 'Distinct, near top', 'Manual or Staff roles page (Plus plan)'],
              ['Access & safety', 'Verified, Newcomer, Jail', 'Default (transparent)', 'Rules button, captcha or sanction'],
              ['Notification pings', 'Announcements, Giveaways, Events, Bump', 'Default (transparent)', 'Button role panel (Several / toggle mode)'],
              ['Profile & games', 'Pronouns, Region, Platforms, Colors', 'Optional / Color set', 'Discord Onboarding or button panel'],
              ['Activity & perks', 'Level 5, 15, 30, Booster, Server Tag', 'Subtle or tiered', 'Automatic (Kotbo levels or profile)'],
            ],
          },
          links: [
            { href: '/en/blog/discord-role-hierarchy', label: 'How Discord role hierarchy and priority work' },
          ],
        },
        {
          h2: 'Staff and server access roles',
          body: 'These roles control safety and channel visibility. Keeping the list short makes monthly permission reviews much faster',
          points: [
            'Two to four staff tiers work for most teams: Admin, Moderator and a Helper or Event Host role without ban power',
            'A Verified or Member role opens public chats after captcha or rule acceptance',
            'A Jail or Quarantine role holds suspicious accounts without banning them immediately',
            'Separate bot roles scoped to what each bot needs rather than checking Administrator',
          ],
          links: [
            { href: '/en/tools/discord-permissions-calculator', label: 'Check Discord role permissions with our calculator' },
          ],
        },
        {
          h2: 'Opt-in ping roles instead of @everyone',
          body: 'Pinging @everyone for every stream or poll trains members to mute your whole server. Give people opt-in roles so notifications hit only those who asked',
          items: [
            { title: 'Announcements and updates', body: 'For major server news or patch notes without waking up members who only drop by for casual chat' },
            { title: 'Giveaways and events', body: 'Ping entrants for prize draws, tournaments or community game nights' },
            { title: 'Bumps and partnerships', body: 'Keep Disboard bump reminders or partner posts limited to helpers who want them' },
            { title: 'Creator go-live alerts', body: 'Separate Twitch or YouTube ping roles if you cover several hosts or topics' },
          ],
        },
        {
          h2: 'Color, game, pronoun and level roles',
          body: 'Self-assignable and progression roles add personality to the member list, as long as you cap how many exist and keep them below staff roles',
          points: [
            'Name colors: pick 6 to 10 readable shades that work in both dark and light themes, and make them mutually exclusive',
            'Pronouns and languages: helpful once your server grows past close friends or bridges regions',
            'Games and platforms: great for LFG pings or opening game-specific channels',
            'Level milestones: 4 to 6 spaced rewards mark active regulars better than twenty tiny steps',
          ],
        },
        {
          h2: 'How Discord picks displayed role colors',
          body: 'A member’s name always takes the color of the highest role in their stack that has a color set. Any role left on Default stays transparent. Leave ping, pronoun and access roles on Default so they never override staff colors or chosen name colors. If members should be able to pick a custom color over their level role, drag the color roles above the level roles in Server Settings',
        },
        {
          h2: 'Handing out roles with Kotbo',
          body: 'Once your roles exist in Discord, stop assigning self-serve roles by hand. Kotbo handles button panels, profile autoroles and batch staff commands in one dashboard',
          steps: [
            { title: 'Start a Reaction roles panel', body: 'In dash.kotbo.fr under Reaction roles, start from a built-in template (Colors, Pronouns, Notifications) or build a blank panel' },
            { title: 'Choose the click behavior', body: 'Use Several (toggle) for pings, Just one (exclusive) for colors or teams, and Several, for good when a choice should stick' },
            { title: 'Set profile autoroles', body: 'Under Welcome & goodbye in the Auto roles tab, assign a join role or reward members wearing your official server tag' },
            { title: 'Bulk update with slash commands', body: 'Staff can run /role add or /role remove to update up to 20 mentioned members at once' },
          ],
          links: [
            { href: '/en/blog/discord-reaction-roles', label: 'Build Discord button reaction roles with Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'How many roles should a Discord server have?',
          a: 'Between 15 and 35 roles covers almost every community cleanly. Even though Discord allows 250 roles, long stacks slow down moderation and confuse members',
        },
        {
          q: 'Which roles should display separately on the member list?',
          a: 'Hoist only anchor groups such as staff tiers, server boosters or main teams. Hoisting dozens of small roles breaks up the right sidebar',
        },
        {
          q: 'How do I stop a ping role from changing someone’s name color?',
          a: 'Leave the ping role’s color set to Default. Discord keeps the color from the member’s highest colored role instead',
        },
        {
          q: 'How do I let members pick only one color role at a time?',
          a: 'In Kotbo’s Reaction roles page, set the panel mode to Just one (exclusive). Clicking a new color automatically removes the previous one in that panel',
        },
        {
          q: 'Are level reward roles free in Kotbo?',
          a: 'Yes. Kotbo’s Leveling & XP module includes unlimited level role rewards on the free plan',
        },
      ],
    },
  },
};
