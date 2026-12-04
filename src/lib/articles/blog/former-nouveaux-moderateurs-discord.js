/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'former-nouveaux-moderateurs-discord', en: 'train-new-discord-moderators' },
  date: '2027-02-24',
  author: 'Kotbo',
  modules: ['tutoring'],
  series: 'staff',
  text: {
    fr: {
      title: 'Former de nouveaux modérateurs Discord : tutorat',
      h1: 'Former un nouveau modérateur Discord : période d’essai, tutorat et accès progressifs',
      description:
        'Encadrer un nouveau modérateur Discord pendant sa période d’essai : permissions limitées, checklist de tutorat, points d’étape et validation.',
      lead: 'Donner directement tous les droits de modération à une recrue qui vient de passer son entretien expose ton serveur aux erreurs de jugement et aux sanctions excessives. Une période d’essai encadrée par un tuteur protège la communauté tout en donnant au nouveau modérateur de vrais repères',
      tldr: 'Pour former un nouveau modérateur Discord sans risque : place-le sous un rôle en test limité aux suppressions de messages et timeouts courts, associe-lui un modérateur confirmé pendant deux semaines et valide chaque compétence sur une grille écrite. Le module Tutorat & formation de Kotbo (offre Plus) suit les objectifs, les points d’étape du tuteur, le carnet de bord de l’apprenti et débloque les rôles Discord ou accès au dashboard au fil des acquis',
      sections: [
        {
          h2: 'Pourquoi limiter les accès au départ',
          body: 'Un bon candidat à l’oral peut paniquer devant son premier conflit en salon public ou confondre un simple hors-sujet avec du harcèlement. Réduire la portée technique pendant les premiers jours évite qu’une maladresse devienne irréversible',
          points: [
            'Pas de bannissement définitif ni de gestion des rôles ou des salons dès le premier jour',
            'Accès en lecture aux logs de modération et aux dossiers membres pour apprendre le contexte avant d’agir',
            'Droit de supprimer un message, d’appliquer un timeout court ou de répondre aux premiers tickets simples sous relecture',
            'Règle claire d’escalade : dès qu’un cas implique un raid, un double compte ou un conflit personnel, la recrue pingue son tuteur ou un modérateur titulaire',
          ],
          links: [
            { href: '/blog/timeout-discord', label: 'Comment utiliser le timeout Discord plutôt qu’un ban précipité' },
          ],
        },
        {
          h2: 'Ce que Discord gère sans bot',
          body: 'Sans outil dédié, tu peux déjà séparer les droits et créer un cadre minimum avec les fonctions natives de Discord',
          items: [
            {
              title: 'Un rôle Modérateur en test',
              body: 'Place-le sous le rôle des modérateurs titulaires dans Paramètres du serveur > Rôles, avec uniquement Modérer les membres (timeout) et Gérer les messages',
            },
            {
              title: 'Un fil privé de tutorat',
              body: 'Ouvre un fil privé par recrue dans le salon staff où elle pose ses questions et partage les captures de ses premières interventions',
            },
            {
              title: 'Un guide écrit épinglé',
              body: 'Rassemble les barèmes de sanctions, les phrases types et les cas à faire remonter pour éviter les décisions au feeling',
            },
            {
              title: 'Les limites à la main',
              body: 'Les tuteurs oublient vite de faire un point d’étape au bout d’une semaine, les acquis se perdent dans le fil et les accès restent manuels',
            },
          ],
        },
        {
          h2: 'Structurer l’essai sur 14 jours',
          body: 'Deux semaines donnent assez de recul pour observer la régularité, le calme sous pression et le respect des consignes sans laisser la recrue dans un statut flou pendant des mois',
          steps: [
            {
              title: 'Jours 1 à 3 : observation et lecture des outils',
              body: 'La recrue découvre les salons privés, lit le règlement interne, observe comment les titulaires rédigent les motifs et répondent aux tickets',
            },
            {
              title: 'Jours 4 à 7 : premières actions accompagnées',
              body: 'Elle traite ses premiers signalements, pose des rappels verbaux et des timeouts courts, puis débriefe chaque soir avec son tuteur',
            },
            {
              title: 'Jours 8 à 11 : autonomie sur le quotidien',
              body: 'Elle gère une permanence sur les salons courants et les tickets standard, tandis que le tuteur vérifie les motifs dans le casier',
            },
            {
              title: 'Jours 12 à 14 : bilan et décision',
              body: 'Le tuteur rédige un dernier point d’étape sur la checklist. L’équipe valide le passage en titulaire, prolonge l’essai ou met fin à la période',
            },
          ],
          links: [
            { href: '/blog/recrutement-staff-discord', label: 'Du formulaire de candidature à l’intégration en période d’essai' },
          ],
        },
        {
          h2: 'Mettre en place le tutorat avec Kotbo',
          body: 'Le module Tutorat & formation (inclus dans l’offre Plus à 5 € HT/mois, ou 2,50 € HT/mois à l’an) accompagne chaque recrue depuis la page Tutorat du dashboard. La période peut s’ouvrir automatiquement dès la validation d’une candidature ou à l’ajout d’un membre dans l’équipe',
          items: [
            {
              title: 'Parrainage et rappels au tuteur',
              body: 'Associe un membre marqué tuteur. Kotbo calcule la date du prochain point d’étape selon ton intervalle et relance le tuteur avant l’échéance puis tous les trois jours en cas de retard',
            },
            {
              title: 'Points d’étape et carnet de bord',
              body: 'Le tuteur publie des rapports Positif, Neutre ou Négatif pendant que la recrue note ses questions et retours dans son propre carnet de bord',
            },
            {
              title: 'Tableau de missions relié au planning',
              body: 'Active une liste de suivi dédiée au tutorat (À faire, En cours, Terminé) : chaque mission confiée à l’apprenti apparaît dans son Planning',
            },
            {
              title: 'Suivi discret avec /profil',
              body: 'La commande /profil affiche en privé au staff l’état de la période de test en cours, le tuteur assigné, le grade visé et le nombre de rapports enregistrés',
            },
          ],
        },
        {
          h2: 'Débloquer les accès au fil des acquis',
          body: 'Plutôt que de tout ouvrir d’un coup, Kotbo attache des objectifs précis par étape, communs à tout le staff ou propres à une hiérarchie et un grade visés',
          points: [
            'Chaque objectif passe de À voir à Vu puis Acquis sous l’action du tuteur ou d’un responsable',
            'Un objectif validé Acquis peut attribuer automatiquement un ou plusieurs rôles Discord configurés sur cet item, sous réserve que le rôle de Kotbo soit placé au-dessus',
            'À la validation finale (statut Validé), impossible de clôturer avant la durée minimale configurée sauf forçage par un administrateur, et Kotbo débloque les modules du dashboard prévus sur la période',
            'En cas de retrait ou d’échec, les accès dashboard accordés pendant ce tutorat peuvent être révoqués sans toucher aux autres permissions du serveur',
          ],
          table: {
            caption: 'Grille type d’objectifs de tutorat sur 14 jours dans Kotbo',
            headers: ['Étape', 'Objectif à valider', 'Accès débloqué à Acquis'],
            rows: [
              ['Savoir', 'Connaître le barème warn, timeout et ban', 'Aucun (observation)'],
              ['Outils', 'Savoir lire le casier et joindre une preuve', 'Rôle Accès Tickets Support'],
              ['Pratique', 'Gérer 5 signalements sans erreur de motif', 'Rôle Modération (timeout et purge)'],
              ['Validation', 'Bilan positif après 14 jours minimum', 'Accès dashboard Sanctions et Logs'],
            ],
          },
          links: [
            { href: '/gestion-staff-discord', label: 'Voir comment Kotbo relie tutorat, évaluations et grades' },
          ],
        },
      ],
      faq: [
        {
          q: 'Combien de temps doit durer la période d’essai d’un modérateur Discord ?',
          a: 'Quatorze jours est une durée équilibrée pour observer plusieurs journées d’activité, un week-end et quelques cas de modération réels. Dans Kotbo, la durée minimale est réglable de 1 à 365 jours',
        },
        {
          q: 'Quelles permissions donner à un modérateur en période d’essai ?',
          a: 'Donne uniquement Gérer les messages, Modérer les membres (timeout) et la lecture des logs. Réserve le bannissement définitif, la gestion des rôles et l’édition des salons aux titulaires',
        },
        {
          q: 'Comment suivre l’avancement d’un nouveau modérateur dans Kotbo ?',
          a: 'Ouvre la fiche du tutorat dans le dashboard pour voir le pourcentage d’objectifs acquis, les points d’étape du tuteur, le carnet de bord de l’apprenti, ses absences à venir et son activité vocale',
        },
        {
          q: 'Peut-on avoir des checklists différentes pour les animateurs et les modérateurs ?',
          a: 'Oui. Chaque objectif de tutorat peut rester commun à toute l’équipe ou être ciblé sur une hiérarchie et un grade précis',
        },
      ],
    },
    en: {
      title: 'How to Train New Discord Moderators: Trial Setup',
      h1: 'How to train new Discord moderators: trial period, mentoring and gradual permissions',
      description:
        'Train new Discord moderators with a structured trial period: scoped permissions, mentor check-ins, objective checklists and gradual role access.',
      lead: 'Handing full ban and channel permissions to a recruit right after a voice interview invites avoidable mistakes on live members. Pairing a scoped trial role with a dedicated mentor turns those first two weeks into safe, structured training',
      tldr: 'To train new Discord moderators safely: start them with a trial role limited to deleting messages and short timeouts, pair each recruit with an experienced mentor for 14 days and grade against a written checklist. Kotbo’s Mentoring & training module (Plus plan) tracks objectives, mentor check-ins and an apprentice logbook, and unlocks Discord roles and dashboard access as milestones are met',
      sections: [
        {
          h2: 'Why trial permissions stay narrow',
          body: 'Someone who answers scenarios cleanly in an interview can still freeze during a live argument or mistake banter for harassment. Keeping early permissions narrow stops a rookie mistake from becoming a server incident',
          points: [
            'No permanent bans, role edits or channel management on day one',
            'Read access to mod logs and member dossiers so recruits learn server history before taking action',
            'Permission to delete messages, issue short timeouts and handle routine tickets under review',
            'Clear escalation rule: raids, alt accounts and personal disputes go straight to a mentor or senior mod',
          ],
          links: [
            { href: '/en/blog/discord-timeout', label: 'Using Discord timeouts before escalating to bans' },
          ],
        },
        {
          h2: 'What Discord provides natively',
          body: 'You can build a basic trial workflow with native Discord settings before adding automation',
          items: [
            {
              title: 'A Trial Mod role',
              body: 'Place it below full moderators under Server Settings > Roles, granting only Timeout Members and Manage Messages',
            },
            {
              title: 'A private mentoring thread',
              body: 'Open one private thread per trainee inside your staff channel for questions, screenshots and post-action feedback',
            },
            {
              title: 'A pinned moderation guide',
              body: 'Document warning tiers, standard ticket replies and escalation triggers so trainees do not guess',
            },
            {
              title: 'Where manual tracking breaks',
              body: 'Mentors forget weekly check-ins, progress gets buried in chat scrollback and granting full access stays manual',
            },
          ],
        },
        {
          h2: 'Structure a two-week trial period',
          body: 'Fourteen days covers both weekday lulls and busy weekend spikes without leaving a new moderator stuck in limbo for months',
          steps: [
            {
              title: 'Days 1 to 3: shadow and learn the rules',
              body: 'The trainee reads internal procedures, watches how senior mods phrase sanction reasons and observes ticket handoffs',
            },
            {
              title: 'Days 4 to 7: supervised actions',
              body: 'They handle low-risk flags, verbal reminders and short timeouts, reviewing edge cases daily with their mentor',
            },
            {
              title: 'Days 8 to 11: solo routine shifts',
              body: 'They cover active chat hours and standard tickets independently while the mentor audits sanction logs',
            },
            {
              title: 'Days 12 to 14: final check-in and call',
              body: 'The mentor files a closing report against the checklist so leads can pass, extend or end the trial based on real records',
            },
          ],
          links: [
            { href: '/en/blog/how-to-recruit-discord-moderators', label: 'How to recruit moderators and transition into a trial period' },
          ],
        },
        {
          h2: 'Run staff mentoring inside Kotbo',
          body: 'Kotbo’s Mentoring & training module (included in the Plus plan at €5/mo excl. VAT, or €2.50/mo billed yearly) manages trials from the Tutoring page. Periods can start automatically when a candidate passes recruitment or when you add a member to staff',
          items: [
            {
              title: 'Mentor pairing and reminders',
              body: 'Assign a staff member flagged as a tutor. Kotbo schedules check-ins at your chosen interval and reminds the mentor before due dates, then every three days if overdue',
            },
            {
              title: 'Check-ins and apprentice logbook',
              body: 'Mentors file Positive, Neutral or Negative check-in reports while the trainee keeps their own progress logbook on the same sheet',
            },
            {
              title: 'Linked mission board',
              body: 'Spin up a dedicated task board (To do, In progress, Done) whose assigned missions show up on the trainee’s Planning calendar',
            },
            {
              title: 'Private status with /profil',
              body: 'Moderators and leads can check active trial status, assigned mentor, target rank and report count discreetly from Discord',
            },
          ],
        },
        {
          h2: 'Grant roles and pages as they learn',
          body: 'Instead of flipping every switch on day one, Kotbo ties checklists to hierarchies and target ranks so permissions grow with proven competence',
          points: [
            'Each objective moves from To see to Seen to Acquired as the mentor or lead signs off',
            'Marking an objective Acquired can grant configured Discord roles automatically, provided Kotbo’s role sits above them in Server Settings',
            'Passing a trial checks minimum trial length (1 to 365 days, blocking early sign-off unless an admin forces it) and grants chosen dashboard modules for that trainee',
            'If a trial ends or needs reverting, dashboard module grants tied to that tutoring period can be revoked cleanly without altering server-wide role rules',
          ],
          table: {
            caption: 'Two-week moderator training checklist example in Kotbo',
            headers: ['Stage', 'Objective to pass', 'Access granted on Acquired'],
            rows: [
              ['Knowledge', 'Know warn, timeout and ban thresholds', 'None (shadowing only)'],
              ['Tools', 'Read member dossiers and attach evidence', 'Ticket Support role'],
              ['Practice', 'Resolve 5 chat incidents with clean reasons', 'Moderation role (timeout and purge)'],
              ['Sign-off', 'Positive mentor report after 14 days', 'Sanctions and Logs dashboard access'],
            ],
          },
          links: [
            { href: '/en/discord-staff-management', label: 'See how Kotbo connects mentoring, reviews and staff ranks' },
          ],
        },
      ],
      faq: [
        {
          q: 'How long should a Discord moderator trial period last?',
          a: 'Two weeks (14 days) is long enough to see how a recruit handles busy weekends, calm weekdays and real rule disputes. In Kotbo, minimum trial length is configurable from 1 to 365 days',
        },
        {
          q: 'What permissions should a trial moderator have on Discord?',
          a: 'Stick to Manage Messages, Timeout Members and read access to moderation logs. Hold back permanent bans, role management and channel edits until they pass trial review',
        },
        {
          q: 'How does Kotbo track a new moderator’s progress?',
          a: 'Each tutoring sheet shows checklist completion percentage, mentor check-in reports, the trainee’s own logbook, upcoming absences and voice activity stats',
        },
        {
          q: 'Can different staff teams have separate training checklists?',
          a: 'Yes. Objectives in Kotbo can apply across all staff or target a specific hierarchy and rank such as Moderation or Events',
        },
      ],
    },
  },
};
