/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'sondage-discord', en: 'discord-polls' },
  date: '2027-03-03',
  author: 'Kotbo',
  modules: ['polls'],
  series: 'discord',
  text: {
    fr: {
      title: 'Sondage Discord : outil natif, votes staff et suggestions',
      h1: 'Faire un sondage sur Discord : outil natif, sondages staff et suggestions',
      description:
        'Comment faire un sondage Discord natif (10 options, 7 jours max, non anonyme), puis quand passer aux sondages staff ou aux suggestions structurées avec Kotbo.',
      lead: 'Pour trancher une date de tournoi ou demander l’avis du serveur, Discord intègre des sondages natifs dans chaque salon texte. Ils restent toutefois publics, courts et figés sur des choix prédéfinis. Voici comment bien les régler, et quand utiliser les Sondages staff ou les Suggestions de Kotbo',
      tldr: 'Un sondage natif Discord accepte jusqu’à 10 réponses (55 caractères chacune), une question de 300 caractères et une durée de 1 heure à 1 semaine, avec votants visibles. Pour des votes d’équipe cachés jusqu’au vote et pondérés par grade, passe par Sondages staff (Plus) ; pour des idées des membres, utilise Suggestions (gratuit).',
      sections: [
        {
          h2: 'Créer un sondage natif sur Discord',
          body: 'La création d’un sondage natif se fait directement dans la barre de saisie d’un salon où tu disposes de la permission Envoyer des sondages',
          steps: [
            { title: 'Ouvre le créateur de sondage', body: 'Clique sur le bouton + à gauche du champ texte puis sélectionne Créer un sondage' },
            { title: 'Rédige question et réponses', body: 'Saisis une question (300 caractères max) et entre 2 et 10 propositions (55 caractères max par réponse), avec un emoji facultatif devant chacune' },
            { title: 'Choisis choix unique ou multiple', body: 'Coche Autoriser plusieurs réponses si les membres peuvent voter pour plusieurs créneaux ou plusieurs jeux à la fois' },
            { title: 'Fixe la durée et publie', body: 'Sélectionne une durée parmi les préréglages de Discord (1 h, 4 h, 8 h, 24 h par défaut, 3 jours ou 1 semaine) puis clique sur Publier. Tu peux clore le sondage plus tôt depuis son menu, mais pas allonger sa durée après coup' },
          ],
        },
        {
          h2: 'Limites des sondages natifs Discord',
          body: 'Pour un vote communautaire simple, l’outil natif suffit largement. Dès qu’un vote touche à la modération ou à des idées ouvertes, quatre limites apparaissent',
          points: [
            'Votes jamais anonymes : n’importe quel membre qui lit le salon peut cliquer sur les résultats pour voir quel compte a voté pour quelle option',
            'Durée figée à 7 jours maximum : impossible de laisser un vote ouvert un mois, ni de prolonger l’échéance après publication',
            'Choix imposés à l’avance : un sondage natif empêche les membres de proposer leurs propres idées et n’offre aucun suivi de statut par le staff',
            'Aucun vote pondéré ni masquage avant vote : en réunion d’équipe, voir les résultats en direct influence les modérateurs qui n’ont pas encore voté',
          ],
          links: [
            { href: '/blog/doubles-comptes-votes-discord', label: 'Limiter la triche des doubles comptes sur tes votes Discord' },
          ],
        },
        {
          h2: 'Sondage, suggestion ou vote staff',
          body: 'Sépare trois usages qui ne doivent pas vivre au même endroit : un vote rapide en salon, une boîte à idées ouverte et une décision d’équipe',
          table: {
            caption: 'Quel outil choisir selon le type de vote sur Discord',
            headers: ['Critère', 'Sondage natif Discord', 'Kotbo Suggestions (gratuit)', 'Kotbo Sondages staff (Plus)'],
            rows: [
              ['Qui crée les choix', 'L’auteur du sondage (2 à 10 options)', 'Les membres via /suggest ou formulaire', 'Le staff depuis le dashboard'],
              ['Résultats visibles avant vote', 'Oui, en direct avec noms des votants', 'Compteurs publics, détail réservé au staff en option', 'Cachés jusqu’à ce que le membre staff ait voté'],
              ['Pondération des voix', '1 compte = 1 voix', '1 compte = 1 voix (pour ou contre)', 'Pondéré par grade staff si configuré'],
              ['Garde-fous anti-abus', 'Permissions du salon uniquement', 'Rôles, délai, âge du compte et du membre', 'Accès restreint aux membres du staff'],
              ['Suivi après clôture', 'Aucun', 'Statut (Approuvée, Refusée, En cours, Mise en place) + réponse', 'Historique ouvert / fermé dans Gestion du staff'],
            ],
          },
        },
        {
          h2: 'Décider en équipe avec Sondages staff',
          body: 'Dans Kotbo (offre Plus), l’onglet Sondages de la page Gestion du personnel sur dash.kotbo.fr évite les votes perdus au milieu d’un salon staff ou biaisés par les premiers avis',
          items: [
            { title: 'Résultats masqués avant de voter', body: 'Un modérateur ne voit les pourcentages qu’après avoir enregistré son propre vote, ou une fois le sondage clos' },
            { title: 'Pondération par grade', body: 'Chaque rôle de ta hiérarchie staff peut porter un poids défini selon la structure de ton équipe' },
            { title: 'Clôture planifiée ou manuelle', body: 'Fixe une date et une heure de fermeture, ou clôture immédiatement quand l’équipe s’est exprimée' },
            { title: 'Rappel des votes en attente', body: 'La vue d’ensemble affiche un badge avec le nombre de sondages ouverts auxquels tu n’as pas encore répondu' },
          ],
          links: [
            { href: '/gestion-staff-discord', label: 'Découvrir les outils de gestion du staff sur Discord' },
          ],
        },
        {
          h2: 'Recueillir les idées par Suggestions',
          body: 'Si tu veux demander à ta communauté quoi améliorer plutôt que de l’enfermer dans trois options, passe au module Suggestions (gratuit dans Kotbo). Chaque idée arrive proprement avec un bouton Pour et un bouton Contre',
          commands: [
            { name: '/suggest suggestion:<idée> titre:<titre> categorie:<catégorie>', body: 'Publie une idée structurée dans le salon dédié, ou ouvre la fenêtre de formulaire si le champ suggestion reste vide' },
            { name: '/suggestion-config enable channel:<salon>', body: 'Active le module Suggestions et choisit le salon de publication' },
            { name: '/suggestion-config send-embed channel:<salon>', body: 'Poste un message explicatif avec un bouton Soumettre une suggestion pour les membres qui n’utilisent pas les commandes slash' },
          ],
          links: [
            { href: '/blog/salon-suggestion-discord', label: 'Configurer un salon suggestion complet avec statuts et réponses' },
          ],
        },
        {
          h2: 'Bonnes pratiques pour des votes utiles',
          body: 'Un sondage mal formulé donne toujours des résultats impossibles à appliquer',
          points: [
            'Évite les questions doubles (« Veux-tu un tournoi Valorant samedi à 21 h ? ») : sépare le jeu, le jour et l’heure ou propose des créneaux précis',
            'Ajoute toujours une option neutre ou « Sans avis » sur les votes communautaires pour ne pas forcer les curieux à cliquer au hasard',
            'Retire la permission Envoyer des sondages aux salons de discussion générale si les membres spamment des sondages hors-sujet, et garde-la dans un salon dédié ou pour certains rôles',
            'Annonce toujours ce que tu fais du résultat une fois le sondage terminé : un vote sans suite décourage les prochains participants',
          ],
        },
      ],
      faq: [
        {
          q: 'Comment faire un sondage sur Discord sans bot ?',
          a: 'Dans n’importe quel salon où tu as la permission Envoyer des sondages, clique sur le bouton + à gauche de la barre de message puis sur Créer un sondage. Ajoute ta question, jusqu’à 10 réponses et une durée de 1 heure à 1 semaine',
        },
        {
          q: 'Les sondages natifs Discord sont-ils anonymes ?',
          a: 'Non. N’importe quel membre ayant accès au salon peut cliquer sur les résultats d’un sondage natif pour voir la liste exacte des comptes qui ont voté pour chaque option',
        },
        {
          q: 'Quelle est la durée maximale d’un sondage Discord ?',
          a: 'Les sondages natifs de Discord proposent des durées fixes d’une heure à une semaine. Une fois publié, tu peux clore le vote plus tôt, sans pouvoir prolonger sa durée',
        },
        {
          q: 'Comment faire un sondage privé entre modérateurs sans influencer le vote ?',
          a: 'Utilise les Sondages staff de Kotbo (offre Plus) dans l’onglet Sondages : les résultats restent cachés tant que le membre du staff n’a pas voté ou que le sondage n’est pas clos, avec pondération possible par grade',
        },
        {
          q: 'Quelle différence entre un sondage Discord et le module Suggestions de Kotbo ?',
          a: 'Un sondage Discord choisit entre 2 à 10 options fixées d’avance sur 7 jours maximum. Le module Suggestions (gratuit) laisse les membres proposer leurs idées avec /suggest, voter pour ou contre, et recevoir un statut du staff',
        },
      ],
    },
    en: {
      title: 'Discord Polls: Native Polls vs Staff Votes & Suggestions',
      h1: 'How to run Discord polls: native polls, staff votes and structured suggestions',
      description:
        'How native Discord polls work (10 choices, 7-day cap, public voters), and when to use Kotbo’s Staff polls or free Suggestions module instead.',
      lead: 'You no longer need to tell everyone to react with number emojis just to pick a movie night slot. Discord’s native polls sit right inside the chat composer and take thirty seconds to post. Still, every voter is visible, durations stop at one week and members cannot submit their own options. Here is how native polls work and when Kotbo’s Staff polls or Suggestions make more sense',
      tldr: 'Native Discord polls support up to 10 choices (55 characters each), a 300-character question and a 1-hour to 1-week duration, with public voter lists. For internal team votes hidden until you vote and weighted by rank, use Kotbo Staff polls (Plus); for open member ideas with statuses, use Kotbo’s free Suggestions module.',
      sections: [
        {
          h2: 'Create a native Discord poll',
          body: 'Any member with the Send Polls permission in a text channel can launch a poll straight from the message bar',
          steps: [
            { title: 'Open the poll builder', body: 'Click the + button on the left of the chat box and pick Create Poll' },
            { title: 'Enter question and choices', body: 'Write a question (up to 300 characters) and between 2 and 10 answer choices (up to 55 characters each), with an optional emoji per answer' },
            { title: 'Set single or multiple choice', body: 'Toggle Allow Multiple Answers if members should be able to pick more than one day, game or option' },
            { title: 'Choose duration and post', body: 'Select one of Discord’s preset durations (1 hour, 4 hours, 8 hours, 24 hours by default, 3 days or 1 week) and post. You can end a poll early from its menu, though you cannot extend the timer once posted' },
          ],
        },
        {
          h2: 'Limits of native Discord polls',
          body: 'Native polls handle quick community votes well, yet four built-in constraints make them a poor fit for staff decisions or open feedback',
          points: [
            'Never anonymous: anyone who can view the channel can click the vote counts to see exactly which accounts picked each answer',
            'Hard 7-day ceiling: polls cannot run longer than one week, and active timers cannot be extended after publishing',
            'Locked answer list: members cannot add new ideas or get a status update when an option wins',
            'No hidden results or rank weighting: on a mod team, seeing early tally bars biases teammates who vote later',
          ],
          links: [
            { href: '/en/blog/alt-accounts-discord-polls', label: 'Keep alt accounts from skewing your Discord polls and votes' },
          ],
        },
        {
          h2: 'Polls, suggestions or staff votes',
          body: 'Use the format that matches who is voting and whether choices are fixed ahead of time',
          table: {
            caption: 'Choosing between native Discord polls, Kotbo Suggestions and Kotbo Staff polls',
            headers: ['Criteria', 'Discord native poll', 'Kotbo Suggestions (free)', 'Kotbo Staff polls (Plus)'],
            rows: [
              ['Who adds options', 'Poll creator (2 to 10 choices)', 'Members via /suggest or button form', 'Staff from the dashboard'],
              ['Results visible before voting', 'Yes, live with voter names', 'Public vote tallies; staff-only voter list optional', 'Hidden until the staff member votes'],
              ['Vote weighting', '1 account = 1 vote', '1 account = 1 up or down vote', 'Weighted by staff rank when configured'],
              ['Anti-abuse checks', 'Channel permissions only', 'Role limits, cooldown, account age & tenure', 'Restricted to staff team'],
              ['Follow-up tracking', 'None', 'Status (Approved, Rejected, In progress, Implemented) + reply', 'Open / closed archive in Staff management'],
            ],
          },
        },
        {
          h2: 'Team decisions with Staff polls',
          body: 'In Kotbo (included in Kotbo Plus), the Polls tab under Staff Management on dash.kotbo.fr keeps internal votes out of chat clutter and removes bandwagon pressure',
          items: [
            { title: 'Hidden results until you vote', body: 'Team members cannot see percentages or the leading choice until they cast their own vote or the poll closes' },
            { title: 'Rank-weighted voting', body: 'Roles in your staff hierarchy can carry configured vote weights so team decisions reflect your governance rules' },
            { title: 'Scheduled or manual close', body: 'Set a closing date and time up front, or let admins close a poll early once everyone has weighed in' },
            { title: 'Pending-vote counter', body: 'The Staff management overview highlights open polls you have not voted on yet so decisions do not stall' },
          ],
          links: [
            { href: '/en/discord-staff-management', label: 'Explore Discord staff management tools in Kotbo' },
          ],
        },
        {
          h2: 'Open feedback with Suggestions',
          body: 'When you want members to pitch ideas instead of picking from three staff choices, use Kotbo’s free Suggestions module. Every submission posts cleanly with up and down vote buttons',
          commands: [
            { name: '/suggest suggestion:<idea> title:<title> category:<category>', body: 'Posts a structured idea in the configured channel, or opens a modal form if left blank' },
            { name: '/suggestion-config enable channel:<channel>', body: 'Turns on the Suggestions module and sets the target channel' },
            { name: '/suggestion-config send-embed channel:<channel>', body: 'Posts an explainer card with a Submit a suggestion button for members who prefer clicking over typing slash commands' },
          ],
          links: [
            { href: '/en/blog/discord-suggestion-bot', label: 'Set up a Discord suggestions channel with votes and staff replies' },
          ],
        },
        {
          h2: 'Tips for cleaner community polls',
          body: 'Even the best polling tool produces useless data if the question is muddled',
          points: [
            'Split double-barreled questions: ask about the game and the time slot in two separate polls instead of forcing one combined choice',
            'Include a neutral or “No preference” option on community votes so curious onlookers do not skew the winner just to see results',
            'Restrict the Send Polls permission in main chat channels if members spam joke polls, and keep it open in dedicated feedback channels',
            'Always follow up once a poll closes so members see that voting actually leads to action',
          ],
        },
      ],
      faq: [
        {
          q: 'How do you make a poll on Discord without a bot?',
          a: 'In any channel where you have the Send Polls permission, click the + button next to the message bar and choose Create Poll. Enter your question, up to 10 choices and a duration between 1 hour and 1 week',
        },
        {
          q: 'Are Discord polls anonymous?',
          a: 'No. Anyone who can read the channel can click on the vote counts in a native Discord poll to see which accounts voted for each option',
        },
        {
          q: 'What is the maximum length for a Discord poll?',
          a: 'Native Discord polls support preset durations from 1 hour up to 1 week maximum. You can end a poll early after posting, but you cannot extend its duration',
        },
        {
          q: 'How can staff run a private poll where results stay hidden until you vote?',
          a: 'Kotbo’s Staff polls tab (included in Kotbo Plus) hides vote percentages until each staff member casts their ballot or the poll closes, and supports rank-weighted votes',
        },
        {
          q: 'When should I use Kotbo Suggestions instead of a Discord poll?',
          a: 'Use a native Discord poll when you already have 2 to 10 fixed options and want an answer within a week. Use Kotbo’s free Suggestions module when members should propose their own ideas via /suggest, vote up or down, and receive an official staff status and reply',
        },
      ],
    },
  },
};
