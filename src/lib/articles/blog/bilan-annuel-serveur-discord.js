/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'bilan-annuel-serveur-discord', en: 'discord-server-year-recap' },
  date: '2026-12-15',
  author: 'Kotbo',
  modules: ['analytics'],
  series: 'growth',
  text: {
    fr: {
      title: 'Bilan annuel d’un serveur Discord',
      h1: 'Faire le bilan de l’année de ton serveur Discord',
      description:
        'Rétrospective de fin d’année sur Discord : les chiffres à relever, où les trouver et comment en faire une annonce que les membres lisent.',
      lead: 'Un bilan de fin d’année remercie les habitués, montre le chemin parcouru et aide le staff à choisir ses priorités. Il tient en un message clair si tu sélectionnes les bons chiffres.',
      tldr: 'Un bon bilan annuel Discord tient en cinq indicateurs maximum (arrivées/rétention, messages, heures vocales, salons phares, temps forts), relevés via /serverstats et le dashboard Analytics. Ne publie jamais de chiffres estimés : relève tes indicateurs chaque fin de mois pour garder un historique fiable sur l’année.',
      sections: [
        {
          h2: 'Choisir peu de chiffres, mais parlants',
          body: 'Cinq indicateurs suffisent pour une annonce lue jusqu’au bout. Trop de tableaux noient ce que la communauté a vécu ensemble.',
          points: [
            'Les membres arrivés et la part qui est restée active',
            'Les messages envoyés et les heures passées en salon vocal',
            'Les trois salons les plus vivants de l’année',
            'Le meilleur moment de l’année : un événement, un tournoi, un record d’activité',
            'Les membres et modérateurs à remercier publiquement',
          ],
          table: {
            caption: 'Modèle de chiffres à relever pour un bilan Discord',
            headers: ['Indicateur', 'À quoi il sert', 'Où le trouver dans Kotbo'],
            rows: [
              ['Messages & heures vocales', 'Montrer la vie réelle du serveur', '/serverstats ou page Analytics'],
              ['Nouveaux membres vs départs', 'Mesurer la croissance nette', 'Analytics → Croissance'],
              ['Top salons & horaires', 'Adapter les événements de l’an prochain', 'Analytics → Carte de chaleur'],
              ['Tickets & sanctions traités', 'Mettre en valeur le travail du staff', 'Analytics → Modération'],
            ],
          },
        },
        {
          h2: 'Où trouver tes chiffres sans rien inventer',
          body: 'Plus tu remontes loin, plus il faut un outil qui compte depuis longtemps. Aucun bot ne reconstitue rétroactivement ce qu’il n’a pas enregistré avant son arrivée.',
          commands: [
            { name: '/serverstats periode:90', body: 'Génère une carte visuelle avec messages, temps vocal, nouveaux membres et membres actifs jusqu’à 90 jours.' },
            { name: '/stats', body: 'Affiche les statistiques individuelles d’un membre sur la période choisie.' },
            { name: '/leaderboard', body: 'Donne le classement des niveaux et d’XP du serveur.' },
          ],
        },
        {
          h2: 'Creuser sur le dashboard Analytics et Pulse',
          body: 'La page Statistiques de Kotbo détaille les messages, le vocal, les heures d’activité, la modération et la comparaison entre périodes. L’offre gratuite lit les 7 derniers jours (la collecte continue en arrière-plan) : pour consulter tout l’historique annuel et le score de santé Pulse, il faut l’offre Plus, ou noter tes chiffres mensuels au fil de l’eau.',
          items: [
            {
              title: 'Comparaison entre périodes',
              body: 'Vois si le dernier trimestre a progressé par rapport au précédent en activité texte et vocale.',
            },
            {
              title: 'Bilan côté modération',
              body: 'Les statistiques de sanctions et de tickets montrent discrètement l’effort du staff sur l’année.',
              link: { feature: 'logs', label: 'Voir comment Kotbo trace l’activité' },
            },
          ],
        },
        {
          h2: 'Publier le bilan pour qu’il soit lu',
          body: 'Un bilan long reste non lu. Format court, ton humain, et appel à participer pour l’année suivante.',
          steps: [
            { title: 'Un titre et trois chiffres clés', body: 'Mets les détails secondaires dans un fil de discussion dédié pour les curieux.' },
            { title: 'Des remerciements nominatifs', body: 'Remercie le staff et les membres moteurs ; demande leur accord avant d’évoquer une anecdote personnelle.' },
            { title: 'Une question ouverte aux membres', body: 'Demande ce qu’ils veulent voir l’an prochain, avec un lien vers le salon Suggestions.' },
            { title: 'Un premier rendez-vous daté', body: 'Profite du message pour annoncer le premier événement de janvier avec un timestamp Discord dynamique.' },
          ],
        },
        {
          h2: 'Préparer le prochain bilan dès janvier',
          body: 'Crée un salon staff ou une note mensuelle où un responsable relève cinq chiffres chaque dernier jour du mois. En décembre prochain, la rétrospective complète sera écrite en dix minutes sans chercher.',
        },
      ],
      faq: [
        { q: 'Discord fournit-il des statistiques annuelles nativement ?', a: 'Server Insights existe pour les serveurs communautaires éligibles avec des courbes agrégées, mais ne détaille pas les meilleurs moments ni les classements par salon comme un bot dédié.' },
        { q: 'Peut-on retrouver les statistiques d’avant l’installation du bot ?', a: 'Non. Les compteurs démarrent au moment où le bot observe le serveur. Ne publie jamais de chiffres estimés à la main.' },
        { q: 'Faut-il publier le classement complet des membres ?', a: 'Un top 3 ou top 5 motive. Publier un classement complet met toujours les mêmes personnes en avant et peut décourager les nouveaux.' },
        { q: 'L’historique Analytics est-il conservé en offre gratuite ?', a: 'Kotbo collecte les données sans coupure ; l’affichage gratuit couvre les 7 derniers jours, et passer en Plus débloque l’historique complet.' },
      ],
    },
    en: {
      title: 'Discord server year in review',
      h1: 'Write your Discord server’s year in review',
      description:
        'End-of-year recap on Discord: which numbers to collect, where to find them and how to turn them into a post members read.',
      lead: 'A year-end recap thanks your regulars, shows how far you came and helps staff pick priorities. It fits in one clear post if you choose the right numbers.',
      tldr: 'A readable Discord year-end recap uses five figures at most (joins/retention, messages, voice hours, top channels, highlights), pulled via /serverstats and Analytics. Never publish guessed metrics: log monthly snapshots from January onward for accurate year-end comparisons.',
      sections: [
        {
          h2: 'Pick few, meaningful numbers',
          body: 'Five numbers are enough for members to read to the end. Too many charts bury the story of your year.',
          points: [
            'New members joined and how many stayed active',
            'Messages sent and hours spent in voice channels',
            'The three liveliest channels of the year',
            'The top community highlight: an event, tournament or activity milestone',
            'Staff and regulars to thank publicly',
          ],
          table: {
            caption: 'Key metrics to include in a Discord year in review',
            headers: ['Metric', 'Why it matters', 'Where to find it in Kotbo'],
            rows: [
              ['Messages & voice hours', 'Shows real community life', '/serverstats or Analytics'],
              ['Joins vs leaves', 'Tracks net growth', 'Analytics → Growth'],
              ['Top channels & heatmap', 'Helps plan next year’s events', 'Analytics → Heatmap'],
              ['Tickets & sanctions handled', 'Highlights staff effort', 'Analytics → Moderation'],
            ],
          },
        },
        {
          h2: 'Where to find reliable numbers',
          body: 'The further back you look, the more you need a tool that has been counting continuously. No bot can reconstruct activity from before it joined.',
          commands: [
            { name: '/serverstats', body: 'Generates an image summary with messages, voice time, new members and active members over up to 90 days.' },
            { name: '/stats', body: 'Displays an individual member’s activity over the selected period.' },
            { name: '/leaderboard', body: 'Shows the server’s XP and level rankings.' },
          ],
        },
        {
          h2: 'Dig deeper in the Analytics dashboard',
          body: 'Kotbo’s Analytics page breaks down messages, voice, active hours, moderation and period-over-period comparisons. The free tier shows the last 7 days (collection still runs); full-year history and Pulse health scores require the Plus plan or monthly manual notes.',
          items: [
            { title: 'Period comparisons', body: 'See how your last quarter compared against the previous one across text and voice.' },
            {
              title: 'Moderation effort',
              body: 'Ticket and sanction counts highlight the work your mod team put in all year.',
              link: { feature: 'logs', label: 'See how Kotbo logs activity' },
            },
          ],
        },
        {
          h2: 'Publish a recap members actually read',
          body: 'Keep the main post short, dated and interactive.',
          steps: [
            { title: 'One headline and three core stats', body: 'Move extra breakdowns into a thread for curious members.' },
            { title: 'Thank contributors by name', body: 'Ask permission before highlighting someone over a personal moment.' },
            { title: 'Ask members what comes next', body: 'Link to your Suggestions channel so they can vote on next year’s ideas.' },
            { title: 'Set the first January date', body: 'Close the recap with your next scheduled event using a dynamic Discord timestamp.' },
          ],
        },
        {
          h2: 'Make next year effortless',
          body: 'Save five numbers in a private staff note on the last day of each month. Next December, your full year-end review takes ten minutes.',
        },
      ],
      faq: [
        { q: 'Does Discord provide yearly statistics natively?', a: 'Server Insights exists for eligible Community servers with aggregate charts, though it does not replace bot-level channel and staff breakdowns.' },
        { q: 'Can I recover stats from before adding the bot?', a: 'No. Counters begin when the bot starts observing your server. Never publish estimated numbers.' },
        { q: 'Should I publish the full member leaderboard?', a: 'A short top 3 or top 5 motivates; a giant list highlights the same few regulars and can discourage newcomers.' },
        { q: 'Does Kotbo keep collecting analytics on the free plan?', a: 'Yes, collection continues normally while the free view displays the latest 7 days; Plus unlocks full history.' },
      ],
    },
  },
};
