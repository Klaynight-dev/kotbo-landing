/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'reunion-staff-discord', en: 'discord-staff-meeting' },
  date: '2027-02-19',
  author: 'Kotbo',
  modules: ['meetings'],
  series: 'staff',
  text: {
    fr: {
      title: 'Réunion staff Discord : ordre du jour et suivi',
      h1: 'Organiser une réunion staff sur Discord : ordre du jour, vocal et compte rendu',
      description:
        'Préparer une réunion staff Discord efficace : ordre du jour, gestion du vocal, suivi des présences et compte rendu avec actions datées.',
      lead: 'Une réunion d’équipe sans ordre du jour finit souvent en discussion de deux heures sur un seul bannissement, pendant que les absents découvrent les décisions par hasard. Préparer trois points précis avant d’ouvrir le vocal et poser un compte rendu écrit en dix minutes change complètement le rythme de ton staff',
      tldr: 'Pour réussir une réunion staff sur Discord : ouvre un fil d’ordre du jour 48 heures avant, limite le vocal à 45 minutes avec un animateur et un secrétaire, puis publie un compte rendu court listant décisions et responsables. Le module Réunions de Kotbo (offre Plus) crée l’événement Discord, gère les boutons de présence, pointe automatiquement les arrivées en vocal et synchronise les absences déjà déclarées',
      sections: [
        {
          h2: 'Préparer l’ordre du jour à l’avance',
          body: 'Une réunion sert à trancher des sujets qui bloquent à l’écrit, pas à lire les nouvelles du serveur à voix haute. Annonce la date au moins trois jours avant et collecte les sujets dans un fil dédié pour que chaque modérateur puisse proposer un point',
          points: [
            'Limite le programme à trois ou cinq points classés par priorité : si un sujet ne rentre pas dans les 45 minutes, il passe à l’écrit ou à la séance suivante',
            'Formule chaque point comme une question à trancher (« Faut-il passer les appels de ban sur formulaire ? ») plutôt qu’un thème flou (« Modération »)',
            'Demande aux absents prévus d’écrire leur avis sous le point concerné avant le début du vocal',
            'Désigne deux rôles dès l’ouverture : une personne qui garde l’œil sur l’horloge et une autre qui note les décisions',
          ],
          links: [
            { href: '/outils/timestamp-discord', label: 'Générer des horodatages Discord adaptés au fuseau de chacun' },
          ],
        },
        {
          h2: 'Ce que Discord gère nativement',
          body: 'Discord fournit déjà les briques de base pour réunir une équipe sans outil externe, à condition d’assembler deux ou trois salons privés réservés au staff',
          items: [
            {
              title: 'Événements planifiés Discord',
              body: 'Tu crées un événement lié au salon vocal staff avec un titre (100 caractères max), une description (1 000 caractères max) contenant l’ordre du jour et un bouton Intéressé pour prévenir l’équipe à l’heure dite',
            },
            {
              title: 'Salon vocal ou Conférence',
              body: 'Un salon vocal privé suffit pour moins de dix modérateurs. Au-delà, un salon de conférence (Stage) évite les bruits de fond grâce à la prise de parole sur demande',
            },
            {
              title: 'Fils de discussion et sondages',
              body: 'Un fil rattaché au salon texte du vocal garde les liens partagés pendant l’appel, et les sondages natifs Discord tranchent rapidement une question binaire',
            },
            {
              title: 'Ce qui manque sans bot',
              body: 'Discord n’enregistre ni qui était réellement présent en vocal, ni qui avait posé un congé, et ne relie pas les tâches décidées à un planning partagé',
            },
          ],
        },
        {
          h2: 'Animer la réunion vocale sans déborder',
          body: 'Une réunion bénévole qui dépasse une heure fatigue tout le monde et décourage les modérateurs de venir à la suivante. Découpe le temps avant même de lancer l’appel',
          steps: [
            {
              title: 'Tour d’ouverture (5 minutes)',
              body: 'Vérifie qui est excusé, valide l’ordre du jour et rappelle l’heure de fin prévue',
            },
            {
              title: 'Points de décision (25 minutes)',
              body: 'Traite les sujets dans l’ordre. Dès qu’un débat tourne en rond plus de cinq minutes, coupe et ouvre un vote écrit ou confie le sujet à deux personnes hors réunion',
            },
            {
              title: 'Retours rapides et climat d’équipe (10 minutes)',
              body: 'Laisse la parole aux modérateurs sur la charge des tickets, les cas difficiles ou le tutorat des nouveaux',
            },
            {
              title: 'Clôture et tâches (5 minutes)',
              body: 'Relis à voix haute chaque décision prise avec le nom du responsable et la date visée avant de raccrocher',
            },
          ],
        },
        {
          h2: 'Rédiger un compte rendu exploitable',
          body: 'Personne ne relit un pavé de cent lignes qui raconte qui a dit quoi. Un bon compte rendu tient en un message clair posté dans un salon en lecture seule pour le staff dans l’heure qui suit la fin du vocal',
          table: {
            caption: 'Trame type d’ordre du jour et de compte rendu staff sur Discord',
            headers: ['Bloc du message', 'Contenu à écrire', 'Exemple concret'],
            rows: [
              ['En-tête', 'Date, durée réelle, présents et excusés', 'Réunion 21/02 · 42 min · 7 présents, 2 excusés'],
              ['Décisions actées', 'Une ligne par règle ou choix validé', 'AutoMod : seuil de mentions abaissé de 8 à 5'],
              ['Actions à suivre', 'Quoi, qui s’en charge, pour quand', 'Réécrire le message d’accueil · @Lina · 26/02'],
              ['Points reportés', 'Sujets gardés pour la prochaine séance', 'Refonte des grades du pôle Animation'],
            ],
          },
        },
        {
          h2: 'Planifier et pointer avec Kotbo',
          body: 'Le module Réunions de Kotbo (inclus dans l’offre Plus à 5 € HT/mois, ou 2,50 € HT/mois à l’an) centralise la convocation, les réponses et le suivi des présences depuis le Planning du dashboard ou directement dans Discord. Il s’appuie sur un salon d’annonces et un salon vocal ou conférence définis dans la configuration staff',
          commands: [
            {
              name: '/meeting create title:<titre> date:<date> [description:<ordre_du_jour>]',
              body: 'Planifie la réunion (date au format YYYY-MM-DD HH:mm selon le fuseau du serveur), crée l’événement Discord, poste l’embed avec les boutons Présent, S’excuser et Absent, puis marque automatiquement Excusé les membres déjà en absence validée',
            },
            {
              name: '/meeting list',
              body: 'Affiche jusqu’à cinq réunions à venir ou en cours avec les horodatages Discord et leur statut',
            },
            {
              name: '/meeting checkin',
              body: 'Valide manuellement ta présence sur la réunion en cours ou prévue dans les six heures si tu écoutes sans micro ou depuis un autre salon',
            },
            {
              name: '/meeting sync',
              body: 'Resynchronise les absences du module Absences avec la réunion la plus proche dans les 24 heures',
            },
          ],
          points: [
            'Pointage vocal automatique : quand un membre du staff rejoint le salon vocal de réunion entre 30 minutes avant et 4 heures après l’heure prévue, Kotbo le passe automatiquement en Présent',
            'Suivi des absences relié : un clic sur S’excuser ouvre un formulaire court pour donner sa raison, et un membre marqué Absent sans justification crée une absence automatique d’une heure dans le calendrier',
            'Relais de début et fin : Kotbo envoie les rappels dans l’inbox du dashboard, puis tu crées les tâches décidées en séance directement depuis le même calendrier Planning',
          ],
          links: [
            { href: '/blog/absences-staff-discord', label: 'Relier les congés et disponibilités au planning staff' },
            { href: '/gestion-staff-discord', label: 'Découvrir toute la gestion du staff dans Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'À quelle fréquence organiser une réunion staff sur Discord ?',
          a: 'Une fois toutes les deux semaines ou une fois par mois suffit pour la majorité des serveurs. Si rien d’urgent n’est inscrit à l’ordre du jour 24 heures avant, annule la séance et garde les échanges à l’écrit',
        },
        {
          q: 'Comment prendre les présences automatiquement en vocal sur Discord ?',
          a: 'Discord ne le fait pas nativement. Avec le module Réunions de Kotbo, tout modérateur qui rejoint le salon vocal configuré entre 30 minutes avant et 4 heures après le début prévu est pointé Présent automatiquement',
        },
        {
          q: 'Où publier le compte rendu d’une réunion staff ?',
          a: 'Poste-le dans un salon texte réservé au staff en lecture seule ou dans le fil ouvert sous l’annonce de réunion, puis transforme chaque action décidée en tâche assignée dans le Planning',
        },
        {
          q: 'Que faire si plusieurs modérateurs sont absents le soir de la réunion ?',
          a: 'Recueille leurs avis à l’écrit sur l’ordre du jour avant le vocal et utilise le module Absences de Kotbo pour que les personnes en congé apparaissent déjà comme excusées sur l’annonce',
        },
      ],
    },
    en: {
      title: 'Discord Staff Meeting: Agenda, Voice & Minutes',
      h1: 'How to run a Discord staff meeting: agenda, attendance and minutes',
      description:
        'Run a focused Discord staff meeting: build an agenda, keep voice calls on track, log attendance and publish clear meeting minutes.',
      lead: 'A staff meeting without an agenda turns into a two-hour argument over one ban while absent moderators find out about new rules by accident. Posting three clear topics ahead of time and sharing tight minutes right after fixes both problems',
      tldr: 'To run a clean Discord staff meeting: open an agenda thread 48 hours early, cap the voice call at 45 minutes with a facilitator and a note-taker, then post concise minutes with owners and due dates. Kotbo’s Meetings module (Plus plan) creates the Discord event, adds RSVP buttons, auto-checks members in when they join voice and syncs approved time off',
      sections: [
        {
          h2: 'Prepare the agenda ahead of time',
          body: 'A voice meeting exists to resolve issues that drag on in text, not to read server updates aloud. Set the date at least three days in advance and open a thread where any moderator can submit a topic',
          points: [
            'Cap the agenda at three to five ranked items: anything that will not fit inside 45 minutes moves to text or the next session',
            'Write each item as a concrete question to decide rather than a vague label like Moderation',
            'Ask moderators who cannot attend to leave their position in the agenda thread before the call starts',
            'Assign two roles before starting: one person watches the clock and one person writes down decisions',
          ],
          links: [
            { href: '/en/tools/discord-timestamp-generator', label: 'Generate timezone-safe Discord timestamps for your invite' },
          ],
        },
        {
          h2: 'What Discord handles natively',
          body: 'Discord already includes the core building blocks for an internal team meeting if you combine a couple of staff-only channels',
          items: [
            {
              title: 'Discord Scheduled Events',
              body: 'Attach an event to your staff voice channel with a title (up to 100 characters), an agenda summary in the description (up to 1,000 characters) and an Interested button for start alerts',
            },
            {
              title: 'Voice or Stage channel',
              body: 'A standard private voice channel works well under ten people. Larger teams benefit from a Stage channel with hand-raise moderation to cut mic crosstalk',
            },
            {
              title: 'Threads and native polls',
              body: 'Use a thread under the announcement message for shared links during the call, and Discord polls for quick binary votes',
            },
            {
              title: 'What native Discord lacks',
              body: 'Discord does not track who actually showed up in voice, does not cross-check declared time off and does not turn decisions into tracked follow-up tasks',
            },
          ],
        },
        {
          h2: 'Keep the voice call on schedule',
          body: 'Volunteer staff burn out quickly when weekly calls drag past an hour. Break the meeting into fixed blocks before anyone unmutes',
          steps: [
            {
              title: 'Opening check (5 minutes)',
              body: 'Confirm who is excused, lock the order of topics and state the hard stop time',
            },
            {
              title: 'Decision blocks (25 minutes)',
              body: 'Work through ranked questions one by one. If a topic stalls after five minutes, move it to an async vote or assign two leads to draft a proposal',
            },
            {
              title: 'Team pulse check (10 minutes)',
              body: 'Give moderators space to flag ticket load, tough appeals or new-mod mentoring issues',
            },
            {
              title: 'Wrap-up and owners (5 minutes)',
              body: 'Read every agreed action aloud with the person responsible and target date before disconnecting',
            },
          ],
        },
        {
          h2: 'Write minutes people actually read',
          body: 'Nobody reads a transcript of who said what. Post a scannable summary inside a read-only staff minutes channel within an hour of hanging up',
          table: {
            caption: 'Copyable Discord staff meeting minutes layout',
            headers: ['Section', 'What goes in', 'Example entry'],
            rows: [
              ['Header', 'Date, actual length, present and excused', 'Meeting Feb 21 · 42 min · 7 present, 2 excused'],
              ['Decisions', 'One line per finalized rule or change', 'AutoMod mention cap lowered from 8 to 5'],
              ['Action items', 'Task, owner, deadline', 'Update welcome embed · @Lina · Feb 26'],
              ['Deferred items', 'Topics pushed to the next meeting', 'Events team rank structure review'],
            ],
          },
        },
        {
          h2: 'Schedule and track attendance with Kotbo',
          body: 'Kotbo’s Meetings module (included in the Plus plan at €5/mo excl. VAT, or €2.50/mo billed yearly) handles scheduling, Discord event creation, RSVP tracking and attendance from the Planning page or directly in Discord using your configured announcement and meeting voice channels',
          commands: [
            {
              name: '/meeting create title:<title> date:<YYYY-MM-DD HH:mm> [description:<agenda>]',
              body: 'Schedules the meeting in the server timezone, creates the Discord Scheduled Event, posts an announcement with Present, Excuse and Absent buttons, and marks staff already on approved leave as Excused',
            },
            {
              name: '/meeting list',
              body: 'Lists up to five upcoming or active staff meetings with dynamic Discord timestamps and statuses',
            },
            {
              name: '/meeting checkin',
              body: 'Manually records your Present status for an active meeting or one within a 6-hour window',
            },
            {
              name: '/meeting sync',
              body: 'Syncs declared absences from the Time off module into the nearest meeting within 24 hours',
            },
          ],
          points: [
            'Automatic voice check-in: joining the configured meeting voice channel between 30 minutes before and 4 hours after the start marks the staff member Present automatically',
            'Absence-aware RSVPs: clicking Excuse opens a quick reason modal, and an unexcused Absent response logs a 1-hour meeting absence on the shared Planning calendar',
            'Unified follow-up: turn meeting outcomes straight into assigned tasks on the same Planning calendar so action items do not vanish in chat scrollback',
          ],
          links: [
            { href: '/en/blog/discord-staff-leave-of-absence', label: 'How to manage staff time off cleanly on Discord' },
            { href: '/en/discord-staff-management', label: 'See the full Kotbo staff management suite' },
          ],
        },
      ],
      faq: [
        {
          q: 'How often should a Discord staff team hold meetings?',
          a: 'Every two weeks or once a month works for most active servers. If the agenda thread is empty 24 hours before the call, cancel the meeting and handle small updates in chat',
        },
        {
          q: 'Can Discord track staff meeting attendance automatically?',
          a: 'Not natively. With Kotbo’s Meetings module, staff who join the configured meeting voice channel within 30 minutes before to 4 hours after start time are checked in automatically, while RSVPs and approved absences sync on the announcement embed',
        },
        {
          q: 'Where should I post Discord staff meeting minutes?',
          a: 'Keep a read-only staff-minutes channel or thread under the meeting announcement so decisions stay searchable, and assign action items with due dates right after',
        },
        {
          q: 'What if key moderators cannot make the meeting time?',
          a: 'Collect their input in the agenda thread beforehand, rotate time slots occasionally for international teams, and log approved absences so nobody gets penalized for scheduled time off',
        },
      ],
    },
  },
};
