/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'garder-ses-membres-discord', en: 'discord-member-retention' },
  date: '2026-12-18',
  author: 'Kotbo',
  modules: ['welcome_goodbye', 'analytics'],
  text: {
    fr: {
      title: 'Garder ses membres sur Discord : la rétention',
      h1: 'Garder ses membres sur Discord : mesurer et améliorer la rétention',
      description:
        'Rétention d’un serveur Discord : mesurer qui reste après 1, 7 et 30 jours, repérer où les nouveaux décrochent et corriger l’accueil.',
      lead: 'Faire venir du monde ne sert à rien si les nouveaux repartent le lendemain. Avant de relancer la publicité, regarde combien restent et à quel moment les autres s’en vont',
      sections: [
        {
          h2: 'Mesurer avant de changer',
          body: 'Le chiffre utile n’est pas le total de membres, c’est la part d’une vague d’arrivée encore présente quelques jours plus tard. Prends chaque semaine d’arrivée et compte les présents à J+1, J+7 et J+30',
          points: [
            'Beaucoup de départs à J+1 : l’arrivée est confuse',
            'Départs entre J+1 et J+7 : personne ne leur a répondu',
            'Départs après J+7 : rien ne les fait revenir',
          ],
        },
        {
          h2: 'Lire les cohortes dans Kotbo',
          body: 'La page Statistiques rassemble ces mesures. Elles se construisent au fil des arrivées, et l’offre gratuite ne lit que les 7 derniers jours : un suivi à J+30 demande l’offre Plus',
          items: [
            { title: 'Cohortes', body: 'Pour chaque semaine d’arrivée, la part des membres encore présents après 1, 7 et 30 jours' },
            { title: 'Départs', body: 'Quand les membres décrochent' },
            { title: 'Rétention par source', body: 'La part de membres restés selon l’invitation utilisée, pour savoir quelle publicité amène des gens qui restent' },
          ],
        },
        {
          h2: 'Réparer la première heure',
          body: 'Une seule action claire à l’arrivée vaut mieux qu’un long règlement',
          steps: [
            { title: 'Réduis les salons visibles', body: 'L’onboarding natif de Discord montre seulement ce qui intéresse le nouveau' },
            { title: 'Écris un message de bienvenue utile', body: 'Il indique où écrire en premier' },
            { title: 'Réponds vite', body: 'Un rôle d’accueil dans le staff, prévenu des premiers messages' },
            { title: 'Propose un geste facile', body: 'Réagir, choisir un rôle, répondre à la question du jour' },
          ],
        },
        {
          h2: 'Donner une raison de revenir',
          body: 'Un rendez-vous au même créneau chaque semaine, des quêtes courtes et une progression visible créent l’habitude. Change une chose à la fois et compare la cohorte suivante, sinon tu ne sauras pas ce qui a marché',
        },
      ],
      faq: [
        { q: 'Quel est un bon taux de rétention sur Discord ?', a: 'Cela dépend du sujet et de la source des arrivées. Compare tes cohortes entre elles plutôt qu’à un chiffre trouvé ailleurs' },
        { q: 'Faut-il envoyer un message privé aux nouveaux ?', a: 'Un message court peut aider, mais beaucoup de membres ferment leurs messages privés. Mets l’essentiel dans un salon' },
        { q: 'La vérification fait-elle fuir ?', a: 'Elle peut. Garde une étape simple et mesure les départs avant et après' },
      ],
    },
    en: {
      title: 'Discord member retention',
      h1: 'Discord member retention: measure it and improve it',
      description:
        'Discord server retention: measure who stays after 1, 7 and 30 days, find where newcomers drop off and fix onboarding.',
      lead: 'Bringing people in is pointless if they leave the next day. Before advertising again, look at how many stay and when the others go',
      sections: [
        {
          h2: 'Measure before changing',
          body: 'The useful number is not total members, it is the share of one join wave still there days later. Take each join week and count who remains on day 1, day 7 and day 30',
          points: [
            'Many leaves on day 1: arrival is confusing',
            'Leaves between day 1 and day 7: nobody answered them',
            'Leaves after day 7: nothing brings them back',
          ],
        },
        {
          h2: 'Read cohorts in Kotbo',
          body: 'The statistics page gathers these measures. They build up as members join, and the free plan only reads the last 7 days: day-30 tracking needs the Plus plan',
          items: [
            { title: 'Cohorts', body: 'For each join week, the share of members still there after 1, 7 and 30 days' },
            { title: 'Leaves', body: 'When members drop off' },
            { title: 'Retention by source', body: 'The share who stayed per invite used, to learn which ads bring people who stay' },
          ],
        },
        {
          h2: 'Fix the first hour',
          body: 'One clear action on arrival beats a long rulebook',
          steps: [
            { title: 'Show fewer channels', body: 'Discord’s native onboarding only shows what the newcomer cares about' },
            { title: 'Write a useful welcome message', body: 'It says where to post first' },
            { title: 'Answer fast', body: 'A greeter role in staff, notified of first messages' },
            { title: 'Offer an easy move', body: 'React, pick a role, answer the question of the day' },
          ],
        },
        {
          h2: 'Give a reason to come back',
          body: 'A weekly slot at the same time, short quests and visible progress build the habit. Change one thing at a time and compare the next cohort, otherwise you will not know what worked',
        },
      ],
      faq: [
        { q: 'What is a good Discord retention rate?', a: 'It depends on the topic and where people come from. Compare your own cohorts rather than a figure found elsewhere' },
        { q: 'Should I DM newcomers?', a: 'A short message can help, but many members close their DMs. Put the essentials in a channel' },
        { q: 'Does verification drive people away?', a: 'It can. Keep one simple step and measure leaves before and after' },
      ],
    },
  },
};
