/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'evaluation-staff-discord', en: 'discord-staff-evaluation' },
  date: '2027-02-11',
  author: 'Kotbo',
  modules: ['evaluations'],
  series: 'staff',
  text: {
    fr: {
      title: 'Évaluation staff Discord : bilans justes sans quotas',
      h1: 'Faire des bilans périodiques justes avec son staff Discord sans noter aux bans',
      description:
        'Comment évaluer des modérateurs Discord justement sans quotas de bans : grille d’entretien, indicateurs sains, /evaluations et note manager dans Kotbo.',
      lead: 'Noter un modérateur au nombre de bans ou de messages par semaine détruit l’ambiance d’un serveur en un mois : les modérateurs chassent les sanctions faciles, répondent « bonjour » en boucle pour gonfler leur compteur et fuient la médiation qui prend dix minutes sans générer de sanction',
      tldr: 'Un bilan staff juste croise la qualité des interventions (tickets, désescalade, rapports) avec la régularité de présence sur une vraie fenêtre de temps. Dans Kotbo (offre Plus), le module Évaluations calcule sur une fenêtre de 7 à 90 jours (30 jours par défaut) un score d’activité, de modération et de présence en tenant compte des absences approuvées, accompagné d’une note du manager',
      sections: [
        {
          h2: 'Pourquoi les quotas de bans cassent tout',
          body: 'Les métriques brutes de modération se retournent toujours contre la communauté quand elles deviennent un objectif chiffré',
          points: [
            'Les modérateurs sanctionnent sèchement au lieu d’expliquer le règlement, parce qu’un rappel verbal ne compte dans aucune statistique',
            'Certains se jettent sur les petits tickets simples pour faire du volume et laissent les cas complexes traîner dans la file',
            'Un modérateur actif en vocal pour calmer les tensions apparaît moins « productif » qu’un collègue qui écrit beaucoup dans les salons publics',
            'La peur de baisser dans le classement pousse des bénévoles fiables au surmenage ou au départ silencieux',
          ],
          links: [
            { href: '/blog/eviter-epuisement-staff-discord', label: 'Repérer les signes de fatigue avant qu’un modérateur décroche' },
          ],
        },
        {
          h2: 'Quoi regarder pendant un bilan périodique',
          body: 'Un bilan mensuel ou trimestriel de quinze minutes en vocal ou en ticket privé suffit largement. Appuie la discussion sur quatre axes concrets plutôt que sur un seul chiffre',
          table: {
            caption: 'Grille de bilan périodique pour modérateur Discord (sans quotas)',
            headers: ['Axe du bilan', 'Ce qu’on observe concrètement', 'Question à poser au modérateur'],
            rows: [
              ['Qualité des décisions', 'Motifs écrits, respect du barème, captures et rapports complets', '« Sur quel cas récent as-tu hésité cette période ? »'],
              ['Ton et désescalade', 'Échanges dans les tickets et réponses calmes en salon public', '« As-tu eu des conflits tendus où un collègue aurait pu aider ? »'],
              ['Fiabilité et présences', 'Réunions suivies, absences déclarées à l’avance, passage de relais', '« Tes créneaux actuels collent-ils toujours à ton rythme ? »'],
              ['Esprit d’équipe', 'Entraide en salon staff, tutorat des nouveaux, retours constructifs', '« Qu’est-ce qui te bloque ou te fatigue dans nos outils actuels ? »'],
            ],
          },
          links: [
            { href: '/blog/guide-moderateur-discord', label: 'Appuyer le bilan sur les règles de ta charte modérateur' },
          ],
        },
        {
          h2: 'Mener l’entretien en quatre étapes',
          body: 'Sans cadre clair, un bilan ressemble soit à un interrogatoire, soit à un banal « tout va bien ». Garde cette trame simple à chaque point individuel',
          steps: [
            { title: 'Annonce la date et la période analysée', body: 'Préviens quelques jours avant et précise que l’échange porte sur les 30 derniers jours, sans surprise' },
            { title: 'Relis 3 à 5 actions réelles avant le vocal', body: 'Ouvre deux tickets résolus, deux sanctions récentes et les notes éventuelles pour parler sur des faits précis, pas sur une impression vague' },
            { title: 'Écoute d’abord le ressenti du modérateur', body: 'Demande comment il vit son rôle et ce qu’il changerait dans le serveur avant de livrer tes remarques' },
            { title: 'Fixe un seul objectif clair pour la suite', body: 'Par exemple rédiger des rapports plus précis, prendre un ticket complexe par semaine ou lever le pied sur un créneau' },
          ],
        },
        {
          h2: 'Générer des bilans équilibrés dans Kotbo',
          body: 'Le module Évaluations de Kotbo (inclus dans l’offre Plus à 5 € HT/mois, ou 2,50 € HT/mois à l’année) rassemble les données utiles d’une période sur un seul écran pour préparer l’entretien, jamais pour sanctionner automatiquement',
          commands: [
            { name: '/evaluations me', body: 'Affiche au modérateur son dernier bilan personnel, son score global sur 100, sa tendance, la note du manager et l’historique des bilans précédents' },
            { name: '/evaluations check', body: 'Consulte les évaluations d’un membre du staff précis (avec l’option membre) depuis Discord' },
            { name: '/evaluations generate', body: 'Génère une nouvelle évaluation pour un membre sur une période choisie de 7 à 90 jours (30 jours par défaut)' },
            { name: '/evaluations overview', body: 'Donne aux admins et responsables une vue d’ensemble de l’équipe avec la moyenne globale et les scores récents' },
          ],
        },
        {
          h2: 'Comment Kotbo pondère ses trois scores',
          body: 'Dans le module Évaluations de Kotbo, la note globale sur 100 combine trois composantes pensées pour éviter l’effet compteur pur',
          items: [
            { title: 'Activité (40 %)', body: 'Messages et minutes passées en vocal rapportés aux jours réellement actifs : Kotbo soustrait les jours d’absence approuvés de la période pour qu’un congé validé ne fasse pas chuter la moyenne' },
            { title: 'Modération (30 %)', body: 'Sanctions appliquées et tickets fermés, plafonnés à 100 points. Ce plafond évite qu’un modérateur qui enchaîne 50 petites sanctions écrase un collègue régulier qui gère moins d’incidents graves' },
            { title: 'Présence (30 %)', body: 'Taux de participation aux réunions planifiées (60 % du sous-score) et ratio de disponibilité hors absences approuvées (40 %)' },
            { title: 'Tendance et note du manager', body: 'Kotbo compare le bilan au précédent (hausse ou baisse à partir de 5 points d’écart) et ajoute une note du manager pour consigner tes retours qualitatifs après votre échange' },
          ],
          links: [
            { href: '/blog/absences-staff-discord', label: 'Relier les absences approuvées au suivi d’activité' },
          ],
        },
      ],
      faq: [
        {
          q: 'À quelle fréquence faire une évaluation du staff Discord ?',
          a: 'Un bilan léger tous les mois ou tous les deux mois suffit sur la majorité des serveurs, plus un point de fin de période d’essai au bout de 14 jours pour les nouvelles recrues',
        },
        {
          q: 'Faut-il fixer un quota de sanctions pour évaluer un modérateur ?',
          a: 'Non. Un quota de bans ou de warns pousse à sanctionner des écarts mineurs au lieu de dialoguer. Évalue plutôt le respect du barème, la qualité des rapports et la disponibilité régulière',
        },
        {
          q: 'Comment Kotbo évite-t-il de pénaliser un modérateur parti en vacances ?',
          a: 'Lors du calcul du score d’activité, Kotbo retire les jours d’absence approuvés de la durée de la période. Le volume de messages et de vocal est donc divisé uniquement par les jours actifs restants',
        },
        {
          q: 'Qui peut générer et lire les évaluations dans Kotbo ?',
          a: 'Chaque membre du staff peut consulter ses propres bilans avec /evaluations me. La génération de nouveaux bilans (/evaluations generate) et la vue globale (/evaluations overview) sont réservées aux administrateurs et responsables staff',
        },
        {
          q: 'Que faire si le score d’un modérateur baisse d’un mois sur l’autre ?',
          a: 'Ne le prends jamais comme un avertissement automatique : demande-lui d’abord en privé s’il traverse une période chargée, s’il a besoin d’une absence ou s’il se lasse de son pôle actuel',
        },
      ],
    },
    en: {
      title: 'Discord Staff Evaluation: Fair Reviews Without Ban Quotas',
      h1: 'How to run fair Discord staff reviews without grading on ban counts',
      description:
        'Run fair Discord moderator performance reviews without ban quotas: 1-on-1 rubric, healthy metrics, /evaluations commands and manager notes in Kotbo.',
      lead: 'Grading Discord moderators on weekly ban counts or message volume ruins a server in a month: staff start dropping harsh mutes over minor jokes, farm quick messages in general chat and avoid ten-minute de-escalations that produce zero recorded sanctions',
      tldr: 'A fair Discord staff review pairs real decision quality (ticket tone, de-escalation, sanction reports) with steady availability over a defined window. In Kotbo’s Plus plan, the Reviews module tracks activity, moderation and presence scores across a 7 to 90 day window (30 days by default), adjusting for approved time off and leaving space for a manager note',
      sections: [
        {
          h2: 'Why ban quotas ruin Discord moderation',
          body: 'Raw punishment counts backfire the moment moderators realize their standing depends on hitting a weekly number',
          points: [
            'Mods hand out written warns or timeouts instead of quick verbal reminders because calm de-escalation shows up as zero actions',
            'Staff cherry-pick simple one-line tickets to boost totals while complex disputes sit unaddressed',
            'Voice moderators who spend hours keeping hangouts peaceful look less active on text counters',
            'Good volunteers burn out trying to defend a weekly leaderboard position during busy school or work weeks',
          ],
          links: [
            { href: '/en/blog/prevent-discord-staff-burnout', label: 'Spot early burnout signs before reliable mods walk away' },
          ],
        },
        {
          h2: 'What to check in a staff review',
          body: 'A 15-minute monthly or quarterly check-in in voice chat or a private thread is plenty. Anchor the review on four concrete areas instead of a single action count',
          table: {
            caption: 'Balanced Discord moderator review rubric (no action quotas)',
            headers: ['Review area', 'What to inspect beforehand', 'Question for the 1-on-1'],
            rows: [
              ['Decision quality', 'Written reasons, adherence to the punishment chart, evidence reports', '“Which grey-area case felt hardest to judge recently?”'],
              ['Ticket and chat tone', 'Two closed tickets and public de-escalation replies', '“Did any heated thread leave you wishing a teammate stepped in?”'],
              ['Reliability', 'Meeting attendance, advance leave notices, clean ticket handoffs', '“Do your current active hours still fit your real schedule?”'],
              ['Teamwork', 'Helping in staff chat, mentoring newcomers, sharing honest feedback', '“What slows you down or frustrates you in our current tools?”'],
            ],
          },
          links: [
            { href: '/en/blog/discord-moderator-handbook', label: 'Ground reviews in your written moderator handbook' },
          ],
        },
        {
          h2: 'Running the check-in in four steps',
          body: 'Without a light structure, staff reviews drift into either a cold audit or an awkward “everything’s fine” call. Keep every check-in predictable',
          steps: [
            { title: 'Share the window ahead of time', body: 'Tell the moderator a few days early which 30-day window you are reviewing so nobody feels ambushed' },
            { title: 'Pull 3 to 5 real examples first', body: 'Read two closed tickets, two recent sanction logs and any staff notes so feedback stays specific and fair' },
            { title: 'Let the moderator speak first', body: 'Ask how they feel about their workload and team dynamics before sharing your observations' },
            { title: 'Agree on one focus for next month', body: 'Pick one practical goal, such as clearer sanction notes, leading a tricky ticket or taking a planned break' },
          ],
        },
        {
          h2: 'Generating staff reviews in Kotbo',
          body: 'Kotbo’s Reviews module (included in the Plus plan at €5/month excl. VAT, or €2.50/month billed yearly) gathers period stats in one screen to inform your conversation rather than replace human judgment',
          commands: [
            { name: '/evaluations me', body: 'Shows a moderator their latest published review, overall score out of 100, trend arrow, manager note and past review history' },
            { name: '/evaluations check', body: 'Lets staff or admins look up a specific teammate’s evaluations right inside Discord' },
            { name: '/evaluations generate', body: 'Generates a fresh evaluation for a chosen staff member over a 7 to 90 day period (30 days by default)' },
            { name: '/evaluations overview', body: 'Gives admins and staff leads a team-wide snapshot with the average score and each member’s latest rating' },
          ],
        },
        {
          h2: 'How Kotbo balances its three scores',
          body: 'Inside Kotbo’s Reviews module, the 0 to 100 score combines three weighted pillars designed to stop pure ban-farming',
          items: [
            { title: 'Activity score (40%)', body: 'Messages and voice minutes divided by active days only: Kotbo subtracts approved absence days from the window so scheduled leave does not tank daily averages' },
            { title: 'Moderation score (30%)', body: 'Sanctions handled plus tickets resolved, capped at 100 points so steady ticket work counts just as much and spamming 50 tiny warns brings zero extra edge' },
            { title: 'Presence score (30%)', body: 'Blends scheduled meeting attendance (60% of presence) with active availability outside approved leave (40%)' },
            { title: 'Trend and manager note', body: 'Tracks movements larger than 5 points against the previous review and attaches a manager note so qualitative context sits right beside the numbers' },
          ],
          links: [
            { href: '/en/blog/discord-staff-leave-of-absence', label: 'See how approved leave ties into staff evaluations' },
          ],
        },
      ],
      faq: [
        {
          q: 'How often should you review Discord moderators?',
          a: 'A short check-in every one to two months works well for most active teams, alongside an end-of-trial review after 14 days for newly hired moderators',
        },
        {
          q: 'Should Discord moderators have a weekly sanction quota?',
          a: 'No. Quotas encourage petty warns and rushed bans over calm mediation. Review rule consistency, report quality and steady availability instead',
        },
        {
          q: 'Do approved absences lower a Kotbo evaluation score?',
          a: 'Kotbo subtracts approved leave days from the active-day denominator used for daily message and voice activity, keeping scheduled vacations fair',
        },
        {
          q: 'Who can view and generate evaluations in Kotbo?',
          a: 'Any staff member can check their own reviews with /evaluations me. Generating new reviews (/evaluations generate) and viewing the team overview (/evaluations overview) are restricted to admins and senior staff',
        },
        {
          q: 'What should you do if a moderator’s score drops?',
          a: 'Treat a drop as a check-in prompt, never an automatic write-up. Ask privately if real-life workload changed, whether they need time off, or if they want to switch roles',
        },
      ],
    },
  },
};
