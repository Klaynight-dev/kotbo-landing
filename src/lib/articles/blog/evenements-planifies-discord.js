/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'evenements-planifies-discord', en: 'discord-scheduled-events' },
  date: '2027-02-27',
  author: 'Kotbo',
  modules: ['events'],
  series: 'discord',
  text: {
    fr: {
      title: 'Événements planifiés Discord : créer, promouvoir et rappeler',
      h1: 'Créer un événement planifié sur Discord : promotion, rappels et animations',
      description:
        'Guide des événements planifiés Discord : configuration native (vocal, conférence, ailleurs), limites de visibilité, rappels et animations avec Kotbo.',
      lead: 'Annoncer une soirée jeu ou un tournoi dans un simple message finit toujours par la même question dix minutes avant : « c’est à quelle heure déjà ? ». Les événements planifiés natifs de Discord règlent le fuseau horaire et le bouton Intéressé en haut de la liste des salons. Voici comment bien les créer, leurs limites, et comment Kotbo ajoute inscriptions, rappels et animations',
      tldr: 'Un événement planifié Discord (jusqu’à 100 actifs par serveur) s’affiche en haut des salons avec conversion automatique d’heure et alerte pour les membres « Intéressés ». Il ne gère ni inscriptions détaillées, ni formulaires, ni rappels en salon : Kotbo (module Événements gratuit) crée l’événement Discord en même temps que l’annonce d’inscription et anime quiz, CTF ou tournois.',
      sections: [
        {
          h2: 'Créer un événement planifié Discord',
          body: 'Tout membre ayant la permission Créer des événements (ou Administrateur) peut planifier un rendez-vous depuis le menu du serveur, en haut à gauche',
          steps: [
            { title: 'Choisis le lieu', body: 'Trois formats existent : un salon vocal (jusqu’à la capacité du vocal), un salon de conférence (serveur Communauté requis, pensé pour les conférences et Q&A) ou Ailleurs (lien ou lieu externe, 100 caractères max, idéal pour un stream Twitch ou une sortie IRL)' },
            { title: 'Renseigne titre, date et image', body: 'Saisis un nom (100 caractères max), l’heure de début, l’heure de fin (obligatoire pour Ailleurs), une description (1 000 caractères max) et une bannière de couverture' },
            { title: 'Partage le lien de l’événement', body: 'Une fois créé, copie le lien d’invitation de l’événement pour le coller dans ton salon #annonces : Discord génère une carte cliquable avec le bouton Intéressé' },
            { title: 'Démarre et termine au bon moment', body: 'En vocal ou en conférence, l’événement se clôture automatiquement peu après le départ de tout le monde. En format Ailleurs, un modérateur avec Gérer les événements doit cliquer sur Terminer manuellement' },
          ],
          links: [
            { href: '/blog/quiz-evenement-discord', label: 'Organiser un quiz, un CTF ou un tournoi sur Discord' },
          ],
        },
        {
          h2: 'Les limites des événements natifs',
          body: 'L’outil natif de Discord suffit pour afficher une date, mais il montre vite ses limites dès que tu organises une vraie animation',
          points: [
            'Pas d’événement privé natif : un événement Ailleurs est visible par tout le serveur. Pour restreindre à un rôle, rattache l’événement à un salon vocal ou de conférence que seuls ces rôles peuvent voir',
            'Plafond de 100 événements planifiés ou en cours simultanément sur un serveur',
            'Aucun formulaire ni file d’inscrits : le clic sur Intéressé ne collecte ni pseudo en jeu, ni équipe, ni confirmation ferme',
            'Un seul ping automatique au démarrage : pas de rappel en salon 24 heures ou 30 minutes avant, et aucune mécanique de quiz, de tournoi ou de points',
          ],
        },
        {
          h2: 'Promouvoir et rappeler sans spammer',
          body: 'Annoncer un événement trois jours à l’avance puis ne plus rien dire garantit une salle vide. Mieux vaut combiner l’événement natif avec deux repères simples',
          table: {
            caption: 'Plan type de promotion avant un événement Discord',
            headers: ['Moment', 'Action sur Discord', 'Outil adapté'],
            rows: [
              ['J-3 à J-7', 'Créer l’événement natif et poster l’annonce avec bouton d’inscription', 'Événement Discord + Événements Kotbo'],
              ['Dans l’annonce', 'Afficher l’heure dans le fuseau de chaque lecteur', 'Timestamp Discord (<t:...:F> et <t:...:R>)'],
              ['H-1 ou H-2', 'Publier un rappel dans le salon d’animation ou vocal écrit', 'Commande /reminder create ou Planifications Kotbo'],
              ['Heure H', 'Démarrer l’événement Discord et lancer l’animation', 'Bouton Démarrer + pilotage Kotbo (quiz, CTF, tournoi)'],
            ],
          },
          links: [
            { href: '/blog/horodatage-discord-timestamp', label: 'Écrire une date qui s’adapte au fuseau de chaque membre' },
            { href: '/outils/timestamp-discord', label: 'Générer un timestamp Discord en un clic' },
          ],
        },
        {
          h2: 'Créer l’événement et inscrire avec Kotbo',
          body: 'Le module Événements & quiz de Kotbo est gratuit. Depuis dash.kotbo.fr, page Événements, tu crées un événement personnalisé ou un tournoi sans ressaisir deux fois les informations',
          steps: [
            { title: 'Crée un événement ou un tournoi', body: 'Choisis Événement personnalisé (soirée, atelier, stream, rencontre) ou Tournoi (élimination simple, double ou poules, BO1 à BO7 avec tableau public)' },
            { title: 'Relie un formulaire si besoin', body: 'Associe un formulaire personnalisé pour demander un pseudo en jeu, un rôle ou une équipe au moment du clic sur S’inscrire' },
            { title: 'Coche Créer l’événement sur Discord', body: 'En indiquant une date de début et un lieu, Kotbo crée automatiquement l’événement planifié natif sur ton serveur en publiant l’annonce' },
            { title: 'Publie l’annonce avec bouton', body: 'Kotbo envoie l’embed dans ton salon d’annonces avec le timestamp, le bouton S’inscrire et un bouton direct vers l’événement planifié Discord' },
          ],
        },
        {
          h2: 'Rappels et animations pendant le direct',
          body: 'Quand les membres sont là, Kotbo gère à la fois les rappels préparés par le staff et les formats interactifs que Discord ne propose pas nativement',
          commands: [
            { name: '/reminder create time:<délai> message:<texte>', body: 'Programme un rappel dans un salon où tu peux écrire (ou en MP) avec un délai comme 30m ou 2h, ou une date exacte' },
            { name: '/reminder list', body: 'Affiche tes rappels actifs et leur échéance pour vérifier qu’un rappel d’événement est bien programmé' },
            { name: '/reminder delete id:<rappel>', body: 'Annule un rappel si l’événement change d’horaire' },
            { name: '/event resultat', body: 'Affiche à chaque participant ses propres résultats à un quiz Kotbo en message privé éphémère' },
          ],
        },
        {
          h2: 'Récupérer un événement modifié ou annulé',
          body: 'Une date qui bouge après publication crée de la confusion si la carte Discord et l’annonce du salon disent deux heures différentes',
          points: [
            'Mets à jour la date dans l’éditeur Kotbo puis clique sur Republier l’annonce pour actualiser l’embed dans le salon',
            'Si tu supprimes l’événement dans Kotbo, l’événement planifié Discord associé est aussi nettoyé quand il a été créé par Kotbo',
            'Pour les quiz et CTF, tu peux fixer un déclencheur planifié afin que l’animation démarre à l’heure dite même si l’organisateur a deux minutes de retard',
          ],
        },
      ],
      faq: [
        {
          q: 'Comment créer un événement planifié sur Discord ?',
          a: 'Ouvre le menu du serveur en haut à gauche, clique sur Créer un événement, choisis un salon vocal, un salon de conférence ou un lieu externe, puis ajoute le titre, la date et une description. Avec Kotbo, l’événement Discord peut être créé automatiquement en publiant ton événement depuis le dashboard',
        },
        {
          q: 'Comment rendre un événement planifié Discord privé pour un rôle ?',
          a: 'Discord ne propose pas de case « événement privé ». Pour le réserver à un rôle, crée l’événement dans un salon vocal ou de conférence dont l’accès est limité à ce rôle : seuls les membres autorisés verront l’événement',
        },
        {
          q: 'Les membres reçoivent-ils un rappel automatique avant un événement Discord ?',
          a: 'Discord notifie les membres ayant cliqué sur Intéressé au moment où l’événement commence, mais n’envoie pas de message dans un salon avant l’heure. Pour un rappel en salon, programme-le avec /reminder create ou Planifications dans Kotbo',
        },
        {
          q: 'Quelle est la limite d’événements planifiés sur un serveur Discord ?',
          a: 'Un serveur Discord peut avoir au maximum 100 événements planifiés ou en cours en même temps',
        },
        {
          q: 'Le module Événements de Kotbo est-il gratuit ?',
          a: 'Oui. La création d’événements personnalisés, de quiz, de CTF, de tournois et la création automatique de l’événement planifié Discord font partie de l’offre gratuite de Kotbo',
        },
      ],
    },
    en: {
      title: 'Discord Scheduled Events: Setup, Promotion & Reminders',
      h1: 'How to create and promote Discord scheduled events, with reminders and live activities',
      description:
        'Discord scheduled events guide: native setup (voice, stage, external), visibility limits, avoiding empty rooms, and adding sign-ups and reminders with Kotbo.',
      lead: 'Posting a game night or tournament in a chat channel always ends with someone asking “Wait, what time is this in my timezone?” ten minutes before start. Discord’s native Scheduled Events pin the countdown at the top of the channel list and handle timezone math automatically. Here is how to set them up, where they fall short, and how Kotbo adds sign-up forms, reminders and live activities',
      tldr: 'Discord Scheduled Events (capped at 100 active or scheduled events per server) convert timezones automatically and ping members who click Interested, but offer no sign-up forms, pre-event channel reminders or interactive games. Kotbo’s free Events module creates the Discord event alongside a sign-up embed and runs quizzes, CTFs or tournaments.',
      sections: [
        {
          h2: 'Create a Discord scheduled event',
          body: 'Anyone with the Create Events permission (or Administrator) can schedule an event from the server dropdown menu at the top left',
          steps: [
            { title: 'Pick the location type', body: 'Choose a Voice Channel (subject to channel capacity), a Stage Channel (requires Community mode, built for talks and AMAs), or Somewhere Else (an external URL or text location up to 100 characters, which requires an end time)' },
            { title: 'Fill in title, schedule and cover', body: 'Add an event name (up to 100 characters), start date and time, optional description (up to 1,000 characters) and a cover image' },
            { title: 'Share the event card', body: 'Copy the event invite link and paste it into #announcements so Discord renders an interactive card with an Interested button' },
            { title: 'Start and close cleanly', body: 'Voice and Stage events automatically mark themselves Completed shortly after everyone leaves. External events stay active until a moderator with Manage Events ends them manually' },
          ],
          links: [
            { href: '/en/blog/discord-quiz-event-bot', label: 'Run a Discord quiz, CTF or tournament with sign-ups' },
          ],
        },
        {
          h2: 'Native scheduled event limits',
          body: 'Discord’s built-in calendar works well for showing a date and time, yet four limitations show up as soon as you run structured community nights',
          points: [
            'No native private toggle: external events are always visible to the whole server. To restrict an event to one role, attach it to a Voice or Stage channel that only that role can view',
            '100-event server cap: Discord allows at most 100 scheduled or active events on a server at once',
            'No structured sign-ups: Interested only tracks casual interest without collecting in-game names, team rosters or custom answers',
            'No pre-event channel reminders or activities: Discord only pings Interested members at start time and offers no built-in quiz, bracket or game mechanics',
          ],
        },
        {
          h2: 'Promote and remind without spam',
          body: 'Dropping one announcement three days early and staying quiet until start time usually leaves voice channels empty. Combine the native event card with two simple touchpoints',
          table: {
            caption: 'Simple promotion schedule for a Discord community event',
            headers: ['Timing', 'What to post', 'Tool to use'],
            rows: [
              ['3 to 7 days before', 'Create the native event and post a sign-up announcement', 'Discord Scheduled Event + Kotbo Events'],
              ['Inside the post', 'Show start time in every member’s local timezone', 'Discord timestamp (<t:...:F> and <t:...:R>)'],
              ['1 to 2 hours before', 'Post a short reminder in the lobby or event channel', 'Kotbo /reminder create or Schedules'],
              ['At start time', 'Start the Discord event and launch the activity', 'Discord Start Event + Kotbo live control'],
            ],
          },
          links: [
            { href: '/en/blog/discord-timestamp-format', label: 'Format dynamic timestamps that convert to each user’s timezone' },
            { href: '/en/tools/discord-timestamp-generator', label: 'Generate Discord timestamps online' },
          ],
        },
        {
          h2: 'Auto-create events and sign-ups in Kotbo',
          body: 'Kotbo’s Events & quizzes module is free. On dash.kotbo.fr under Events, you can prepare an event once and avoid duplicating work between your announcement and Discord’s calendar',
          steps: [
            { title: 'Pick Custom Event or Tournament', body: 'Choose a custom event (watch party, stream, meetup) or a tournament (single elimination, double elimination or groups, BO1 to BO7 with a public bracket page)' },
            { title: 'Attach a sign-up form if needed', body: 'Link one of your custom forms so clicking Sign up asks for a game tag, team name or availability before registering' },
            { title: 'Keep Create event on Discord enabled', body: 'When you set a start date and location, Kotbo creates the matching native Discord Scheduled Event on publish' },
            { title: 'Publish the announcement', body: 'Kotbo posts the announcement embed in your chosen channel with a Sign up button and a direct link button to the Discord Scheduled Event' },
          ],
        },
        {
          h2: 'Reminders and live activities',
          body: 'When members show up, Kotbo handles staff reminders ahead of time and interactive formats inside Discord',
          commands: [
            { name: '/reminder create time:<when> message:<text>', body: 'Schedules a reminder in a channel you can post in (or your DMs) using a relative delay like 30m or 2h, or a specific date and time' },
            { name: '/reminder list', body: 'Lists your active scheduled reminders so you can confirm an event ping is queued' },
            { name: '/reminder delete id:<reminder>', body: 'Cancels a queued reminder if an event is rescheduled' },
            { name: '/event resultat', body: 'Lets each quiz participant view their own score privately in chat' },
          ],
        },
        {
          h2: 'Keeping dates synced after edits',
          body: 'Moving an event’s start time after publishing causes confusion if the announcement embed and the Discord calendar disagree',
          points: [
            'Update the date in Kotbo’s event editor and click Repost announcement to refresh the announcement in your channel',
            'If you delete an event in Kotbo, the linked Discord Scheduled Event created by Kotbo is cleaned up too',
            'For Kotbo quizzes and CTFs, you can set a scheduled trigger so the event launches on time even if a host is running two minutes late',
          ],
        },
      ],
      faq: [
        {
          q: 'How do you create a scheduled event on Discord?',
          a: 'Open your server’s top-left dropdown menu, select Create Event, choose a Voice Channel, Stage Channel or Somewhere Else, then enter the title, start time and description. With Kotbo, publishing an event or tournament from the dashboard can create the Discord event automatically',
        },
        {
          q: 'Can you make a Discord scheduled event private to a specific role?',
          a: 'Discord has no private event toggle, and external events are visible to everyone. To restrict visibility, tie the event to a Voice or Stage channel that only the target role has permission to view',
        },
        {
          q: 'Do Discord scheduled events send reminders in a channel?',
          a: 'No. Discord sends a notification only to users who clicked Interested when the event starts. To post a heads-up in a text channel an hour before, use /reminder create or Schedules in Kotbo',
        },
        {
          q: 'How many scheduled events can a Discord server have?',
          a: 'A single Discord server can hold up to 100 scheduled or active events at the same time',
        },
        {
          q: 'Is Kotbo’s Events module free?',
          a: 'Yes. Custom events, quizzes, CTFs, tournaments and automatic Discord Scheduled Event creation are all included in Kotbo’s free tier',
        },
      ],
    },
  },
};
