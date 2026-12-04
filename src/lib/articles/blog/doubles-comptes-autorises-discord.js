/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'doubles-comptes-autorises-discord', en: 'are-alt-accounts-allowed-on-discord' },
  date: '2027-01-14',
  author: 'Kotbo',
  modules: ['double_accounts', 'regulation'],
  series: 'alts',
  text: {
    fr: {
      title: 'Doubles comptes autorisés sur Discord ? Règles et CGU',
      h1: 'Les doubles comptes sont-ils autorisés sur Discord ? Ce que disent les CGU et comment l’encadrer',
      description:
        'Avoir un double compte sur Discord est-il autorisé ? Ce que dit Discord (CGU et sélecteur de compte), les cas légitimes et la règle à écrire sur ton serveur.',
      lead: 'Beaucoup de membres pensent qu’avoir deux comptes Discord est interdit, tandis que d’autres abusent de ce flou pour revenir après un bannissement. En réalité, Discord autorise les comptes multiples mais encadre strictement leur usage : voici comment poser une règle claire sur ton serveur',
      tldr: 'Oui, avoir plusieurs comptes Discord est autorisé par les conditions d’utilisation, et Discord propose même un sélecteur de compte intégré. Ce qui est interdit, c’est d’utiliser un alt pour contourner un bannissement, un blocage ou manipuler un événement : ton règlement de serveur doit distinguer les deux cas',
      sections: [
        {
          h2: 'Ce que disent les règles de Discord',
          body: 'Ni les Conditions d’utilisation ni les Règles de la communauté de Discord n’interdisent de posséder plusieurs comptes. L’application de bureau intègre même un sélecteur de compte officiel pour basculer entre jusqu’à cinq comptes sans se déconnecter. En revanche, les Règles de la communauté interdisent formellement le contournement de bannissement et de blocage : créer ou utiliser un second compte pour revenir sur un serveur d’où tu as été banni, ou après une suspension de la plateforme, expose tous tes comptes à une sanction Discord',
        },
        {
          h2: 'Les usages légitimes d’un double compte',
          body: 'Interdire tout double compte sans nuance complique parfois la vie de membres sérieux. Avant de rédiger ta règle, distingue les motifs courants qui ne posent aucun problème',
          items: [
            {
              title: 'Séparer vie pro, études et loisirs',
              body: 'Un membre garde un compte avec son vrai prénom pour des serveurs d’école ou de travail, et un pseudo gaming pour ses communautés',
            },
            {
              title: 'Compte de streaming ou de création',
              body: 'Un créateur sépare son compte public affiché en direct de son compte personnel pour éviter les notifications ou le harcèlement',
            },
            {
              title: 'Tests d’administration et de bots',
              body: 'Un administrateur ou développeur garde un compte secondaire sans rôle pour vérifier les permissions d’un nouveau salon',
            },
            {
              title: 'Perte d’accès à un ancien compte',
              body: 'Un membre qui a perdu son téléphone 2FA ou son adresse e-mail crée un nouveau compte et prévient le staff dès son arrivée',
            },
          ],
        },
        {
          h2: 'Trois règles possibles sur ton serveur',
          body: 'Chaque communauté peut fixer ses propres règles tant qu’elles respectent celles de Discord. Choisis un cadre adapté à la taille et aux risques de ton serveur',
          table: {
            caption: 'Comparatif des trois politiques possibles sur les doubles comptes',
            headers: ['Politique du serveur', 'Fonctionnement', 'Adapté à'],
            rows: [
              ['Autorisé sur déclaration', 'Le membre déclare son alt au staff dès l’arrivée ; giveaways et votes restent limités à un compte', 'Grandes communautés, serveurs gaming et créateurs'],
              ['Toléré pour le staff / tests', 'Seuls les cas justifiés en ticket sont acceptés, le reste est refusé', 'Serveurs avec économie, classements ou tournois'],
              ['Strictement interdit', 'Un seul compte autorisé par personne ; tout alt non déclaré est exclu', 'Petits serveurs privés ou communautés à fort risque de raid'],
            ],
          },
        },
        {
          h2: 'Modèle d’article à copier dans ton règlement',
          body: 'Une règle efficace tient en trois points : ce qui est toléré, comment le déclarer et ce qui est sanctionné. Copie et adapte cet article dans ton salon règlement ou dans le module Règlement de Kotbo',
          steps: [
            {
              title: 'Titre de l’article : Doubles comptes',
              body: '« Un seul compte par personne est autorisé pour participer aux giveaways, sondages, événements et systèmes de récompenses »',
            },
            {
              title: 'Clause de déclaration',
              body: '« Si tu utilises un compte secondaire pour des raisons légitimes (travail, stream, perte d’accès à l’ancien compte), déclare-le dès ton arrivée via /dc report ou en ouvrant un ticket staff »',
            },
            {
              title: 'Sanction en cas de contournement',
              body: '« Tout double compte utilisé pour contourner un warn, une exclusion ou un bannissement entraîne le bannissement immédiat de l’ensemble des comptes concernés et un signalement pour contournement de ban »',
            },
          ],
          links: [
            { href: '/blog/reglement-serveur-discord', label: 'Publier ton règlement en articles avec Kotbo' },
          ],
        },
        {
          h2: 'Déclarer et encadrer les alts avec Kotbo',
          body: 'Dans Kotbo, les modules Règlement et Doubles comptes sont gratuits et fonctionnent ensemble. Un membre honnête peut déclarer lui-même son compte principal avec /dc report : la demande arrive dans le salon de logs configuré avec deux boutons pour que ton staff valide ou refuse. Une fois les comptes liés, Kotbo regroupe les comptes liés sur la même fiche membre, synchronise les sanctions sur tous les comptes du lien et associe les rapports de sanction à l’article exact de ton règlement',
          commands: [
            { name: '/dc report principal:@compte_principal', body: 'Envoie une déclaration de double compte au staff (à exécuter depuis le compte secondaire)' },
            { name: '/dc link compte1:@compte1 compte2:@compte2 raison:<motif>', body: 'Relie officiellement deux comptes côté modération après vérification' },
            { name: '/dc unlink compte1:@compte1 compte2:@compte2', body: 'Supprime le lien entre deux comptes en cas d’erreur ou de changement' },
          ],
          links: [
            { href: '/blog/ban-ip-discord', label: 'Comprendre ce que bloque vraiment un ban Discord' },
            { href: '/blog/detecter-doubles-comptes-discord', label: 'Détecter les doubles comptes non déclarés sur ton serveur' },
          ],
        },
      ],
      faq: [
        {
          q: 'Avoir un double compte sur Discord est-il contraire aux CGU ?',
          a: 'Non. Discord autorise la création de plusieurs comptes et propose même un sélecteur de compte intégré. Ce qui viole les règles de Discord, c’est d’utiliser un autre compte pour contourner un bannissement ou harceler',
        },
        {
          q: 'Un serveur Discord a-t-il le droit d’interdire les doubles comptes ?',
          a: 'Oui. Chaque serveur fixe son propre règlement tant qu’il respecte les Conditions d’utilisation de Discord. Un serveur peut donc exiger un seul compte par membre ou imposer de déclarer tout compte secondaire',
        },
        {
          q: 'Comment un membre peut-il déclarer honnêtement son alt au staff ?',
          a: 'Via un ticket support, ou directement avec la commande /dc report de Kotbo en indiquant son compte principal : le staff reçoit la demande avec des boutons de validation dans le salon de logs',
        },
        {
          q: 'Faut-il bannir un membre qui a deux comptes sans intention de nuire ?',
          a: 'Mieux vaut lui demander d’expliquer la situation et de choisir un compte principal, ou de lier les deux comptes si ton règlement l’accepte. Réserve le ban au contournement de sanction et à la triche',
        },
      ],
    },
    en: {
      title: 'Are Alt Accounts Allowed on Discord? Rules & Server Policy',
      h1: 'Are alt accounts allowed on Discord? What Discord’s rules say and how to write yours',
      description:
        'Are alt accounts allowed on Discord? Learn what Discord’s Terms and Guidelines allow, legitimate alt use cases and a clear rule template for your server.',
      lead: 'Plenty of members assume owning two Discord accounts breaks the rules, while others use that grey area to sneak back after a ban. Discord actually allows multiple accounts, though it draws a hard line on how you use them',
      tldr: 'Yes, owning alt accounts is allowed by Discord, which even ships a built-in Account Switcher. What breaks Discord’s Community Guidelines is using an alt to evade a server or platform ban, bypass blocks or rig events: your server rules should spell out that difference clearly',
      sections: [
        {
          h2: 'What Discord’s official rules allow',
          body: 'Discord’s Terms of Service and Community Guidelines do not forbid owning multiple accounts. The desktop client even includes an Account Switcher supporting up to five accounts at once. However, Discord’s Community Guidelines strictly ban ban evasion and block evasion: creating or using another account to rejoin a server you were banned from, or to dodge a platform suspension, puts every associated account at risk of action from Discord Trust & Safety',
        },
        {
          h2: 'Legitimate reasons people use an alt',
          body: 'A blanket ban on every alt often catches helpful regulars who have valid reasons to keep two accounts. Before writing your server policy, keep these common cases in mind',
          items: [
            {
              title: 'Separating work, school and gaming',
              body: 'A member keeps a real-name account for university or client servers and a gaming alias for public communities',
            },
            {
              title: 'Streaming or content creation',
              body: 'Streamers separate a public broadcast account from a personal account to avoid pings and leaked details live on air',
            },
            {
              title: 'Testing server permissions and bots',
              body: 'Server admins keep an unprivileged alt around to check what a brand-new member sees in gated channels',
            },
            {
              title: 'Lost access to an old account',
              body: 'Someone locked out of an old 2FA phone or email makes a fresh account and tells staff right away',
            },
          ],
        },
        {
          h2: 'Three server policies you can pick',
          body: 'Every community can set stricter rules than Discord’s baseline as long as they stay fair and clear. Pick the option that matches your server’s size and risk profile',
          table: {
            caption: 'Comparison of server policies on Discord alt accounts',
            headers: ['Server policy', 'How it works', 'Best fit for'],
            rows: [
              ['Allowed if declared', 'Members declare their alt to staff on join; giveaways and polls allow one entry per person', 'Large communities, gaming hubs and creator servers'],
              ['Allowed only for staff / testing', 'Only exceptions approved via ticket are kept; undeclared alts are removed', 'Servers with economies, leaderboards or tournaments'],
              ['Strictly one account', 'One account per person with no exceptions; any second account is removed', 'Small private servers or high-raid targets'],
            ],
          },
        },
        {
          h2: 'Copyable rule template for your server',
          body: 'A solid alt rule covers three lines: what is fine, how to declare it and what triggers a ban. Copy and adapt this template into your rules channel or Kotbo’s Rules module',
          steps: [
            {
              title: 'Rule title: Alt accounts',
              body: '“Only one account per person may enter giveaways, server polls, ranked events or economy rewards”',
            },
            {
              title: 'Self-declaration clause',
              body: '“If you need a secondary account for a valid reason (work, streaming, or a lost main account), declare it on arrival using /dc report or by opening a staff ticket”',
            },
            {
              title: 'Ban evasion clause',
              body: '“Using an alt account to evade a timeout, kick or ban will result in an immediate ban across all linked accounts and a ban evasion report”',
            },
          ],
          links: [
            { href: '/en/blog/discord-server-rules-bot', label: 'Write and publish numbered rules with Kotbo' },
          ],
        },
        {
          h2: 'Handling declared alts with Kotbo',
          body: 'Kotbo’s Rules and Alt accounts modules are both free and connect directly. An honest member can declare their own main account using /dc report, sending a pending request with Validate and Reject buttons to your configured log channel. Once linked, Kotbo syncs future sanctions across the linked accounts and lets mods cite the exact rule article in sanction reports',
          commands: [
            { name: '/dc report main:@main_account', body: 'Lets a member self-declare their main account to staff from their alt' },
            { name: '/dc link account1:@first account2:@second reason:<note>', body: 'Officially links two accounts after staff review' },
            { name: '/dc unlink account1:@first account2:@second', body: 'Removes a link if accounts were tied by mistake' },
          ],
          links: [
            { href: '/en/blog/does-discord-ip-ban', label: 'What a Discord ban actually blocks on a server' },
            { href: '/en/blog/detect-discord-alt-accounts', label: 'How to detect undeclared alt accounts on your server' },
          ],
        },
      ],
      faq: [
        {
          q: 'Are alt accounts against Discord Terms of Service?',
          a: 'No. Discord allows multiple accounts and even built an official Account Switcher into the desktop app. Using an alt to evade a ban or harass people is what violates Discord’s Community Guidelines',
        },
        {
          q: 'Can a Discord server ban alt accounts in its own rules?',
          a: 'Yes. Individual servers can set stricter community rules, such as allowing only one account per person or requiring members to declare any secondary account to staff',
        },
        {
          q: 'How should a member declare an alt account on a server?',
          a: 'They can open a support ticket or run Kotbo’s /dc report command naming their main account, which notifies staff in the log channel to approve or reject the link',
        },
        {
          q: 'Should moderators ban someone just for having two accounts?',
          a: 'If there is no ban evasion or cheating, asking them to pick one account or declare the alt works better than an instant ban. Reserve immediate bans for ban evasion and abuse',
        },
      ],
    },
  },
};
