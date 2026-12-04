/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'eviter-epuisement-staff-discord', en: 'prevent-discord-staff-burnout' },
  date: '2026-12-22',
  author: 'Kotbo',
  modules: ['absences', 'staff_directory'],
  series: 'staff',
  text: {
    fr: {
      title: 'Éviter l’épuisement du staff Discord',
      h1: 'Éviter l’épuisement de ton staff Discord',
      description:
        'Prévenir l’épuisement d’une équipe de modération Discord : répartir la charge, déclarer les absences, offrir un recours confidentiel et partir proprement.',
      lead: 'Un modérateur bénévole qui s’épuise ne prévient pas toujours : il répond moins, prend des remarques sur son manque de présence, puis disparaît. Quelques règles simples protègent durablement l’équipe.',
      tldr: 'Pour prévenir le burnout d’un staff Discord bénévole : supprime les quotas de messages, partage la rotation des cas lourds (appels de ban, conflits), banalise la déclaration d’absence via /absent declarer et le calendrier staff, et mets en place un canal confidentiel (/confidentiel signaler) ainsi qu’une sortie propre (/demission).',
      sections: [
        {
          h2: 'Les signaux faibles à repérer tôt',
          body: 'Aucun de ces signaux n’est une faute ni une preuve, mais chacun donne une bonne raison de prendre des nouvelles en privé avant qu’un modérateur décroche.',
          points: [
            'Les réponses aux tickets ou dans le salon staff deviennent plus rares ou plus sèches',
            'La même personne finit par gérer tous les conflits difficiles et les appels de bannissement',
            'Des réunions sont manquées sans prévenir alors que le modo était fiable jusque-là',
            'Quelqu’un s’excuse régulièrement de ne pas être assez présent sur un rôle bénévole',
          ],
        },
        {
          h2: 'Quatre règles d’organisation qui protègent l’équipe',
          body: 'Elles ne coûtent rien au serveur et changent tout sur la durée.',
          steps: [
            { title: 'Définis un périmètre clair par rôle', body: 'Personne ne doit se sentir responsable de toute la modération, de l’animation et du support en même temps.' },
            { title: 'Normalise les absences', body: 'Prendre une pause pour les examens, les vacances ou le travail ne doit pas demander de longue justification.' },
            { title: 'Fais tourner les sujets lourds', body: 'Appels de ban, harcèlement et signalements graves usent vite : répartis-les sur plusieurs épaules.' },
            { title: 'Prends des nouvelles sans chiffres', body: 'Demande comment va la personne, sans ouvrir son compteur de sanctions ou de tickets.' },
          ],
          table: {
            caption: 'Organisation saine vs facteurs d’épuisement dans un staff Discord',
            headers: ['Pratique risquée', 'Effet sur le staff', 'Alternative avec Kotbo'],
            rows: [
              ['Quotas de messages/sanctions', 'Pousse à sanctionner vite ou spammer', 'Évaluations équilibrées sur 7 à 365 jours'],
              ['Absences en salon #absences', 'Messages perdus, relances gênantes', '/absent declarer + calendrier visible par tous'],
              ['Une seule personne sur les cas graves', 'Isolement et surcharge mentale', 'Cellule de suivi confidentiel partagée'],
              ['Départ sans procédure (ghosting)', 'Accès non retirés, dossiers perdus', '/demission + transmission propre des dossiers'],
            ],
          },
        },
        {
          h2: 'Déclarer et suivre les absences avec Kotbo',
          body: 'Le suivi des absences fait partie de l’offre Plus. Les absences se déclarent directement en commande et apparaissent dans le calendrier du dashboard pour que l’équipe sache qui est disponible sans relancer en MP.',
          commands: [
            { name: '/absent declarer', body: 'Déclare le type, la date de début, la raison, le supérieur à prévenir, et en option une date de fin et une réponse auto quand on te mentionne.' },
            { name: '/absent terminer', body: 'Clôt une absence active, la tienne ou celle d’un modérateur dont tu es le supérieur prévenu.' },
            { name: '/demission', body: 'Envoie une demande de départ motivée proprement aux responsables pour passer le relais.' },
          ],
        },
        {
          h2: 'Offrir un recours confidentiel et des outils adaptés',
          body: 'Certaines situations personnelles ou tensions internes ne peuvent pas circuler dans le salon staff général. Avec le suivi confidentiel de Kotbo (offre Plus), la commande /confidentiel signaler transmet un signalement chiffré à un petit groupe choisi par le propriétaire, avec option d’anonymat. En cas de détresse sérieuse, oriente toujours vers des professionnels et les services d’urgence : le bot sert à protéger le climat du serveur, pas à remplacer un accompagnement médical.',
          items: [
            {
              title: 'Répartir tickets et dossiers sans doublons',
              body: 'La prise en charge en un clic dans Kotbo évite que deux modos traitent le même ticket pendant qu’un autre attend.',
              link: { feature: 'tickets', label: 'Voir les tickets Kotbo' },
            },
            {
              title: 'Garder les preuves en un endroit',
              body: 'Ne plus chercher d’anciennes captures d’écran dans dix salons réduit la fatigue mentale de la modération.',
              link: { feature: 'double_accounts', label: 'Voir le suivi des doubles comptes' },
            },
          ],
        },
      ],
      faq: [
        { q: 'Combien de modérateurs faut-il pour un serveur actif ?', a: 'Assez pour que l’absence d’une ou deux personnes ne bloque ni les tickets ni la réactivité sur tes heures les plus actives (généralement en fin de journée et le week-end).' },
        { q: 'Faut-il fixer un quota hebdomadaire d’actions de modération ?', a: 'Non. Un quota pousse à produire des messages ou des sanctions inutiles plutôt qu’à bien modérer. Préfère des responsabilités claires et un suivi des absences.' },
        { q: 'Que faire si un modérateur disparaît sans prévenir ?', a: 'Prends d’abord des nouvelles sans reproche, suspends temporairement ses accès les plus sensibles par sécurité et précise que sa place reste ouverte s’il souhaite revenir.' },
        { q: 'L’annuaire du staff est-il gratuit dans Kotbo ?', a: 'Oui, l’annuaire du staff est gratuit ; les modules complets d’absences, planning, évaluations et tutorat sont inclus dans l’offre Plus.' },
      ],
    },
    en: {
      title: 'Prevent Discord staff burnout',
      h1: 'Prevent burnout in your Discord staff team',
      description:
        'Prevent Discord moderator burnout: share the load, log absences, offer a confidential channel and handle departures well.',
      lead: 'A volunteer moderator who burns out rarely announces it upfront: they reply less, feel guilty about inactivity, and then vanish. Clear team rules protect everyone.',
      tldr: 'To prevent volunteer Discord staff burnout: drop activity quotas, rotate heavy cases like ban appeals and harassment, normalize time-off requests with /absent and the staff calendar, and offer both a confidential channel and a clean resignation flow.',
      sections: [
        {
          h2: 'Early signs to watch for',
          body: 'None of these is misconduct; each is a prompt to check in privately before a moderator walks away.',
          points: [
            'Replies in tickets or staff channels grow rarer or sharper',
            'The same moderator ends up handling every hard conflict or ban appeal',
            'Meetings are missed without notice by someone normally reliable',
            'Someone keeps apologizing for not being online enough',
          ],
        },
        {
          h2: 'Four rules that protect volunteer teams',
          body: 'They cost nothing and keep experienced moderators around longer.',
          steps: [
            { title: 'Give each role a clear scope', body: 'Nobody should feel responsible for moderation, events and support all at once.' },
            { title: 'Normalize taking time off', body: 'Stepping back for exams, work or holidays should not require a long excuse.' },
            { title: 'Rotate heavy topics', body: 'Ban appeals, scams and severe reports wear people down fast; share the rotation.' },
            { title: 'Check in without stats', body: 'Ask how they are doing without pulling up ticket or sanction counts.' },
          ],
          table: {
            caption: 'Burnout triggers vs healthy workflows with Kotbo',
            headers: ['Burnout trigger', 'Effect on staff', 'Kotbo workflow'],
            rows: [
              ['Weekly action quotas', 'Encourages rushed warns or spam', 'Balanced 7–365 day reviews'],
              ['Absences lost in #absences', 'Awkward pings and missed coverage', 'Time-off requests + shared staff calendar'],
              ['One mod handling severe cases', 'Isolation and fatigue', 'Encrypted confidential follow-up team'],
              ['Silent disappearances', 'Dangling permissions and lost context', 'Clean resignation & dossier handover'],
            ],
          },
        },
        {
          h2: 'Track absences cleanly with Kotbo',
          body: 'Absence tracking is included in the Plus plan. Moderators log time off with dates and an optional auto-reply, and the dashboard calendar shows availability without awkward DMs.',
          commands: [
            { name: '/absent declarer', body: 'Sets absence type, start date, reason, superior to notify, optional end date and mention auto-reply.' },
            { name: '/absent terminer', body: 'Ends an active absence early, yours or a report’s.' },
            { name: '/demission', body: 'Sends a clean resignation notice with context so roles and cases are handed over properly.' },
          ],
        },
        {
          h2: 'Provide a confidential outlet and clear tools',
          body: 'Some personal situations or internal tensions do not belong in the main staff chat. Kotbo’s confidential follow-up module (Plus plan) lets members send encrypted reports to a restricted group chosen by the owner, anonymously if preferred. For serious personal distress, always direct people to qualified professionals and emergency services.',
          items: [
            {
              title: 'Claim tickets cleanly',
              body: 'One-click ticket claiming stops two moderators from working the same request.',
              link: { feature: 'tickets', label: 'Explore Kotbo Tickets' },
            },
            {
              title: 'Keep evidence centralized',
              body: 'Finding alt links and past sanctions on one screen saves hours of scrolling.',
              link: { feature: 'double_accounts', label: 'Explore Alt detection' },
            },
          ],
        },
      ],
      faq: [
        { q: 'How many moderators does an active server need?', a: 'Enough that one or two absences leave peak hours covered without delaying tickets or raid response.' },
        { q: 'Should I set a weekly moderation quota?', a: 'No. Quotas reward message spam or hasty sanctions rather than good judgment.' },
        { q: 'What if a moderator vanishes without warning?', a: 'Check in kindly first, temporarily restrict high-risk permissions for security, and let them know they can return cleanly.' },
        { q: 'Is the staff directory free in Kotbo?', a: 'Yes, the staff directory is free; full absences, planning, reviews and mentoring are included in Plus.' },
      ],
    },
  },
};
