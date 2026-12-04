/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'saint-valentin-serveur-discord', en: 'discord-valentines-day-event' },
  date: '2027-02-03',
  author: 'Kotbo',
  modules: ['events', 'giveaways'],
  series: 'community',
  text: {
    fr: {
      title: 'Saint-Valentin sur Discord : idées d’animations',
      h1: 'Animer un serveur Discord pour la Saint-Valentin : événements, quiz et tirages',
      description:
        'Idées d’animations de Saint-Valentin pour un serveur Discord : quiz en duo, tournoi 2v2, chasse aux indices, giveaways filtrés et confessions encadrées.',
      lead: 'Les événements saisonniers relancent un serveur en plein mois de février, mais la Saint-Valentin met vite mal à l’aise si tout tourne autour des couples. Les meilleures animations fonctionnent aussi entre amis, en duo aléatoire ou en solo : tournois 2v2, quiz à thème, chasse aux indices ou tirages au sort. Voici ce que Discord gère en natif et comment monter l’événement avec Kotbo',
      tldr: 'Appuie-toi sur les Événements planifiés et Sondages natifs de Discord pour fixer le rendez-vous, puis utilise les modules gratuits Événements & quiz et Giveaways de Kotbo pour lancer un tournoi 2v2, un quiz thématique, un CTF de Saint-Valentin ou un giveaway protégé contre les doubles comptes',
      sections: [
        {
          h2: 'Les outils Discord pour le 14 février',
          body: 'Avant d’ajouter des salons temporaires partout, deux fonctions natives de Discord posent le décor gratuitement',
          points: [
            'Événements planifiés : crée un événement pour ta soirée du 14 février ou du week-end, avec heure locale convertie automatiquement pour chaque membre et bouton « Intéressé »',
            'Sondages natifs : demande une semaine avant quel format la communauté préfère (tournoi 2v2, blind test, quiz ou soirée jeux de société)',
            'Rôle de notification optionnel : laisse les membres volontaires prendre un rôle @Événements avant d’envoyer des rappels, pour ne pas pinger @everyone',
          ],
        },
        {
          h2: 'Événements, quiz et tournois en duo',
          body: 'Dans Kotbo, le module Événements & quiz (gratuit) regroupe quatre formats prêts à configurer depuis dash.kotbo.fr/events, avec annonce automatique dans le salon choisi et création optionnelle de l’événement Discord',
          items: [
            {
              title: 'Tournoi 2v2 de Saint-Valentin (TOURNAMENT)',
              body: 'Choisis une taille d’équipe de 2 joueurs, un format élimination directe, double élimination ou poules, et un format BO1 à BO7. Les duos s’inscrivent via bouton ou formulaire lié et suivent le tableau sur la page publique',
            },
            {
              title: 'Quiz duos célèbres ou culture pop (QUIZ)',
              body: 'Prépare 10 à 20 questions à choix multiples (ou importe un fichier CSV), anime-les en direct avec boutons dans Discord ou depuis la page web du quiz, et laisse chaque joueur consulter son score via /event resultat',
            },
            {
              title: 'Chasse aux cœurs en énigmes (CTF)',
              body: 'Cache des mots de passe dans tes salons, annonces ou images thématiques : chaque membre valide ses trouvailles avec /ctf claim flag:<flag> pour marquer des points et gagner de l’XP ou un rôle souvenir',
            },
            {
              title: 'Soirée vocal ou échange de cartes (CUSTOM)',
              body: 'Publie une annonce avec bouton d’inscription et formulaire personnalisé pour recenser les participants d’une soirée jeux ou d’un tirage « binôme secret »',
            },
          ],
          links: [
            { href: '/blog/quiz-evenement-discord', label: 'Guide complet pour créer et piloter un quiz ou un CTF Kotbo' },
          ],
        },
        {
          h2: 'Tirages au sort sans faux comptes',
          body: 'Un giveaway de Saint-Valentin (deux clés de jeu coop, un abonnement Nitro ou des pièces RPG) attire toujours des comptes jetables s’il reste ouvert à tout le monde. Le module Giveaways de Kotbo (gratuit) filtre les participations avant et après le tirage',
          commands: [
            {
              name: '/giveaway lancer lot:<lot> gagnants:2 duree:2880',
              body: 'Lance un tirage sur 48 heures avec deux gagnants (ou un lot double). Ajoute anciennete_compte, anciennete_membre, niveau ou messages_min pour écarter les arrivées du jour même',
            },
            {
              name: 'Options evenement:oui et validation:oui',
              body: 'Crée en même temps l’événement planifié Discord pour l’heure du tirage et exige qu’un membre du staff valide les gagnants avant remise du lot',
            },
          ],
          points: [
            'Active « Une personne, une entrée » dans la configuration des giveaways pour que les doubles comptes liés ne multiplient pas les chances',
            'Tu peux aussi offrir des pièces, de l’XP ou un objet RPG créé pour l’occasion directement dans les options du giveaway',
          ],
          links: [
            { href: '/blog/giveaway-discord-sans-triche', label: 'Régler les conditions anti-triche d’un giveaway Kotbo' },
          ],
        },
        {
          h2: 'Confessions encadrées et mini-jeux',
          body: 'Pour occuper la semaine sans monopoliser le staff chaque soir, deux fonctions gratuites du module Salons fun tournent toutes seules avec des garde-fous',
          items: [
            {
              title: 'Boîte à mots doux anonymes (/confession envoyer)',
              body: 'Ouvre un salon temporaire avec /confession salon pour laisser les membres poster des messages d’amitié ou de remerciement numérotés. Un admin garde les commandes /confession reveler et /confession supprimer en cas de dérapage, plus un délai anti-spam par membre',
            },
            {
              title: 'Salon Emoji uniquement ou Rébus emoji',
              body: 'Active temporairement un salon où seuls les emojis passent (cœurs, roses, rébus de films romantiques ou duos célèbres) : le bot supprime automatiquement le reste sans intervention des modérateurs',
            },
          ],
          links: [
            { href: '/blog/confession-anonyme-discord', label: 'Configurer un salon de confessions modéré sur Kotbo' },
          ],
        },
        {
          h2: 'Programme clé en main sur trois jours',
          body: 'Plutôt que d’improviser le 14 février au soir, cale trois temps courts répartis du vendredi au dimanche, avec un seul rôle souvenir pour ceux qui participent',
          table: {
            caption: 'Calendrier type pour un week-end de Saint-Valentin sur Discord',
            headers: ['Moment', 'Animation', 'Module Kotbo', 'Règle simple à poser'],
            rows: [
              ['Vendredi 18 h', 'Ouverture des mots doux anonymes + Giveaway 48 h', 'Salons fun + Giveaways', 'Messages bienveillants uniquement, aucun pseudo réel cité sans accord'],
              ['Samedi 21 h', 'Quiz duos célèbres ou tournoi 2v2', 'Événements & quiz', 'Inscriptions solo acceptées : le staff forme des duos tirés au sort'],
              ['Dimanche 20 h', 'Clôture du giveaway + chasse aux indices finale', 'Giveaways + Événements (CTF)', 'Annonce des gagnants en public puis archivage des salons temporaires le lundi'],
            ],
          },
          points: [
            'Garde toutes les animations centrées sur les duos de jeu, l’amitié ou l’humour si ton serveur accueille des mineurs : évite les salons « rencontres » non modérés',
            'Archive les salons éphémères dès le lundi suivant pour garder une liste de salons propre',
          ],
        },
      ],
      faq: [
        {
          q: 'Quelles animations de Saint-Valentin fonctionnent sur un serveur gaming ou communautaire ?',
          a: 'Les formats qui marchent le mieux restent accessibles à tous : un tournoi 2v2 (avec tirage de duos pour les joueurs solo), un quiz sur des duos célèbres, une chasse aux indices CTF ou un giveaway de jeux coop',
        },
        {
          q: 'Comment organiser un tournoi en duo sur Discord ?',
          a: 'Dans Kotbo, ouvre Événements → Nouvel événement → Tournoi, règle la taille d’équipe sur 2 et choisis le format (élimination directe, double élimination ou poules) puis publie l’annonce avec inscription',
        },
        {
          q: 'Les modules Événements et Giveaways de Kotbo sont-ils gratuits ?',
          a: 'Oui. Les quiz, tournois, CTF, événements avec formulaire d’inscription, giveaways avec conditions anti-doubles-comptes et jeux de salon font partie de l’offre gratuite',
        },
        {
          q: 'Comment éviter les abus dans un salon de messages anonymes de Saint-Valentin ?',
          a: 'Configure un délai entre deux envois et un salon de log staff avec /confession salon. Chaque message reçoit un numéro, et un administrateur peut supprimer un message ou en révéler l’auteur en cas d’abus',
        },
        {
          q: 'Faut-il créer des salons permanents pour la Saint-Valentin ?',
          a: 'Non. Ouvre un ou deux salons dédiés pour le week-end, puis supprime-les ou archive-les le lundi suivant afin de ne pas laisser de salons morts dans ton serveur',
        },
      ],
    },
    en: {
      title: 'Discord Valentine’s Day Event Ideas & Giveaways',
      h1: 'Discord Valentine’s Day event ideas: quizzes, 2v2 tournaments and giveaways',
      description:
        'Practical Discord Valentine’s Day event ideas: themed trivia, 2v2 tournaments, clue hunts, alt-proof giveaways and moderated anonymous notes using Kotbo.',
      lead: 'Seasonal events wake up quiet servers in mid-February, yet Valentine’s Day themes fall flat if everything caters only to couples. The events that pull the highest turnout work equally well for friends, random pairs and solo players: 2v2 brackets, themed trivia, clue hunts and clean giveaways. Here is what Discord offers natively and how to run the weekend with Kotbo',
      tldr: 'Use Discord Scheduled Events and native Polls to set the time and format, then run a 2v2 tournament, themed quiz, clue-hunt CTF or alt-proof giveaway using Kotbo’s free Events & quizzes and Giveaways modules',
      sections: [
        {
          h2: 'Native Discord tools for Feb 14',
          body: 'Before spinning up temporary channels, two built-in Discord features cover scheduling and discovery for free',
          points: [
            'Scheduled Events: publish your Friday or Saturday session ahead of time so Discord converts the start time to each member’s timezone and notifies everyone who clicked Interested',
            'Native Polls: run a quick poll a week prior to let members pick between trivia, a 2v2 bracket, party games or a movie night',
            'Opt-in ping role: let members grab an @Events role before sending reminders instead of pinging @everyone',
          ],
        },
        {
          h2: 'Quizzes, 2v2 brackets and clue hunts',
          body: 'Kotbo’s Events & quizzes module (free) includes four ready-to-run formats under dash.kotbo.fr/events, complete with Discord announcement buttons and optional Scheduled Event creation',
          items: [
            {
              title: 'Valentine’s 2v2 tournament (TOURNAMENT)',
              body: 'Set team size to 2, pick Single Elimination, Double Elimination or Groups with BO1 to BO7 series, attach a sign-up form if needed and share the live public bracket page',
            },
            {
              title: 'Famous duos or pop-culture quiz (QUIZ)',
              body: 'Build 10 to 20 multiple-choice rounds (or import questions via CSV), advance questions live with Discord buttons or the web quiz view, and let players check their own score with /event resultat',
            },
            {
              title: 'Heart or clue hunt (CTF)',
              body: 'Hide codes across channels, announcements or themed graphics. Members submit each flag using /ctf claim flag:<flag> to climb the scoreboard and earn XP or a souvenir role',
            },
            {
              title: 'Game night or card swap sign-ups (CUSTOM)',
              body: 'Post an announcement embed with a one-click registration button and optional custom form for co-op game nights or community gift swaps',
            },
          ],
          links: [
            { href: '/en/blog/discord-quiz-event-bot', label: 'How to set up quizzes, CTFs and registration events in Kotbo' },
          ],
        },
        {
          h2: 'Alt-proof Valentine’s giveaways',
          body: 'Prizes like co-op game keys, Nitro or server currency attract throwaway accounts if anyone can enter. Kotbo’s Giveaways module (free) verifies requirements both on click and before drawing winners',
          commands: [
            {
              name: '/giveaway start prize:<prize> winners:2 duration:2880',
              body: 'Runs a 48-hour draw for two winners (or a duo prize). Add account_age, member_age, level or min_messages straight on the command to block fresh accounts',
            },
            {
              name: 'Add event:true and validation:true',
              body: 'Creates a matching Discord Scheduled Event for draw time and holds winners for staff approval before handing out prizes',
            },
          ],
          points: [
            'Turn on “One person, one entry” in Giveaways configuration so linked alt accounts only get a single ticket',
            'You can also award coins, RPG XP or a custom Valentine’s RPG item directly inside the giveaway',
          ],
          links: [
            { href: '/en/blog/cheat-proof-discord-giveaway', label: 'Block throwaway accounts in Discord giveaways' },
          ],
        },
        {
          h2: 'Optional anonymous notes and games',
          body: 'To keep channels lively all weekend without moderators hosting every hour, two free Fun channels features run themselves with moderation safeguards',
          items: [
            {
              title: 'Moderated appreciation notes (/confession send)',
              body: 'Set up a weekend channel with /confession setup so members can send numbered anonymous shout-outs to friends. Admins keep per-user cooldowns, a private staff log, plus delete and reveal commands if anyone crosses the line',
            },
            {
              title: 'Emoji-only or Emoji riddle channel',
              body: 'Open a themed channel where Kotbo removes non-emoji replies automatically, or generate emoji riddles for famous pairs and movies',
            },
          ],
          links: [
            { href: '/en/blog/discord-anonymous-confession-bot', label: 'Set up a moderated anonymous notes channel' },
          ],
        },
        {
          h2: 'A ready-to-run three-day schedule',
          body: 'Instead of scrambling on February 14 evening, run three lightweight blocks from Friday to Sunday and clean up temporary channels on Monday',
          table: {
            caption: 'Sample three-day Valentine’s weekend schedule for Discord',
            headers: ['Day', 'Activity', 'Kotbo module', 'Guardrail to announce'],
            rows: [
              ['Friday 18:00', 'Open anonymous shout-outs + launch 48h giveaway', 'Fun channels + Giveaways', 'Friendly notes only; no real-life names or dating pitches'],
              ['Saturday 21:00', 'Famous duos quiz or 2v2 tournament', 'Events & quizzes', 'Allow solo sign-ups and pair random teammates fairly'],
              ['Sunday 20:00', 'Giveaway draw + short clue-hunt finale', 'Giveaways + Events (CTF)', 'Announce winners publicly and archive weekend channels on Monday'],
            ],
          },
          points: [
            'Keep themes centered on gaming duos, friendship and inside jokes if your community includes minors, avoiding unmoderated matchmaking channels',
            'Archive temporary channels Monday morning so your sidebar stays clean',
          ],
        },
      ],
      faq: [
        {
          q: 'What Valentine’s Day events work on a gaming or general Discord server?',
          a: 'Inclusive formats get the highest participation: 2v2 tournaments with solo matchmaking, pop-culture duos trivia, clue-hunt CTFs and co-op game giveaways',
        },
        {
          q: 'How do I run a 2v2 tournament on Discord?',
          a: 'In Kotbo, open Events → New event → Tournament, set team size to 2, choose Single Elimination, Double Elimination or Groups, and publish the Discord sign-up message',
        },
        {
          q: 'Are Kotbo’s Events and Giveaways modules free?',
          a: 'Yes. Quizzes, tournaments, CTFs, custom registration events, filtered giveaways and Fun channel games are all included in the free tier',
        },
        {
          q: 'How do I keep anonymous Valentine’s notes safe from spam or harassment?',
          a: 'Configure a per-member cooldown and a private staff log channel using /confession setup. Every post gets a number, and admins can delete posts or reveal the sender if rules are broken',
        },
        {
          q: 'Should I keep Valentine’s channels open after February 14?',
          a: 'No. Archive or delete seasonal channels the following Monday so inactive event channels do not clutter your server layout',
        },
      ],
    },
  },
};
