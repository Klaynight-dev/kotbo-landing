/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'garder-ses-membres-discord', en: 'discord-member-retention' },
  date: '2026-12-18',
  author: 'Kotbo',
  modules: ['welcome_goodbye', 'analytics', 'leveling'],
  series: 'community',
  text: {
    fr: {
      title: 'Garder ses membres sur Discord : la rétention',
      h1: 'Garder ses membres sur Discord : mesurer et améliorer la rétention',
      description:
        'Rétention d’un serveur Discord : mesurer qui reste après 1, 7 et 30 jours, repérer où les nouveaux décrochent et corriger l’accueil.',
      lead: 'Faire venir du monde ne sert à rien si les nouveaux repartent le lendemain. Avant de relancer des partenariats ou de la publicité, regarde combien restent et à quel moment précis les autres s’en vont.',
      tldr: 'Mesurer la rétention Discord consiste à suivre la part d’une vague d’arrivée encore présente à J+1, J+7 et J+30. Si les départs tombent à J+1, simplifie l’accueil et réduis les salons visibles ; entre J+1 et J+7, assure une réponse rapide aux premiers messages ; après J+7, installe des rendez-vous réguliers.',
      sections: [
        {
          h2: 'Mesurer les cohortes avant de tout changer',
          body: 'Le chiffre utile n’est pas le total brut de membres affiché sous le nom du serveur, mais la proportion d’une vague d’arrivée encore présente quelques jours plus tard. Prends chaque semaine d’arrivée et compte les présents à J+1, J+7 et J+30.',
          points: [
            'Beaucoup de départs à J+1 : l’arrivée est confuse, trop longue ou bloquée par un règlement mur',
            'Départs entre J+1 et J+7 : le membre a parlé ou hésité, et personne ne lui a répondu',
            'Départs après J+7 : la communauté ne donne pas de raison claire de revenir la semaine suivante',
          ],
          table: {
            caption: 'Diagnostic rapide de la rétention sur un serveur Discord',
            headers: ['Moment du départ', 'Cause fréquente', 'Correction prioritaire'],
            rows: [
              ['Sous 24 h (J+1)', 'Trop de salons, vérification pénible', 'Onboarding léger + message d’accueil ciblé'],
              ['Entre J+1 et J+7', 'Premier message ignoré, ambiance fermée', 'Rôle comité d’accueil + question du jour'],
              ['Après J+7', 'Activité irrégulière, aucun repère', 'Événement hebdo + quêtes + niveaux visibles'],
            ],
          },
        },
        {
          h2: 'Lire les cohortes et les sources d’invitation dans Kotbo',
          body: 'La page Statistiques (Analytics) rassemble ces mesures automatiquement au fil des arrivées. L’offre gratuite affiche les 7 derniers jours ; le suivi des cohortes jusqu’à J+30 et l’historique complet font partie de l’offre Plus.',
          items: [
            { title: 'Cohortes J+1, J+7, J+30', body: 'Pour chaque semaine d’arrivée, vois la part exacte des membres encore présents.' },
            { title: 'Courbe des départs', body: 'Repère si une modification d’accueil ou de vérification a fait baisser ou monter les départs.' },
            { title: 'Rétention par lien d’invitation', body: 'Identifie quelle plateforme ou quel partenariat amène des membres qui restent vraiment.' },
          ],
        },
        {
          h2: 'Réparer la première heure d’un nouveau membre',
          body: 'Une seule action claire à l’arrivée vaut mieux qu’un long règlement de vingt paragraphes que personne ne lit.',
          steps: [
            { title: 'Réduis les salons visibles au départ', body: 'Utilise l’onboarding Discord pour ne montrer que 3 ou 4 salons utiles selon les centres d’intérêt choisis.' },
            { title: 'Écris un message de bienvenue qui guide', body: 'Dis exactement où se présenter et quel bouton cliquer, sans mur de texte.' },
            { title: 'Réponds dans les premières minutes', body: 'Crée un rôle d’accueil dans ton équipe pour saluer les nouveaux et les intégrer à la discussion en cours.' },
            { title: 'Propose un premier geste sans friction', body: 'Choisir un rôle à bouton, voter à un sondage ou répondre à une question simple du jour.' },
          ],
        },
        {
          h2: 'Donner une raison concrète de revenir chaque semaine',
          body: 'Un rendez-vous régulier au même créneau, des quêtes courtes et une progression visible créent l’habitude. Change une seule chose à la fois puis compare la cohorte suivante, sinon tu ne sauras pas ce qui a réellement amélioré la rétention.',
          items: [
            {
              title: 'Progression et rôles par niveau',
              body: 'Les paliers de niveaux et la carte de rang donnent des repères visibles dès les premiers jours.',
              link: { feature: 'leveling', label: 'Voir le module Niveaux' },
            },
            {
              title: 'Filtrer sans bloquer les vrais arrivants',
              body: 'Garde une barrière anti-raid et captcha adaptée au risque réel de ton serveur.',
              link: { feature: 'automod', label: 'Voir AutoMod et sécurité' },
            },
          ],
        },
      ],
      faq: [
        { q: 'Quel est un bon taux de rétention sur Discord ?', a: 'Cela varie énormément selon la source du trafic (vidéo YouTube, Disboard, bouche-à-oreille). Compare tes propres cohortes d’une semaine à l’autre plutôt qu’un chiffre générique.' },
        { q: 'Faut-il envoyer un message privé automatique aux nouveaux ?', a: 'La majorité des utilisateurs bloquent les MP venant de serveurs inconnus. Un message de bienvenue clair dans un salon public reste bien plus fiable.' },
        { q: 'La vérification captcha fait-elle fuir les nouveaux membres ?', a: 'Une étape trop complexe fait chuter la rétention à J+1. Garde un bouton simple en temps normal et réserve le captcha strict aux pics de raid.' },
        { q: 'Comment savoir si un partenariat ramène de vrais membres actifs ?', a: 'Croise les liens d’invitation avec la rétention par source et l’activité des arrivants dans Analytics.' },
      ],
    },
    en: {
      title: 'Discord member retention',
      h1: 'Discord member retention: measure it and improve it',
      description:
        'Discord server retention: measure who stays after 1, 7 and 30 days, find where newcomers drop off and fix onboarding.',
      lead: 'Bringing people in does nothing if they leave the next day. Before spending time on more partnerships or ads, look at how many stay and when the rest walk away.',
      tldr: 'Discord retention tracks what share of each join wave stays at day 1, day 7 and day 30. High day-1 drop-offs point to confusing onboarding; day 1–7 drops mean newcomers were ignored; drops after day 7 mean there is no recurring reason to come back.',
      sections: [
        {
          h2: 'Measure cohorts before changing everything',
          body: 'Total member count hides churn. Track each weekly join wave at day 1, day 7 and day 30 to see where people actually leave.',
          points: [
            'High leaves on day 1: arrival is confusing, cluttered or blocked behind a wall of rules',
            'Leaves between day 1 and day 7: newcomers posted or lurked and nobody replied',
            'Leaves after day 7: nothing gives members a habit of coming back next week',
          ],
          table: {
            caption: 'Quick Discord retention diagnosis',
            headers: ['Drop-off window', 'Typical cause', 'First fix'],
            rows: [
              ['Within 24h (Day 1)', 'Too many channels, heavy verification', 'Trimmed onboarding + actionable welcome message'],
              ['Days 1 to 7', 'First message ignored, closed vibe', 'Greeter role + daily prompt'],
              ['After Day 7', 'Sporadic activity, no rhythm', 'Weekly event slot + quests + levels'],
            ],
          },
        },
        {
          h2: 'Read cohorts and invite sources in Kotbo',
          body: 'Kotbo’s Analytics page compiles these cohorts automatically. The free tier shows the last 7 days; 30-day cohorts and full history are part of the Plus plan.',
          items: [
            { title: 'Day 1, 7 and 30 cohorts', body: 'Track the share of each weekly join wave still on the server.' },
            { title: 'Leave timing', body: 'See immediately whether an onboarding change lowered day-1 churn.' },
            { title: 'Retention by invite source', body: 'Learn which partner or channel brings people who actually stay.' },
          ],
        },
        {
          h2: 'Fix the newcomer’s first hour',
          body: 'One clear first step beats a 20-paragraph rules channel nobody finishes.',
          steps: [
            { title: 'Show fewer channels initially', body: 'Use Discord onboarding so newcomers see only 3 or 4 relevant channels.' },
            { title: 'Write a guiding welcome message', body: 'Tell members exactly where to say hello or pick a role.' },
            { title: 'Reply quickly', body: 'Give a few helpful members a greeter ping so newcomers get a real answer.' },
            { title: 'Offer an easy first action', body: 'Button reaction roles, a quick poll or a daily question lowers friction.' },
          ],
        },
        {
          h2: 'Give members a reason to come back',
          body: 'A recurring weekly event, short quests and visible progression turn one-time visitors into regulars. Change one thing at a time and compare the next cohort.',
          items: [
            {
              title: 'Visible progression',
              body: 'Level roles and rank cards reward participation from day one.',
              link: { feature: 'leveling', label: 'Explore Kotbo Leveling' },
            },
            {
              title: 'Balanced anti-raid protection',
              body: 'Keep arrival friction low unless Shield detects an active raid.',
              link: { feature: 'automod', label: 'Explore AutoMod & security' },
            },
          ],
        },
      ],
      faq: [
        { q: 'What is a good Discord retention rate?', a: 'It depends heavily on traffic source (YouTube, Disboard, word of mouth). Compare your own weekly cohorts against each other rather than chasing an arbitrary benchmark.' },
        { q: 'Should I DM every new member automatically?', a: 'Many users disable DMs from non-friends. A clear welcome post in a public channel is far more reliable.' },
        { q: 'Does captcha verification hurt retention?', a: 'Overly strict verification raises day-1 leaves; keep normal onboarding light and tighten rules during raids.' },
        { q: 'Can I tell which invite link brings active members?', a: 'Yes, retention by invite source in Analytics shows which links hold members past week one.' },
      ],
    },
  },
};
