/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'absences-staff-discord', en: 'discord-staff-leave-of-absence' },
  date: '2027-02-02',
  author: 'Kotbo',
  modules: ['absences'],
  series: 'staff',
  text: {
    fr: {
      title: 'Absences staff Discord : gérer les congés avec /absent',
      h1: 'Gérer les absences et congés du staff Discord sans trou de permanence',
      description:
        'Suivre les absences et congés du staff Discord sans salon #absences illisible : méthode manuelle, modèle à copier, /absent et alertes de couverture dans Kotbo.',
      lead: 'Sur la plupart des serveurs, un modérateur qui part une semaine poste trois lignes dans #absences entre deux discussions. Quand trois personnes posent les mêmes jours de vacances ou de partiels, personne ne le voit avant le samedi soir où les tickets restent sans réponse',
      tldr: 'Pour éviter les trous de permanence sur Discord, sépare la demande de congé du fil de discussion, demande toujours les dates de début et de retour, et surveille les chevauchements d’équipe. Dans Kotbo (offre Plus), /absent declarer notifie le bon supérieur, répond automatiquement aux mentions si activé et affiche les alertes de sous-effectif dans le calendrier du dashboard',
      sections: [
        {
          h2: 'Pourquoi le salon #absences ne suffit plus',
          body: 'Un salon texte dédié fonctionne tant que l’équipe compte quatre ou cinq modérateurs. Dès qu’elle grandit, trois défauts cassent le suivi',
          points: [
            'Les messages anciens remontent hors écran : impossible de savoir d’un coup d’œil qui est absent cette semaine',
            'Personne ne valide formellement la demande ni ne repère que quatre modérateurs manquent le même week-end',
            'Les dates s’écrivent en texte libre (« de vendredi à dans deux semaines »), sans fuseau horaire ni rappel de retour',
            'Les membres qui mentionnent un modérateur absent ne savent pas qu’il est indisponible et le relancent en message privé',
          ],
        },
        {
          h2: 'Gérer les congés sans bot (modèle)',
          body: 'Si tu gères encore ton équipe sans bot dédié, remplace le salon libre par un salon forum #absences avec un fil par congé et ce modèle épinglé à copier par chaque modérateur, accompagné d’une règle simple : prévenir au moins 48 heures avant pour un congé prévu, et passer les dossiers en cours avant de couper',
          table: {
            caption: 'Modèle de déclaration d’absence à copier dans un salon Discord',
            headers: ['Champ', 'Exemple à remplir', 'Utilité pour l’équipe'],
            rows: [
              ['Type d’indisponibilité', 'Congé / Examens / Santé / Personnel', 'Distinguer pause prévue et urgence'],
              ['Date de début et de retour', 'Du 2027-02-14 au 2027-02-21', 'Calculer la couverture sans deviner'],
              ['Créneaux impactés', 'Soirées 19h à 23h et dimanche', 'Savoir quels créneaux doivent être repris'],
              ['Relais des dossiers', 'Ticket #412 repris par @Alex', 'Éviter qu’un membre attende 7 jours'],
              ['Joignable en urgence ?', 'Non (ou uniquement par ping admin)', 'Respecter une vraie coupure sans culpabilité'],
            ],
          },
        },
        {
          h2: 'Déclarer une absence avec /absent',
          body: 'Le module Absences de Kotbo (inclus dans l’offre Plus à 5 € HT/mois, ou 2,50 € HT/mois à l’année) remplace les messages perdus par une commande slash et un calendrier d’équipe partagé',
          commands: [
            { name: '/absent declarer', body: 'Enregistre le type (Congé, Maladie, Personnel ou Autre), la date de début au format AAAA-MM-JJ, la raison, le supérieur à prévenir, et en option la date de fin, un message complémentaire et la notification automatique en cas de mention' },
            { name: '/absent terminer', body: 'Clôt une absence en cours avant la date prévue, soit par le modérateur lui-même, soit par le supérieur désigné, avec une note de clôture facultative' },
          ],
          points: [
            'Kotbo vérifie le destinataire : un modérateur choisit uniquement son tuteur actif, le propriétaire du serveur ou un membre du staff non en essai de grade égal ou supérieur au sien',
            'Si la date de fin est laissée vide, une fenêtre Discord demande de taper INDETERMINE pour éviter les absences sans fin saisies par erreur',
            'Quand l’option notifier_mention est active, toute mention publique du modérateur absent déclenche une réponse automatique avec son type d’absence et son délai de retour relatif',
          ],
          links: [
            { href: '/blog/eviter-epuisement-staff-discord', label: 'Prévenir le burnout et normaliser les pauses du staff' },
          ],
        },
        {
          h2: 'Éviter les trous grâce aux alertes',
          body: 'Dans le dashboard Kotbo, la page Planning (/planning/absences) rassemble les absences, les réunions, les permanences et les tâches dans un même calendrier exportable en lien iCal',
          steps: [
            { title: 'Valide les demandes au même endroit', body: 'Chaque déclaration passe par un statut clair (en attente, prise en compte, approuvée ou refusée) sans noyer le salon staff' },
            { title: 'Repère les jours critiques en un regard', body: 'Kotbo calcule un calque d’alerte de couverture : dès que 25 % de l’équipe active (avec un minimum de 2 personnes) est absente le même jour, la journée s’affiche en alerte sur le calendrier' },
            { title: 'Décale ou renforce la permanence', body: 'Si deux responsables posent la même semaine, tu le vois avant le début du congé et tu peux répartir les tickets ou les appels de ban sur d’autres modérateurs' },
          ],
          links: [
            { href: '/gestion-staff-discord', label: 'Voir le calendrier et la gestion du staff dans Kotbo' },
          ],
        },
        {
          h2: 'Préparer le retour et les départs longs',
          body: 'Une absence bien gérée protège autant le modérateur que le serveur. Au retour, passe cinq minutes sur les changements de règlement ou de barème décidés pendant la pause pour éviter les sanctions décalées. Si une absence indéterminée s’étire sur plusieurs mois sans nouvelles, ou si un modérateur décide finalement de quitter l’équipe, utilise /demission ou retire ses rôles proprement via l’onglet Rôles pour garder la sécurité du serveur à jour',
          links: [
            { href: '/blog/roles-staff-discord-liste', label: 'Garder les rôles et accès staff propres à chaque départ' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment gérer les absences du staff sur Discord ?',
          a: 'Sans bot, utilise un salon forum #absences avec un formulaire épinglé (type, dates de début et de fin, reprise des tickets). Avec Kotbo (offre Plus), /absent declarer enregistre l’absence, prévient le supérieur et alimente le calendrier partagé avec alertes de couverture',
        },
        {
          q: 'Comment fonctionne la commande /absent de Kotbo ?',
          a: 'Le modérateur lance /absent declarer avec le type, la date de début (AAAA-MM-JJ), la raison et le supérieur à notifier, plus une date de fin optionnelle et une alerte automatique quand on le mentionne. /absent terminer clôt l’absence au retour anticipé',
        },
        {
          q: 'Comment éviter que tout le staff soit absent en même temps ?',
          a: 'Affiche toutes les absences sur un calendrier unique avant de valider. Dans le planning Kotbo, un calque d’alerte signale automatiquement chaque journée où au moins 25 % de l’équipe active (minimum 2 membres) manque en même temps',
        },
        {
          q: 'Faut-il demander une justification détaillée pour une absence staff ?',
          a: 'Non. Un motif court suffit pour savoir s’il s’agit de congés prévus, d’examens ou d’un imprévu personnel : les modérateurs bénévoles doivent pouvoir souffler sans raconter leur vie privée à toute l’équipe',
        },
        {
          q: 'Une absence approuvée pénalise-t-elle l’évaluation d’un modérateur ?',
          a: 'Dans Kotbo, les jours d’absence approuvés sont retirés du nombre de jours actifs utilisés pour calculer la moyenne de messages et de temps vocal lors d’une évaluation, pour éviter qu’un congé légitime fasse chuter son score d’activité',
        },
      ],
    },
    en: {
      title: 'Discord Staff Leave of Absence: Tracking Time Off Cleanly',
      h1: 'How to track Discord staff leave of absence without coverage gaps',
      description:
        'Manage Discord staff leave of absence without messy #absences channels: copyable LOA template, /absent commands and coverage alerts in Kotbo.',
      lead: 'On most Discord servers, a moderator going away for a week drops three lines in #absences between two unrelated chats. Nobody notices that three mods picked the same exam week until Saturday night arrives and support tickets sit unanswered for hours',
      tldr: 'To prevent staff coverage gaps on Discord, separate leave requests from casual chat, require clear start and return dates, and check overlaps on a calendar before approving. In Kotbo (Plus plan), /absent declarer notifies the right lead, replies automatically when an absent mod gets pinged and flags understaffed days on the dashboard calendar',
      sections: [
        {
          h2: 'Why #absences channels break down',
          body: 'A single text channel works fine with four moderators. Once a team grows past eight or ten people, four cracks appear fast',
          points: [
            'Old posts scroll out of view, so leads cannot see at a glance who is off this week',
            'Nobody formally reviews overlaps when three moderators book the same holiday weekend',
            'Vague phrasing like “away Friday until next week sometime” hides exact return dates and time zones',
            'Members keep pinging and DMing an off-duty moderator because nothing signals their leave in chat',
          ],
        },
        {
          h2: 'Manual Discord LOA template to copy',
          body: 'If you run staff scheduling without a bot, switch from a standard text channel to a Discord Forum channel (#staff-loa) with one post per request and this copyable template, paired with a simple notice rule (48 hours ahead for planned leave)',
          table: {
            caption: 'Copyable Discord leave of absence (LOA) form template',
            headers: ['Field', 'Example entry', 'Why leads need it'],
            rows: [
              ['Leave type', 'Vacation / Exams / Health / Personal', 'Separate planned time off from sudden emergencies'],
              ['Start and return dates', '2027-02-14 to 2027-02-21', 'Track exact coverage windows without guessing'],
              ['Usual shifts affected', 'Weeknights 19:00 to 23:00 UTC and Sunday', 'Show which hours actually need backup'],
              ['Open case handover', 'Ticket #412 handed to @Alex', 'Stop active reports from stalling for a week'],
              ['Emergency reachability', 'Offline completely (or admin ping only)', 'Protect real rest without guilt'],
            ],
          },
        },
        {
          h2: 'Logging leave with Kotbo /absent',
          body: 'Kotbo’s Absences module (included in the Plus plan at €5/month excl. VAT, or €2.50/month billed yearly) replaces buried channel messages with slash commands and a shared team calendar',
          commands: [
            { name: '/absent declarer', body: 'Logs the leave type (Leave, Sick leave, Personal or Other), start date (YYYY-MM-DD), reason and superior to notify, with optional end date, extra note and automatic reply when pinged' },
            { name: '/absent terminer', body: 'Closes an active leave early, run either by the staff member returning ahead of schedule or by their assigned superior, with an optional closing note' },
          ],
          points: [
            'Superior checks are built in: a moderator can only route their request to their active mentor, the server owner or a non-trial staff member at an equal or higher rank',
            'Leaving the end date blank opens a Discord confirmation modal requiring INDETERMINE so open-ended leaves never happen by typo',
            'When mention alerts are enabled, pinging an absent moderator triggers an automatic embed showing their leave type and relative return timestamp',
          ],
          links: [
            { href: '/en/blog/prevent-discord-staff-burnout', label: 'Prevent volunteer moderator burnout with healthy breaks' },
          ],
        },
        {
          h2: 'Spotting coverage gaps on the calendar',
          body: 'In the Kotbo dashboard, the Planning page brings leaves, staff meetings, calls and tasks onto one calendar with an exportable iCal feed',
          steps: [
            { title: 'Approve or reject in one queue', body: 'Every request tracks a clear status (pending, acknowledged, approved or rejected) instead of getting lost in reactions' },
            { title: 'Catch understaffed days early', body: 'Kotbo overlays a coverage alert whenever at least 25% of active staff (minimum two moderators) are off on the same day' },
            { title: 'Reassign tickets and ban appeals', body: 'Seeing overlapping leaves days ahead lets leads rotate heavy queues before response times slip' },
          ],
          links: [
            { href: '/en/discord-staff-management', label: 'See how Kotbo organizes staff schedules and roles' },
          ],
        },
        {
          h2: 'Handling returns and extended leaves',
          body: 'A clean leave policy protects both the moderator and the server. When someone returns, point them to a short summary of any rule or punishment-chart changes made while they were away. When an open-ended leave stretches on and a moderator decides to step down permanently, use /demission and update their rank in Kotbo’s Roles tab so staff permissions stay tight',
          links: [
            { href: '/en/blog/discord-staff-roles-list', label: 'Keep Discord staff roles tidy when moderators step down' },
          ],
        },
      ],
      faq: [
        {
          q: 'How should a Discord server handle staff leave of absence?',
          a: 'Use a dedicated Forum channel with a standard template (dates, shifts affected, case handover) on small teams, or a shared staff calendar. In Kotbo’s Plus plan, /absent declarer logs dates, alerts the right lead and checks team coverage automatically',
        },
        {
          q: 'How does Kotbo’s /absent command work?',
          a: 'Staff run /absent declarer with leave type, YYYY-MM-DD start date, reason and superior to notify, plus optional return date and ping auto-reply. Returning early takes one /absent terminer command',
        },
        {
          q: 'How do you stop too many Discord mods from taking leave at once?',
          a: 'Plot every request on a shared calendar before approving. Kotbo’s Planning calendar automatically highlights any day where 25% or more of active staff (at least two people) are scheduled off together',
        },
        {
          q: 'Should volunteer Discord mods explain personal reasons for taking leave?',
          a: 'No. A broad category and return window are enough for scheduling. Volunteers should be able to step back for exams, work or rest without sharing private details',
        },
        {
          q: 'Do approved absences hurt a moderator’s review score in Kotbo?',
          a: 'Kotbo subtracts approved leave days from the active-day denominator used to compute daily message and voice activity, so a pre-approved break does not drag down activity averages',
        },
      ],
    },
  },
};
