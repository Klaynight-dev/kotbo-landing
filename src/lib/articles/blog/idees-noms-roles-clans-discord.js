/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'idees-noms-roles-clans-discord', en: 'discord-clan-names-and-roles' },
  date: '2027-04-07',
  author: 'Kotbo',
  modules: ['clans', 'reaction_roles'],
  series: 'community',
  text: {
    fr: {
      title: 'Noms et rôles de clans Discord : modèles et permissions',
      h1: 'Idées de noms, rôles et QG pour tes clans sur Discord',
      description:
        'Exemples de noms de clans Discord par thème, structure de rôles, permissions exactes des salons QG privés et configuration rapide avec Kotbo.',
      lead: 'Un système de clans fonctionne mieux quand chaque équipe a une identité nette dès le premier regard : un nom court, une couleur lisible et un QG vraiment privé. Voici des thèmes prêts à copier et les permissions exactes pour éviter qu’un clan lise le salon d’un autre',
      tldr: 'Limite-toi à trois ou quatre clans avec des noms courts et des couleurs contrastées sur thème sombre comme clair. Crée un rôle, une catégorie et un salon QG privé par clan, puis laisse Kotbo retirer automatiquement l’ancien rôle si un membre change de camp',
      sections: [
        {
          h2: 'Exemples de noms de clans par thème',
          body: 'Évite les noms de vingt-cinq caractères qui coupent dans la liste des membres. Trois mots courts ou un mot fort par équipe suffisent',
          table: {
            caption: 'Idées de quatuors de clans Discord prêts à copier',
            headers: ['Thème du serveur', 'Clan 1', 'Clan 2', 'Clan 3', 'Clan 4'],
            rows: [
              ['Gaming / Compétitif', 'Vanguard', 'Phantom', 'Apex', 'Sentinel'],
              ['RPG / Médiéval', 'Ordre du Fer', 'Guilde d’Ombre', 'Crocs d’Or', 'Veilleurs'],
              ['Communauté / Chill', 'Nord', 'Sud', 'Est', 'Ouest'],
              ['Tech / Dev', 'Kernel', 'Daemon', 'Lambda', 'Socket'],
            ],
          },
        },
        {
          h2: 'Régler les rôles sans casser la hiérarchie',
          body: 'Sur Discord, la position d’un rôle compte autant que son nom. Place tous tes rôles de clans sous le rôle du bot Kotbo pour qu’il puisse les attribuer et les retirer automatiquement',
          points: [
            'Crée un rôle par clan, sans aucune permission de modération : un rôle de clan sert uniquement à identifier et ouvrir le QG',
            'Optionnel : ajoute un rôle Chef de clan juste au-dessus des rôles de clans, que Kotbo attribue au meilleur contributeur en fin de saison',
            'Si tu utilises des rôles couleur, place les rôles de clans au-dessus ou désactive leur couleur pour ne pas écraser le choix du membre',
          ],
          links: [
            { href: '/blog/hierarchie-roles-discord', label: 'Comprendre la hiérarchie des rôles Discord' },
            { href: '/outils/permissions-discord', label: 'Calculateur gratuit de permissions Discord' },
          ],
        },
        {
          h2: 'Permissions exactes d’un salon QG privé',
          body: 'Pour que la catégorie ou le salon QG d’un clan soit isolé tout en gardant le titre [CHAMPION] visible en fin de saison, applique ce réglage sur chaque catégorie QG',
          steps: [
            { title: 'Bloque @everyone sur la catégorie', body: 'Dans les permissions de la catégorie du clan, refuse Voir le salon à @everyone' },
            { title: 'Autorise le rôle du clan', body: 'Ajoute le rôle du clan et autorise Voir le salon, Envoyer des messages et Lire l’historique des messages' },
            { title: 'Autorise le bot et le staff', body: 'Ajoute ton rôle Modérateur et le rôle de Kotbo avec Voir le salon et Gérer les salons si tu veux le tag [CHAMPION] automatique' },
          ],
        },
        {
          h2: 'Éviter les doubles rôles et les oublis',
          body: 'Si tu donnais déjà des rôles d’équipe à la main avant d’installer Kotbo, certains membres portent peut-être deux clans à la fois. Kotbo corrige ça en une commande et bloque les doublons par la suite',
          commands: [
            { name: '/clan dedupe', body: 'Nettoie les membres qui possèdent plusieurs rôles de clan en ne gardant qu’un seul clan' },
            { name: '/clan distribute', body: 'Attribue un clan au hasard à tous les membres qui n’en ont pas encore' },
            { name: '/clan list', body: 'Vérifie l’effectif exact de chaque clan après la configuration' },
          ],
          links: [
            { href: '/blog/systeme-clan-discord', label: 'Installer et configurer le module Clans de Kotbo' },
          ],
        },
        {
          h2: 'Laisser choisir ou répartir à l’arrivée',
          body: 'Deux approches fonctionnent selon l’objectif du serveur : un panneau de rôles par boutons pour laisser les membres choisir leur bannière à l’entrée, ou l’attribution automatique dans Kotbo qui place chaque nouvel arrivant dans le clan le moins peuplé pour garder les effectifs égaux',
        },
      ],
      faq: [
        {
          q: 'Un salon QG doit-il être dans sa propre catégorie sur Discord ?',
          a: 'Ce n’est pas obligatoire pour la confidentialité, mais c’est utile avec Kotbo si tu veux que le nom de la catégorie affiche automatiquement le trophée [CHAMPION] du vainqueur',
        },
        {
          q: 'Pourquoi le bot ne parvient-il pas à donner un rôle de clan ?',
          a: 'Le rôle du bot Kotbo doit être placé au-dessus de tous les rôles de clans dans Paramètres du serveur → Rôles',
        },
        {
          q: 'Faut-il donner des permissions spéciales aux rôles de clans ?',
          a: 'Non. Laisse leurs permissions globales vides et ouvre l’accès uniquement via les surcharges du salon ou de la catégorie QG',
        },
        {
          q: 'Combien de rôles de clans créer au maximum ?',
          a: 'Trois ou quatre suffisent sur la grande majorité des serveurs. Au-delà, chaque QG manque de monde pour rester actif',
        },
      ],
    },
    en: {
      title: 'Discord Clan Names, Roles & Private HQ Setup',
      h1: 'Discord clan name ideas, role setup and private HQ permissions',
      description:
        'Copy-ready Discord clan name themes, role hierarchy rules, exact private HQ channel permissions and duplicate cleanup with Kotbo.',
      lead: 'A clan system feels cohesive when every team has a crisp name, a readable color and a truly private HQ channel. Here are ready-to-use name sets along with the exact role hierarchy and channel permissions so rival teams stay out of each other’s HQ',
      tldr: 'Stick to three or four clans with short names and high-contrast colors. Give each clan one zero-permission role plus one private HQ category, place Kotbo’s role above them all, and run /clan dedupe to clean up any existing overlaps',
      sections: [
        {
          h2: 'Copy-ready Discord clan name themes',
          body: 'Keep clan names short so they do not truncate in the member list or leaderboard embeds. Pick one theme that fits your server',
          table: {
            caption: 'Four-clan name sets for Discord servers',
            headers: ['Server theme', 'Clan 1', 'Clan 2', 'Clan 3', 'Clan 4'],
            rows: [
              ['Gaming / Esports', 'Vanguard', 'Phantom', 'Apex', 'Sentinel'],
              ['RPG / Fantasy', 'Iron Order', 'Shadow Guild', 'Dawnwatch', 'Crimson Fang'],
              ['General Community', 'North', 'South', 'East', 'West'],
              ['Developer / Tech', 'Kernel', 'Daemon', 'Lambda', 'Socket'],
            ],
          },
        },
        {
          h2: 'Role hierarchy without permission leaks',
          body: 'Where a role sits in Server Settings matters as much as its permissions. Keep Kotbo’s role above every clan role so automatic assignment and season cleanup never fail',
          points: [
            'Give each clan role zero global server permissions: it only acts as a team badge and HQ key',
            'Optional: add one Clan Leader role above the clan roles if Kotbo awards it to the season’s top contributor',
            'If you already run color roles, decide whether clan colors sit above or stay transparent so members keep their chosen name color',
          ],
          links: [
            { href: '/en/blog/discord-role-hierarchy', label: 'How Discord role hierarchy works' },
            { href: '/en/tools/discord-permissions-calculator', label: 'Free Discord permissions calculator' },
          ],
        },
        {
          h2: 'Exact private HQ channel permissions',
          body: 'Putting each clan HQ inside its own category isolates chat and lets Kotbo add the [CHAMPION] trophy prefix to the winning category at season end',
          steps: [
            { title: 'Deny @everyone on the category', body: 'In the clan category permissions, set View Channel to denied for @everyone' },
            { title: 'Allow the matching clan role', body: 'Add the clan role and allow View Channel, Send Messages and Read Message History' },
            { title: 'Allow moderators and Kotbo', body: 'Grant View Channel (and Manage Channels for Kotbo if you enable automatic [CHAMPION] category titles)' },
          ],
        },
        {
          h2: 'Fixing duplicate clan roles in one command',
          body: 'If members previously picked team roles manually, someone may still hold two clan roles at once. Kotbo enforces one clan per member and cleans up leftovers',
          commands: [
            { name: '/clan dedupe', body: 'Removes extra clan roles from members who hold more than one' },
            { name: '/clan distribute', body: 'Assigns every clanless member to a random clan to balance rosters' },
            { name: '/clan list', body: 'Shows all clans and their exact member counts' },
          ],
          links: [
            { href: '/en/blog/discord-clan-bot', label: 'Full Discord clan bot setup guide' },
          ],
        },
        {
          h2: 'Self-pick roles vs automatic assignment',
          body: 'Letting members pick their clan with button roles works well for lore-heavy servers, while Kotbo’s auto-assign on join puts each newcomer in the smallest clan so teams stay even from day one',
        },
      ],
      faq: [
        {
          q: 'Does each Discord clan HQ need its own category?',
          a: 'Not strictly for privacy, but placing each HQ in its own category lets Kotbo automatically tag the winning clan’s category with [CHAMPION] at the end of a season',
        },
        {
          q: 'Why can’t my bot assign or remove a clan role?',
          a: 'Open Server Settings → Roles and drag the bot’s role above every clan role in the list',
        },
        {
          q: 'Should Discord clan roles have special permissions?',
          a: 'No. Leave global permissions blank on clan roles and grant access strictly through the private HQ category or channel overrides',
        },
        {
          q: 'How many clans should I create on Discord?',
          a: 'Three or four clans is the sweet spot for most servers. Too many clans leave private HQ channels empty',
        },
      ],
    },
  },
};
