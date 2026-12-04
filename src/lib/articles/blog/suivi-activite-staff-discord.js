/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'suivi-activite-staff-discord', en: 'discord-staff-activity-tracking' },
  date: '2027-03-31',
  author: 'Kotbo',
  modules: ['analytics'],
  series: 'staff',
  text: {
    fr: {
      title: 'Suivi d’activité staff Discord : mesurer sans quotas',
      h1: 'Suivre l’activité de ton staff Discord et répartir la charge sans pousser au chiffre',
      description:
        'Mesurer la charge réelle du staff Discord : tickets, sanctions, réunions et absences avec Kotbo, pour rééquilibrer l’équipe sans imposer de quotas.',
      lead: 'Pour savoir qui porte vraiment le serveur, le premier réflexe reste souvent de compter les messages ou les sanctions par semaine. Résultat : certains bavardent pour gonfler leurs chiffres, d’autres enchaînent les avertissements rapides, pendant que ceux qui règlent les tickets longs passent inaperçus. Suivre l’activité du staff sert à repérer les surcharges et les décrochages, pas à noter des bénévoles au rendement',
      tldr: 'Oublie les quotas hebdomadaires. Croise quatre signaux : la part de tickets pris en charge, le délai de première réponse par créneau, la régularité sur 7 jours face aux 30 derniers jours, et les absences déclarées. Kotbo réunit ces repères dans l’Annuaire staff, Analytics > Staff et les évaluations sans pénaliser les jours d’absence dans la moyenne quotidienne',
      sections: [
        {
          h2: 'Pourquoi les quotas cassent une équipe',
          body: 'Dès qu’un serveur fixe un minimum de messages ou de sanctions par semaine, l’équipe adapte son comportement à la règle chiffrée plutôt qu’aux besoins réels de la communauté',
          points: [
            'Un quota de sanctions pousse à avertir sèchement au lieu de calmer un échange en deux phrases',
            'Un quota de messages favorise ceux qui passent quatre heures en salon général au détriment de ceux qui traitent les dossiers de doubles comptes ou les appels de ban',
            'Les bénévoles qui traversent une semaine d’examens ou de travail décrochent sous la pression au lieu de poser une absence propre',
            'Un modérateur discret mais présent sur les heures creuses de nuit rend plus service qu’un compteur élevé aux heures de pointe',
          ],
          links: [
            { href: '/blog/eviter-epuisement-staff-discord', label: 'Prévenir l’épuisement de ton staff Discord' },
          ],
        },
        {
          h2: 'Ce que Discord montre dans ses journaux',
          body: 'Sans bot, Discord ne donne aucune vue de charge par modérateur. Le Journal d’audit du serveur garde les actions récentes (bannissements, expulsions, exclusions temporaires, suppressions de messages, éditions de salons), mais il faut filtrer à la main modérateur par modérateur sans totaux ni moyennes. Server Insights, de son côté, agrège les messages et le vocal de tout le serveur sans isoler l’équipe ni mesurer l’attente des tickets',
        },
        {
          h2: 'Les quatre signaux de charge à suivre',
          body: 'Pour savoir si ton staff tient le rythme ou si une personne porte tout toute seule, quatre indicateurs suffisent mieux qu’un classement brut',
          items: [
            {
              title: 'Part de tickets et délai de première réponse',
              body: 'Voir combien de tickets un modérateur prend en charge, combien il en ferme, et sa part en pourcentage du total révèle tout de suite si deux personnes absorbent la majorité des demandes',
            },
            {
              title: 'Volume et nature des sanctions',
              body: 'Regarder la répartition entre avertissements, exclusions et bannissements aide à repérer un modo trop sévère ou trop hésitant, plutôt que de féliciter celui qui sanctionne le plus',
            },
            {
              title: 'Tendance à 7 jours face aux 30 jours',
              body: 'Sur la fiche membre et l’onglet Leadership, Kotbo compare la moyenne des 7 derniers jours à celle des 30 derniers et signale les baisses nettes pour prendre des nouvelles avant un départ silencieux',
            },
            {
              title: 'Absences approuvées et réunions',
              body: 'Un chiffre bas ne veut rien dire si le modérateur était en congé validé. Croiser présence aux réunions et absences déclarées évite les reproches injustifiés',
            },
          ],
          links: [
            { href: '/blog/statistiques-serveur-discord', label: 'Voir aussi les statistiques globales du serveur' },
          ],
        },
        {
          h2: 'Voir la charge tickets et sanctions',
          body: 'Dans Kotbo, l’Annuaire du staff (gratuit) regroupe déjà la fiche de chaque modérateur : grade, ancienneté, messages, minutes vocales et sanctions. Pour creuser par période, Analytics > Staff (offre Plus ; l’offre gratuite garde 7 jours sur les onglets de base) ajoute trois vues dédiées',
          items: [
            {
              title: 'Tickets et réactivité : charge par membre',
              body: 'Affiche pour chaque modérateur les tickets pris en charge, fermés, le délai médian de première réponse et sa part du total sur la période',
            },
            {
              title: 'Grille Quand les tickets attendent',
              body: 'Croise les 7 jours et les 24 heures dans le fuseau du serveur pour montrer quand les membres attendent le plus avant une première réponse',
            },
            {
              title: 'Performance staff et audit des sanctions',
              body: 'Rassemble les sanctions, avertissements, bannissements et signalements traités par modérateur pour relire les tendances en réunion',
            },
          ],
        },
        {
          h2: 'Bilan périodique et commandes slash',
          body: 'Le module Évaluations (offre Plus) consolide les chiffres sur 7 à 365 jours dans le dashboard, ou dans Discord avec les commandes ci-dessous. Le score global pondère l’activité quotidienne sur les jours réellement actifs hors congés approuvés (40 %), les sanctions et tickets fermés (30 %), puis la présence en réunion et les jours disponibles sur la période (30 %), avec une note écrite du responsable pour garder le contexte humain',
          commands: [
            {
              name: '/evaluations me',
              body: 'Montre au membre du staff sa propre fiche (score global, messages, vocal, sanctions, tickets, réunions, absences et note du responsable)',
            },
            {
              name: '/evaluations check',
              body: 'Affiche le dernier bilan d’un membre staff via l’option membre et l’historique de ses bilans récents',
            },
            {
              name: '/evaluations generate',
              body: 'Réservée aux administrateurs : génère un bilan pour un membre sur 7 à 90 jours (30 jours par défaut)',
            },
            {
              name: '/evaluations overview',
              body: 'Affiche aux administrateurs la moyenne d’équipe et la liste comparée des derniers bilans générés',
            },
          ],
          links: [
            { href: '/gestion-staff-discord', label: 'Découvrir tous les outils de gestion du staff Kotbo' },
          ],
        },
        {
          h2: 'Lire les chiffres pour aider l’équipe',
          body: 'Une métrique ne déclenche jamais une sanction automatique : elle sert d’indice pour ajuster l’organisation pendant un point d’équipe. Voici comment interpréter les cas qui reviennent le plus souvent',
          table: {
            caption: 'Comment réagir face à un écart d’activité staff',
            headers: ['Signal observé', 'Cause probable', 'Action utile côté responsable'],
            rows: [
              ['Un modo porte plus de 50 % des tickets', 'Surcharge silencieuse sur son créneau', 'Répartir la prise en charge ou recruter un binôme sur son horaire'],
              ['Chute brutale sur 7 j vs 30 j sans absence', 'Fatigue, période chargée ou blocage interne', 'Envoyer un message privé bienveillant et proposer une pause via /absent'],
              ['Beaucoup de warns, peu de tickets résolus', 'Patrouille rapide en salon mais évitement du support', 'Faire un point sur la méthode et confier quelques tickets accompagnés'],
              ['Cases sombres la nuit sur la grille tickets', 'Trou de couverture horaire', 'Recruter sur un fuseau complémentaire au lieu de presser l’équipe locale'],
            ],
          },
        },
      ],
      faq: [
        {
          q: 'Comment voir l’activité de ses modérateurs sur Discord ?',
          a: 'Sans bot, tu ne peux consulter que le Journal d’audit action par action. Avec Kotbo, l’Annuaire du staff (gratuit) montre les messages, le vocal et les sanctions par membre, tandis que Analytics > Staff et /evaluations (offre Plus) détaillent les tickets, les délais de réponse et la présence en réunion',
        },
        {
          q: 'Faut-il noter les modérateurs Discord sur un score sur 100 ?',
          a: 'Un score sert uniquement de repère de tendance pour voir qui porte le serveur ou qui décroche, jamais de classement compétitif entre bénévoles. Complète toujours le bilan par une note qualitative du responsable',
        },
        {
          q: 'Une absence déclarée baisse-t-elle la moyenne d’un modérateur sur Kotbo ?',
          a: 'Pas sur le rythme d’activité : Kotbo déduit les jours d’absence approuvés avant de calculer les moyennes quotidiennes de messages et de vocal, tandis que le sous-score de présence tient compte des réunions et des jours disponibles sur la période',
        },
        {
          q: 'Peut-on voir le délai de réponse aux tickets par modérateur ?',
          a: 'Oui. Dans Analytics > Staff > Tickets (offre Plus), Kotbo affiche le délai médian de première réponse, le nombre de tickets pris en charge et fermés, et la part de chaque modérateur sur la période',
        },
      ],
    },
    en: {
      title: 'Discord Staff Activity Tracking Without Quotas',
      h1: 'How to track Discord staff activity and workload without turning moderation into quotas',
      description:
        'Track Discord moderator workload across tickets, sanctions, meetings, and time off with Kotbo so you balance coverage without enforcing quotas.',
      lead: 'When a server owner checks who actually carries the workload, the usual temptation is counting messages sent or sanctions issued each week. That backfires fast: chatty mods look productive even when ignoring queues, hasty warns replace calm mediation, and people solving complex tickets look inactive. Good tracking spots overload and burnout early without reducing volunteers to a leaderboard',
      tldr: 'Skip weekly message or punishment quotas. Track four practical signals instead: ticket share and first-response delay, sanction balance, 7-day versus 30-day pace, and approved time off. Kotbo brings these together across the Staff directory, Analytics > Staff, and periodic reviews without penalizing approved leave in daily activity rates',
      sections: [
        {
          h2: 'Why raw activity quotas backfire',
          body: 'Once a team ties role retention or promotions to a weekly number of messages or warns, moderators optimize for the counter instead of server health',
          points: [
            'Punishment quotas encourage handing out quick warnings instead of cooling down an argument in two sentences',
            'Message counts reward people hanging out in general chat while undervaluing quiet work like alt-account reviews or ban appeals',
            'Volunteers hit by exams or overtime disappear instead of requesting time off cleanly',
            'One steady moderator covering quiet night shifts helps the server more than high numbers during peak hours',
          ],
          links: [
            { href: '/en/blog/prevent-discord-staff-burnout', label: 'How to prevent volunteer staff burnout' },
          ],
        },
        {
          h2: 'What Discord’s native logs can show',
          body: 'Out of the box, Discord gives you no per-moderator workload summary. The server Audit Log records individual actions such as bans, kicks, timeouts, message deletions, and channel edits, so you have to filter by hand without totals or averages. Server Insights tracks server-wide messages and voice activity, not staff distribution or ticket queues',
        },
        {
          h2: 'Four workload signals worth reading',
          body: 'To see whether workload is balanced across your team or quietly crushing one moderator, four signals tell you far more than a raw chat count',
          items: [
            {
              title: 'Ticket share and first-response delay',
              body: 'Looking at claimed tickets, closed tickets, and percentage share shows right away when one or two staff members handle most incoming requests',
            },
            {
              title: 'Sanction mix over raw count',
              body: 'Comparing warnings, timeouts, and bans reveals whether someone leans too harsh or hesitates on clear violations, rather than rewarding volume',
            },
            {
              title: '7-day pace compared to 30-day average',
              body: 'In each staff profile and the Leadership tab, Kotbo compares a moderator’s 7-day average against their 30-day baseline and flags sharp drops so leads can check in kindly',
            },
            {
              title: 'Approved time off and meeting attendance',
              body: 'Low weekly activity means nothing during an approved break. Pairing attendance with declared absences stops unfair assumptions',
            },
          ],
          links: [
            { href: '/en/blog/discord-server-stats', label: 'See full Discord server statistics options' },
          ],
        },
        {
          h2: 'Ticket load and response heatmaps',
          body: 'Kotbo’s free Staff directory gives every moderator a profile with rank, tenure, messages, voice minutes, and sanctions issued. To examine workload over longer periods, Analytics > Staff (Plus plan; the free plan keeps 7 days on core server tabs) adds three staff-focused views',
          items: [
            {
              title: 'Load per staff member',
              body: 'Lists tickets claimed, tickets closed, median first-response delay, and each moderator’s share of total ticket volume',
            },
            {
              title: 'When tickets wait heatmap',
              body: 'Maps all 7 days against 24 hours in your server timezone, shading slots where median first responses lag behind so you know which hours need help',
            },
            {
              title: 'Staff performance and audit',
              body: 'Summarizes sanctions, warnings, bans, and reports handled per moderator for calm team check-ins',
            },
          ],
        },
        {
          h2: 'Periodic reviews and slash commands',
          body: 'The Reviews module (Plus plan) summarizes 7 to 365 days on the dashboard or inside Discord via slash commands. The overall score blends daily activity across active days only (40%), sanctions plus closed tickets (30%), and presence combining meeting attendance and non-absent days (30%), plus an optional written manager note for human context',
          commands: [
            {
              name: '/evaluations me',
              body: 'Shows any staff member their own review with overall score, message and voice totals, sanctions, tickets, meetings, absence days, and manager note',
            },
            {
              name: '/evaluations check',
              body: 'Displays a selected staff member’s latest evaluation and recent score history',
            },
            {
              name: '/evaluations generate',
              body: 'Admin-only command that builds a new review for a member over 7 to 90 days (30 days by default)',
            },
            {
              name: '/evaluations overview',
              body: 'Shows administrators the team average and a side-by-side list of the latest reviews',
            },
          ],
          links: [
            { href: '/en/discord-staff-management', label: 'Explore full Discord staff management in Kotbo' },
          ],
        },
        {
          h2: 'How to act on numbers without micromanaging',
          body: 'Metrics work best as conversation starters during team check-ins, never as automatic punishments. Here is how to read common patterns constructively',
          table: {
            caption: 'Reading staff workload patterns constructively',
            headers: ['Pattern in stats', 'Likely cause', 'Supportive next step'],
            rows: [
              ['One mod handles over 50% of tickets', 'Silent overload during their active hours', 'Share queue ownership or add backup on that shift'],
              ['Sharp 7-day drop with no leave logged', 'Fatigue, real-life crunch, or team friction', 'Send a private check-in and invite them to log time off'],
              ['Many quick warns, zero tickets closed', 'Fast channel policing while avoiding support', 'Walk through a couple of ticket handoffs together'],
              ['Dark overnight cells on ticket heatmap', 'Empty time-zone coverage window', 'Recruit in an offset time zone instead of pushing local staff'],
            ],
          },
        },
      ],
      faq: [
        {
          q: 'How can I track moderator activity on Discord?',
          a: 'Natively, Discord only lets you read the Audit Log action by action. Kotbo’s free Staff directory tracks messages, voice minutes, and sanctions per staff member, while Analytics > Staff and /evaluations (Plus plan) add ticket load, response delays, and meeting attendance',
        },
        {
          q: 'Should I use a score out of 100 to rank volunteer moderators?',
          a: 'Use it only as a trend check to spot overload or disengagement, never as a competitive ranking. Always pair numbers with a written manager note and real context',
        },
        {
          q: 'Does approved time off lower a moderator’s review score in Kotbo?',
          a: 'Not on daily activity rates: Kotbo subtracts approved absence days before computing message and voice averages, while the presence sub-score factors in meeting attendance and available days over the period',
        },
        {
          q: 'Can I see ticket response times per moderator?',
          a: 'Yes. Under Analytics > Staff > Tickets (Plus plan), Kotbo tracks tickets claimed, closed, median first-response delay, and percentage share per staff member',
        },
      ],
    },
  },
};
