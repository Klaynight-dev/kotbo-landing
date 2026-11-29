/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'bilan-annuel-serveur-discord', en: 'discord-server-year-recap' },
  date: '2026-12-15',
  author: 'Kotbo',
  modules: ['analytics'],
  text: {
    fr: {
      title: 'Bilan annuel d’un serveur Discord',
      h1: 'Faire le bilan de l’année de ton serveur Discord',
      description:
        'Rétrospective de fin d’année sur Discord : les chiffres à relever, où les trouver et comment en faire une annonce que les membres lisent.',
      lead: 'Un bilan de fin d’année remercie les habitués, montre le chemin parcouru et aide le staff à choisir ses priorités. Il tient en un message si tu choisis bien tes chiffres',
      sections: [
        {
          h2: 'Choisir peu de chiffres',
          body: 'Cinq suffisent pour les membres',
          points: [
            'Les membres arrivés et ceux qui sont restés',
            'Les messages envoyés et les heures passées en vocal',
            'Les salons les plus vivants',
            'Le meilleur moment de l’année : un événement, un record, une soirée',
            'Les personnes à remercier',
          ],
        },
        {
          h2: 'Où les trouver',
          body: 'Plus tu remontes loin, plus il faut un outil qui compte depuis longtemps. Aucun ne reconstitue ce qu’il n’a pas enregistré',
          commands: [
            { name: '/serverstats periode:90', body: 'Une image avec messages, vocal, nouveaux membres et membres actifs' },
            { name: '/stats', body: 'Les chiffres d’un membre sur la période choisie' },
            { name: '/leaderboard', body: 'Le classement des niveaux du serveur' },
          ],
        },
        {
          h2: 'Creuser sur le dashboard',
          body: 'La page Statistiques de Kotbo montre les messages, le vocal, les heures d’activité et la comparaison entre périodes. L’offre gratuite lit les 7 derniers jours : pour un bilan sur l’année, il faut l’historique de l’offre Plus, ou relever tes chiffres au fil des mois',
        },
        {
          h2: 'Publier le bilan',
          body: 'Un bilan se lit s’il est court et daté',
          steps: [
            { title: 'Un titre et trois chiffres', body: 'Le reste va dans un fil pour les curieux' },
            { title: 'Des remerciements nominatifs', body: 'Demande l’accord avant de mettre quelqu’un en avant sur un sujet personnel' },
            { title: 'Une question aux membres', body: 'Ce qu’ils veulent voir l’an prochain, avec un salon de suggestions' },
            { title: 'Un rendez-vous', body: 'Annonce le premier événement de janvier' },
          ],
        },
        {
          h2: 'Préparer le prochain',
          body: 'Note ces chiffres au même endroit chaque fin de mois. En décembre prochain, le bilan sera écrit en dix minutes',
        },
      ],
      faq: [
        { q: 'Discord fournit-il des statistiques annuelles ?', a: 'Server Insights existe pour les serveurs communautaires éligibles, avec des chiffres agrégés. Les autres ont besoin d’un bot qui compte l’activité' },
        { q: 'Peut-on retrouver les statistiques d’avant l’installation du bot ?', a: 'Les compteurs commencent quand le bot observe le serveur. Ne publie pas de chiffres reconstitués à l’estime' },
        { q: 'Faut-il publier les classements ?', a: 'Un top court motive. Un classement complet met surtout en avant les mêmes personnes' },
      ],
    },
    en: {
      title: 'Discord server year in review',
      h1: 'Write your Discord server’s year in review',
      description:
        'End-of-year recap on Discord: which numbers to collect, where to find them and how to turn them into a post members read.',
      lead: 'A year-end recap thanks your regulars, shows how far you came and helps staff pick priorities. It fits in one message if you choose your numbers well',
      sections: [
        {
          h2: 'Pick few numbers',
          body: 'Five are enough for members',
          points: [
            'Members who joined and members who stayed',
            'Messages sent and hours spent in voice',
            'The liveliest channels',
            'The best moment of the year: an event, a record, an evening',
            'The people to thank',
          ],
        },
        {
          h2: 'Where to find them',
          body: 'The further back you go, the more you need a tool that has been counting for long. None can rebuild what it never recorded',
          commands: [
            { name: '/serverstats', body: 'An image with messages, voice, new members and active members, over up to 90 days' },
            { name: '/stats', body: 'A member’s numbers over the chosen period' },
            { name: '/leaderboard', body: 'The server’s level leaderboard' },
          ],
        },
        {
          h2: 'Dig deeper in the dashboard',
          body: 'Kotbo’s statistics page shows messages, voice, active hours and period comparison. The free plan reads the last 7 days: for a full-year recap you need the Plus plan history, or note your numbers month by month',
        },
        {
          h2: 'Publish it',
          body: 'A recap gets read when it is short and dated',
          steps: [
            { title: 'A title and three numbers', body: 'The rest goes in a thread for the curious' },
            { title: 'Thank people by name', body: 'Ask before putting someone forward on a personal matter' },
            { title: 'Ask members a question', body: 'What they want next year, with a suggestion channel' },
            { title: 'Set a date', body: 'Announce the first January event' },
          ],
        },
        {
          h2: 'Prepare the next one',
          body: 'Write these numbers down in the same place at the end of each month. Next December, the recap takes ten minutes',
        },
      ],
      faq: [
        { q: 'Does Discord provide yearly statistics?', a: 'Server Insights exists for eligible community servers, with aggregate numbers. Others need a bot that counts activity' },
        { q: 'Can I get stats from before the bot was added?', a: 'Counters start when the bot watches the server. Do not publish guessed figures' },
        { q: 'Should I publish leaderboards?', a: 'A short top list motivates. A full ranking mostly highlights the same people' },
      ],
    },
  },
};
