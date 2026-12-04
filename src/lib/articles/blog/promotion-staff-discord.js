/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'promotion-staff-discord', en: 'discord-staff-promotion' },
  date: '2027-03-12',
  author: 'Kotbo',
  modules: ['staff_roles'],
  series: 'staff',
  text: {
    fr: {
      title: 'Promotion staff Discord : critères et grades',
      h1: 'Promotions staff sur Discord : critères clairs, organigramme visible et grades à jour',
      description:
        'Organiser la montée en grade de ton staff Discord : critères objectifs, hiérarchie par pôles, organigramme interactif et liste Discord à jour.',
      lead: 'Promouvoir un modérateur à l’ancienneté ou au feeling crée vite des jalousies dans l’équipe : ceux qui gèrent les tickets de l’ombre se sentent oubliés pendant que les plus bavards montent. Poser des critères écrits et un organigramme lisible règle le problème avant les tensions',
      tldr: 'Pour des promotions staff justes sur Discord : publie les conditions de passage entre grades, croise bilans d’activité et qualité des décisions plutôt que le volume de messages, et garde un organigramme à jour. Le module Hiérarchie & rôles staff de Kotbo (offre Plus) organise tes pôles, synchronise les rôles Discord à chaque promotion, gère les habilitations par niveau et maintient un panneau d’équipe à jour dans Discord',
      sections: [
        {
          h2: 'Éviter les promotions au mérite flou',
          body: 'Quand personne ne sait pourquoi un modérateur passe responsable, l’équipe suppose que le choix vient d’une affinité personnelle. Un cadre visible protège autant les managers que les modérateurs',
          points: [
            'Le volume de messages ou de sanctions seul pousse au zèle inutile et avantage ceux qui ont le plus de temps libre',
            'L’ancienneté brute récompense parfois un compte qui reste connecté sans plus s’impliquer depuis six mois',
            'Sans séparation par pôle, un excellent animateur finit promu modérateur senior alors qu’il n’aime pas gérer les conflits',
            'Des rôles Discord déplacés à la main créent des décalages entre l’organigramme annoncé et les permissions réelles',
          ],
          links: [
            { href: '/blog/roles-staff-discord-liste', label: 'Définir une liste claire de rôles et de permissions staff' },
          ],
        },
        {
          h2: 'Ce que Discord gère sans bot',
          body: 'Discord gère uniquement la pile verticale des rôles, sans aucune notion de pôle, de critère ou d’organigramme',
          items: [
            {
              title: 'Hiérarchie verticale Discord',
              body: 'Dans Paramètres du serveur > Rôles, l’ordre vertical décide qui peut sanctionner ou renommer qui, mais n’explique pas les responsabilités de chaque grade',
            },
            {
              title: 'Aucun organigramme intégré',
              body: 'Beaucoup de serveurs bricolent un message épinglé ou une image sur Canva qui devient fausse dès le prochain départ',
            },
            {
              title: 'Changements manuels risqués',
              body: 'Lors d’une promotion, il faut retirer l’ancien rôle, ajouter le nouveau, ajuster le rôle de pôle et prévenir le membre à la main',
            },
            {
              title: 'Pas d’historique de grade',
              body: 'Le journal d’audit ne garde pas la date d’entrée à un grade ni le parcours d’un membre entre plusieurs pôles',
            },
          ],
        },
        {
          h2: 'Poser des critères de montée en grade',
          body: 'Une grille simple sur quatre axes suffit pour décider d’une promotion lors d’un bilan ou d’une réunion de direction, sans transformer la modération en compétition',
          table: {
            caption: 'Exemple de grille de passage entre grades dans un staff Discord',
            headers: ['Palier visé', 'Critères principaux', 'Droits ou responsabilités ajoutés'],
            rows: [
              ['Helper → Modérateur', 'Période d’essai validée, motifs propres, calme en ticket', 'Timeouts longs, bans temporaires, accès logs complets'],
              ['Modérateur → Modérateur senior', 'Régularité sur 60 jours, 0 warn actif, aide aux nouveaux', 'Tuteur de recrues, gestion des appels de ban et cas complexes'],
              ['Modérateur senior → Responsable pôle', 'Vision d’équipe, médiation interne, suivi des absences', 'Validation des absences du pôle, animation des bilans et réunions'],
            ],
          },
        },
        {
          h2: 'Grades, pôles et organigramme dans Kotbo',
          body: 'Le module Hiérarchie & rôles staff (inclus dans l’offre Plus à 5 € HT/mois, ou 2,50 € HT/mois à l’an, avec l’annuaire staff gratuit) relie ton organisation interne à Discord depuis Gestion du staff',
          steps: [
            {
              title: 'Crée tes pôles et grades par niveau',
              body: 'Définis plusieurs hiérarchies (Modération, Support, Animation, Direction) avec un responsable, un rôle de pôle commun, des séparateurs visuels optionnels et des grades ordonnés par niveau',
            },
            {
              title: 'Organise sur l’organigramme interactif',
              body: 'Bascule entre la vue Hiérarchie, Par pôle ou Par grade, en affichage Arbre, Horizontal ou Plan, et exporte-le en SVG, PNG ou tableur XLSX',
            },
            {
              title: 'Appuie-toi sur les évaluations et le score',
              body: 'Utilise /evaluations pour mesurer activité, modération traitée et présence aux réunions sur 7 à 90 jours, complétés par la note du responsable et le suivi des avertissements',
            },
            {
              title: 'Promeus avec synchro automatique',
              body: 'Change le grade depuis la fiche du membre ou par glisser-déposer dans l’organigramme : Kotbo met à jour les rôles Discord (y compris le retrait du rôle test) et notifie le membre, tandis que sa fiche te laisse ajuster ses habilitations (N0 à N5)',
            },
          ],
          figure: {
            screen: 'staff',
            caption: 'L’annuaire, les grades et les indicateurs de progression dans Kotbo, sur une équipe fictive',
          },
          links: [
            { href: '/blog/evaluation-staff-discord', label: 'Préparer des évaluations staff équilibrées avant de promouvoir' },
          ],
        },
        {
          h2: 'Publier un panneau d’équipe à jour',
          body: 'Pour que tes membres et ton staff voient toujours qui occupe quel poste sans maintenir un message à la main, Kotbo propose les panneaux liste du staff',
          points: [
            'Choisis un titre, un salon Discord cible et éventuellement une hiérarchie précise (ou tous les grades)',
            'Kotbo publie un message structuré par grade du plus haut au plus bas avec les mentions de rôles et les membres actifs, en masquant automatiquement les membres suspendus',
            'Le bot rafraîchit le panneau périodiquement dès qu’un grade ou un membre change dans le dashboard',
            'Un modérateur en poste sur plusieurs pôles apparaît dans chaque hiérarchie correspondante avec son grade propre dans ce pôle',
          ],
          links: [
            { href: '/gestion-staff-discord', label: 'Voir comment Kotbo regroupe organigramme, grades et tutorat' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment décider qui promouvoir au sein d’un staff Discord ?',
          a: 'Appuie-toi sur des critères annoncés d’avance : validation de la période d’essai, qualité des sanctions et réponses aux tickets, absence d’avertissement actif, régularité sur plusieurs semaines et capacité à encadrer d’autres membres',
        },
        {
          q: 'Faut-il promouvoir le modérateur qui envoie le plus de messages ?',
          a: 'Non. Un modérateur discret mais fiable sur les tickets, les appels de ban et le tutorat apporte souvent plus de stabilité qu’un membre très bavard mais impulsif',
        },
        {
          q: 'Kotbo met-il à jour les rôles Discord lors d’une promotion ?',
          a: 'Oui. Quand tu changes le grade d’un membre dans Kotbo, le bot retire l’ancien rôle de grade (et le rôle de test si besoin), ajoute le nouveau rôle lié et synchronise aussi le serveur staff s’il est relié',
        },
        {
          q: 'Peut-on afficher automatiquement la liste du staff dans un salon Discord ?',
          a: 'Oui. Les panneaux liste du staff de Kotbo publient l’équipe classée par grade du plus haut au plus bas et éditent le message automatiquement quand l’effectif change',
        },
      ],
    },
    en: {
      title: 'Discord Staff Promotion: Criteria & Org Chart',
      h1: 'Discord staff promotions: clear criteria, visible org chart and synced roles',
      description:
        'Build fair Discord staff promotions: clear criteria, team-based ranks, interactive org charts and auto-updating Discord staff list panels.',
      lead: 'Promoting moderators on gut feeling or raw message count creates quiet resentment fast: ticket handlers feel invisible while loud regulars climb the ladder. Written promotion criteria and a live org chart fix that before friction starts',
      tldr: 'To run fair Discord staff promotions: publish what each rank requires, combine activity trends with sanction quality and reliability rather than raw chat volume, and keep a single live org chart. Kotbo’s Staff ranks & roles module (Plus plan) groups teams by hierarchy, syncs Discord roles on promotion, tracks per-team clearances and keeps a live Discord staff list panel updated',
      sections: [
        {
          h2: 'Why unclear promotions hurt your team',
          body: 'When nobody knows why a moderator moved up to lead, the rest of the team assumes favoritism. Visible rules protect both leads and moderators',
          points: [
            'Judging by raw message or warn counts rewards rushed actions and favors whoever has the most free hours',
            'Pure seniority keeps inactive accounts in senior slots over engaged newer moderators',
            'Without separate teams, great event hosts get pushed into senior moderation even when they dislike handling disputes',
            'Manual role swaps often leave Discord permissions out of sync with the team’s stated hierarchy',
          ],
          links: [
            { href: '/en/blog/discord-staff-roles-list', label: 'How to structure Discord staff roles and permissions cleanly' },
          ],
        },
        {
          h2: 'What Discord handles natively',
          body: 'Discord tracks vertical role order only, with no concept of teams, promotion criteria or org charts',
          items: [
            {
              title: 'Vertical role stack',
              body: 'Server Settings > Roles controls who can moderate whom, not which team someone leads or what criteria earn a promotion',
            },
            {
              title: 'No built-in org chart',
              body: 'Most servers rely on a pinned message or static graphic that goes stale the moment someone steps down',
            },
            {
              title: 'Error-prone manual role swaps',
              body: 'Promoting someone by hand means swapping rank roles, checking department roles and messaging them manually',
            },
            {
              title: 'No rank tenure tracking',
              body: 'Discord’s audit log does not show when someone entered their current rank or which teams they belong to',
            },
          ],
        },
        {
          h2: 'Define concrete promotion criteria',
          body: 'A simple three-tier rubric makes promotion reviews predictable during leadership meetings without turning moderation into a race',
          table: {
            caption: 'Sample Discord staff promotion rubric',
            headers: ['Target step', 'Core criteria', 'Added scope'],
            rows: [
              ['Helper to Moderator', 'Passed trial period, accurate reasons, calm ticket tone', 'Longer timeouts, temp bans, full log access'],
              ['Moderator to Senior Mod', 'Steady 60-day activity, zero active warnings, helps trainees', 'Mentors new hires, reviews ban appeals and complex cases'],
              ['Senior Mod to Team Lead', 'Team judgment, private mediation, absence coverage planning', 'Approves team time off, runs check-ins and team reviews'],
            ],
          },
        },
        {
          h2: 'Manage ranks and org charts in Kotbo',
          body: 'Kotbo’s Staff ranks & roles module (included in the Plus plan at €5/mo excl. VAT, or €2.50/mo billed yearly, alongside the free Staff directory) ties internal team structure directly to Discord inside Staff management',
          steps: [
            {
              title: 'Create hierarchies and ordered ranks',
              body: 'Build teams such as Moderation, Support, Events and Leadership, each with a lead, an optional shared team role, Discord role separators and ranked grades',
            },
            {
              title: 'Inspect the interactive org chart',
              body: 'Switch between Hierarchy, By team and By grade views in Tree, Horizontal or Outline layouts, and export as SVG, PNG or XLSX',
            },
            {
              title: 'Review performance before promoting',
              body: 'Use /evaluations (7 to 90 days across activity, moderation and meeting attendance), progression scores and active warning checks to ground decisions in records',
            },
            {
              title: 'Promote with automatic Discord role sync',
              body: 'Update a member’s rank from their profile or drag them in the org chart: Kotbo swaps Discord roles (dropping trial roles too) and notifies them privately, while their profile also lets you set general and per-team clearances (N0 to N5)',
            },
          ],
          figure: {
            screen: 'staff',
            caption: 'Staff directory, ranks and progression signals inside Kotbo on a fictional team',
          },
          links: [
            { href: '/en/blog/discord-staff-evaluation', label: 'Run fair Discord staff evaluations before promotion calls' },
          ],
        },
        {
          h2: 'Keep a live Discord roster updated',
          body: 'So members and moderators always know who holds each role without editing a pinned message every month, Kotbo includes auto-updating staff list panels',
          points: [
            'Pick a panel title, target channel and either all ranks or a specific hierarchy',
            'Kotbo posts a clean list from highest rank to lowest, omitting suspended staff automatically',
            'A background refresh updates the Discord message whenever ranks or members change on the dashboard',
            'Staff who sit in multiple teams appear accurately inside each team’s roster with their rank there',
          ],
          links: [
            { href: '/en/discord-staff-management', label: 'See how Kotbo combines org charts, ranks and mentoring' },
          ],
        },
      ],
      faq: [
        {
          q: 'How should I decide who gets promoted on a Discord staff team?',
          a: 'Use published criteria instead of guesses: passed trial period, clean sanction reasons, zero active staff warnings, steady multi-week presence and ability to guide newer moderators',
        },
        {
          q: 'Should I promote the moderator with the highest message count?',
          a: 'No. Steady ticket handling, calm judgment on tough appeals and reliable mentoring matter far more than chat volume',
        },
        {
          q: 'Does Kotbo update Discord roles when someone is promoted?',
          a: 'Yes. Promoting or changing a member’s rank in Kotbo swaps the linked Discord rank role, removes trial roles when leaving trial ranks and syncs any linked staff server',
        },
        {
          q: 'Can Kotbo post an auto-updating staff roster in Discord?',
          a: 'Yes. Staff list panels publish your team sorted by rank from top to bottom and refresh automatically when grades or members change',
        },
      ],
    },
  },
};
