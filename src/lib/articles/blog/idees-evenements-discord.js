/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'idees-evenements-discord', en: 'discord-event-ideas' },
  date: '2027-02-13',
  author: 'Kotbo',
  modules: ['events'],
  series: 'community',
  text: {
    fr: {
      title: 'Idées d’événements Discord sans épuiser le staff',
      h1: 'Idées d’événements Discord et calendrier qui tourne sans épuiser ton staff',
      description:
        'Idées d’événements Discord et rythme réaliste sur un mois : quiz, tournois, défis auto et événements planifiés avec Kotbo sans surcharger ton équipe.',
      lead: 'Beaucoup de serveurs lancent une soirée animée par semaine le premier mois, puis le staff s’essouffle et le salon d’annonces reste vide pendant six mois. Un bon calendrier mélange des rendez-vous animés en direct et des mécaniques qui tournent toutes seules entre deux soirées',
      tldr: 'Discord propose les Événements planifiés (jusqu’à 100 actifs ou programmés par serveur) pour annoncer et rappeler une date, sans jeu ni récompense. Pour tenir dans la durée, limite les soirées animées à une ou deux par mois, fais tourner les organisateurs et comble les autres semaines avec des formats à faible charge dans Kotbo : quiz importés en CSV, tournois à arbre public, drops, quêtes et salons fun',
      sections: [
        {
          h2: 'Pourquoi les animations s’essoufflent',
          body: 'Ce n’est presque jamais un manque d’idées qui tue les animations Discord, mais le coût de préparation qui repose sur les mêmes épaules',
          points: [
            'Tout gérer à la main : inscriptions en fil de discussion, feuilles de calcul pour les scores et rôles donnés un par un',
            'Promettre un événement en direct chaque week-end alors que l’équipe est bénévole',
            'Laisser un seul animateur écrire les questions, modérer le vocal et publier les résultats',
            'Ne jamais réutiliser un format qui a marché la fois précédente',
          ],
          links: [
            { href: '/blog/eviter-epuisement-staff-discord', label: 'Prévenir l’épuisement de ton équipe de modération' },
          ],
        },
        {
          h2: 'Un calendrier mensuel réaliste',
          body: 'Alterner formats automatisés et un vrai temps fort mensuel garde le serveur vivant sans transformer le staff en équipe d’animation à plein temps',
          table: {
            caption: 'Exemple de calendrier mensuel d’événements Discord à charge maîtrisée',
            headers: ['Semaine', 'Format d’événement', 'Charge pour le staff', 'Outil adapté'],
            rows: [
              ['Semaine 1', 'Quiz à thème (15 questions)', 'Faible : import CSV préparé à l’avance', 'Kotbo Événements (Quiz) + événement Discord'],
              ['Semaine 2', 'Semaine quêtes d’équipe ou drops surprise', 'Quasi nulle une fois configuré', 'Kotbo Quêtes + Drops automatiques'],
              ['Semaine 3', 'Soirée vocale, table ronde ou jeu libre', 'Modérée : présence 1 h à 2 h en vocal', 'Événement planifié Discord + inscription bouton'],
              ['Semaine 4', 'Tournoi ou défi CTF du mois', 'Faible en cours de jeu : arbre et flags auto', 'Kotbo Tournoi ou CTF (/ctf claim)'],
            ],
          },
        },
        {
          h2: 'Événements Discord natifs vs Kotbo',
          body: 'Les Événements planifiés de Discord (jusqu’à 100 événements programmés ou actifs simultanément par serveur) servent à afficher un titre, une couverture, une date dans le fuseau du membre et un bouton Intéressé. C’est utile pour les rappels natifs, mais Discord ne gère ni formulaires d’inscription, ni questions, ni arbres de tournoi, ni récompenses automatiques. Dans Kotbo, la page Événements crée l’événement Discord en même temps que l’annonce interactive quand tu coches l’option',
        },
        {
          h2: 'Quatre formats Kotbo prêts à tourner',
          body: 'Chaque format de la page Événements du dashboard couvre un besoin différent, avec le statut brouillon, en cours ou terminé pour tout suivre au même endroit',
          items: [
            { title: 'Quiz avec import CSV', body: 'Prépare tes questions dans un tableur, importe le fichier CSV d’un coup et laisse les membres répondre par boutons. Chacun retrouve son score privé avec /event resultat' },
            { title: 'Tournoi à arbre automatique', body: 'Élimination directe, double élimination ou poules puis phase finale, en solo ou en équipe, avec page publique de suivi et export en image' },
            { title: 'CTF pour serveurs tech', body: 'Des défis avec énoncé, points, XP et rôle éventuel : les joueurs valident leurs réponses avec /ctf claim sans intervention d’un modo' },
            { title: 'Événement personnalisé sur inscription', body: 'Annonce avec bouton S’inscrire, formulaire autonome si tu veux poser des questions à l’entrée et liste des inscrits sur la page de pilotage' },
          ],
          links: [
            { href: '/blog/quiz-evenement-discord', label: 'Guide pas à pas pour créer un quiz ou un CTF dans Kotbo' },
          ],
        },
        {
          h2: 'Automatiser le démarrage et le rythme',
          body: 'Pour les quiz et les défis CTF, la page Événements propose trois modes de démarrage, afin d’éviter qu’un retard de modérateur bloque le lancement, ainsi que des formats passifs qui animent le serveur entre deux rendez-vous',
          steps: [
            { title: 'Choisis un déclencheur adapté', body: 'Manuel quand tu veux attendre que le vocal soit plein, Planifié à date et heure fixes, ou Seuil de membres pour fêter un cap comme les 1 000 arrivées' },
            { title: 'Ajoute des horaires dynamiques dans tes annonces', body: 'Utilise les timestamps Discord pour que chaque fuseau horaire lise la bonne heure du premier coup' },
            { title: 'Laisse tourner des formats permanents', body: 'Un salon de comptage ou de chaîne de mots (Salons fun) et des drops espacés entretiennent le chat sans mobilisation du staff' },
            { title: 'Prévois une rotation d’animateurs', body: 'Note qui anime quel créneau et utilise les absences staff pour trouver un remplaçant une semaine avant, pas le soir même' },
          ],
          links: [
            { href: '/outils/timestamp-discord', label: 'Générer des timestamps Discord pour tes annonces' },
          ],
        },
      ],
      faq: [
        {
          q: 'Quels événements marchent le mieux sur un petit serveur Discord ?',
          a: 'Les quiz courts de 10 à 15 questions, les soirées jeux en vocal avec inscription en un clic et les défis hebdomadaires simples. Évite les tournois à 32 places tant que tu n’as pas assez d’inscrits réguliers',
        },
        {
          q: 'Combien d’événements planifiés peut-on créer sur Discord ?',
          a: 'Discord autorise jusqu’à 100 événements programmés ou en cours simultanément sur un même serveur. Les événements terminés ou annulés libèrent leur place',
        },
        {
          q: 'À quelle fréquence organiser des événements Discord sans lasser ?',
          a: 'Un rendez-vous fort par mois ou toutes les deux semaines suffit pour la plupart des communautés, complété par des quêtes, drops ou mini-jeux de salon automatiques entre les deux',
        },
        {
          q: 'Comment gérer les inscriptions à un tournoi Discord automatiquement ?',
          a: 'Dans Kotbo, crée un événement de type Tournoi depuis la page Événements : les membres s’inscrivent via le bouton de l’annonce et suivent l’arbre et le classement sur la page publique générée',
        },
      ],
    },
    en: {
      title: 'Discord Event Ideas: Weekly Calendar Without Burnout',
      h1: 'Discord event ideas and a low-effort calendar your staff can actually sustain',
      description:
        'Discord event ideas and a monthly schedule that runs without burning out your staff: native Scheduled Events, automated games, quizzes, CTFs and tournaments.',
      lead: 'Plenty of servers launch a big community night every Friday at first, then burn out their moderators by month two. A sustainable calendar pairs one or two hosted nights a month with automated formats that run without live staff supervision',
      tldr: 'Discord’s built-in Scheduled Events (up to 100 active or upcoming per server) handle dates, reminders and Interested clicks, without scoring or sign-up tracking. Keep staff energy intact by mixing one live event every couple of weeks with low-prep Kotbo formats: CSV-imported quizzes, bracket tournaments, CTFs, automated quests and drops',
      sections: [
        {
          h2: 'Why server events burn out staff',
          body: 'Communities rarely run out of ideas; they run out of volunteers willing to spend Sunday afternoon copying usernames into spreadsheets',
          points: [
            'Manual sign-ups in chat threads, hand-tallied scores and one-by-one role payouts',
            'Promising weekly live events when moderators already juggle tickets and reports',
            'Letting a single staff member write questions, host voice and publish recaps every time',
            'Rebuilding every announcement from scratch instead of reusing tested templates',
          ],
          links: [
            { href: '/en/blog/prevent-discord-staff-burnout', label: 'How to prevent burnout across your Discord staff team' },
          ],
        },
        {
          h2: 'A realistic four-week schedule',
          body: 'Alternating live sessions with automated activities keeps chat active while keeping moderator prep under an hour a week',
          table: {
            caption: 'Low-burnout monthly Discord event rotation',
            headers: ['Week', 'Event format', 'Staff effort', 'Recommended setup'],
            rows: [
              ['Week 1', '15-question themed quiz', 'Low: import questions from CSV', 'Kotbo Events (Quiz) + synced Discord event'],
              ['Week 2', 'Team quest week or random drops', 'Near zero once enabled', 'Kotbo Quests + Drops'],
              ['Week 3', 'Hosted voice hangout or AMA', 'Medium: 1 to 2 hours live hosting', 'Discord Scheduled Event + Kotbo sign-up button'],
              ['Week 4', 'Monthly bracket tournament or CTF', 'Low during play: automated scoring', 'Kotbo Tournament or CTF (/ctf claim)'],
            ],
          },
        },
        {
          h2: 'Native Discord events and Kotbo',
          body: 'Discord Scheduled Events let any server list up to 100 upcoming or active events at once, with local time-zone conversion, cover banners and an Interested button. They work well as reminders, yet offer no sign-up forms, brackets, quizzes or automatic rewards. In Kotbo’s Events page, publishing an event can automatically create the matching Discord Scheduled Event alongside the interactive announcement',
        },
        {
          h2: 'Four Kotbo event types built to scale',
          body: 'Each format on the Events page handles registrations, scoring or triggers inside one workflow, filtered by draft, live and finished',
          items: [
            { title: 'Quizzes with CSV import', body: 'Write questions in a spreadsheet, import the CSV file at once and let members answer with buttons. Players check their private breakdown using /event resultat' },
            { title: 'Bracket and group tournaments', body: 'Single elimination, double elimination or group stage into playoffs, solo or team sign-ups, plus a public bracket link and image export' },
            { title: 'CTFs for technical servers', body: 'Post challenges with custom points, XP and optional reward roles; members submit flags via /ctf claim without pinging a mod' },
            { title: 'Custom events with sign-ups', body: 'Post an announcement with a Sign up button, attach a Custom Form when you need extra answers and track attendees from the control page' },
          ],
          links: [
            { href: '/en/blog/discord-quiz-event-bot', label: 'Walkthrough: setting up a quiz, CTF or sign-up event' },
          ],
        },
        {
          h2: 'Letting schedules and triggers help',
          body: 'For quizzes and CTFs, you do not have to be online at the exact start minute. Pair scheduled triggers with passive community modules so activity stays steady on quiet weeks',
          steps: [
            { title: 'Pick the right launch trigger', body: 'Choose Manual when waiting for a full voice room, Scheduled for a fixed date and time, or Member count reached to trigger a milestone celebration automatically' },
            { title: 'Use dynamic Discord timestamps', body: 'Convert event dates into Discord timestamps so members in every time zone see the exact local hour' },
            { title: 'Keep passive formats running between events', body: 'A counting or word-chain channel in Fun channels plus infrequent Drops keep chat moving with zero live hosting' },
            { title: 'Rotate hosts ahead of time', body: 'Assign hosts on the schedule and use staff time-off tracking so coverage is swapped days early rather than canceled last minute' },
          ],
          links: [
            { href: '/en/tools/discord-timestamp-generator', label: 'Generate Discord timestamps for event posts' },
          ],
        },
      ],
      faq: [
        {
          q: 'What Discord events work best on a small server?',
          a: 'Short 10 to 15-question quizzes, casual voice game nights with one-click sign-ups and weekly quests. Hold off on large 32-player brackets until you consistently fill 8 or 16 spots',
        },
        {
          q: 'How many Scheduled Events can a Discord server have?',
          a: 'Discord allows up to 100 scheduled or active events per server at the same time. Finished or canceled events no longer count toward that cap',
        },
        {
          q: 'How often should you host events on a Discord server?',
          a: 'One or two hosted live events per month is sustainable for most volunteer teams, backed by automated quests, drops or fun channels on off weeks',
        },
        {
          q: 'How do you track Discord tournament sign-ups without spreadsheets?',
          a: 'Create a Tournament event on Kotbo’s Events page: members join through the announcement button, matches populate a bracket automatically and everyone can follow standings on the public page',
        },
      ],
    },
  },
};
