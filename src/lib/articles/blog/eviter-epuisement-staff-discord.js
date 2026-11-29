/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'eviter-epuisement-staff-discord', en: 'prevent-discord-staff-burnout' },
  date: '2026-12-22',
  author: 'Kotbo',
  modules: ['absences', 'staff_directory'],
  text: {
    fr: {
      title: 'Éviter l’épuisement du staff Discord',
      h1: 'Éviter l’épuisement de ton staff Discord',
      description:
        'Prévenir l’épuisement d’une équipe de modération Discord : répartir la charge, déclarer les absences, offrir un recours confidentiel et partir proprement.',
      lead: 'Un modérateur bénévole qui s’épuise ne prévient pas toujours : il répond moins, puis disparaît. Les fêtes sont un bon moment pour poser des règles qui protègent l’équipe',
      sections: [
        {
          h2: 'Les signes à surveiller',
          body: 'Aucun n’est une preuve, ils donnent une raison de prendre des nouvelles',
          points: [
            'Les réponses se font plus rares ou plus sèches',
            'La même personne traite tous les cas difficiles',
            'Les réunions sont manquées sans prévenir',
            'Quelqu’un s’excuse de ne pas être assez présent',
          ],
        },
        {
          h2: 'Quatre règles simples',
          body: 'Elles coûtent peu et changent beaucoup',
          steps: [
            { title: 'Définis le rôle de chacun', body: 'Personne ne doit être responsable de tout' },
            { title: 'Rends l’absence normale', body: 'Se déclarer absent n’a pas à être justifié en détail' },
            { title: 'Fais tourner les sujets pénibles', body: 'Appels de ban, conflits et signalements graves se partagent' },
            { title: 'Prends des nouvelles en privé', body: 'Sans parler de chiffres d’activité' },
          ],
        },
        {
          h2: 'Déclarer une absence avec Kotbo',
          body: 'Le suivi des absences fait partie de l’offre Plus. Les absences se déclarent en commande et se consultent sur le planning du dashboard',
          commands: [
            { name: '/absent declarer', body: 'Type, date de début, raison, supérieur à prévenir, et en option date de fin et message aux personnes qui te mentionnent' },
            { name: '/absent terminer', body: 'Clôt une absence active, la tienne ou celle d’une personne dont tu es le supérieur prévenu' },
          ],
        },
        {
          h2: 'Offrir un recours confidentiel',
          body: 'Certaines choses ne se disent pas dans le salon staff. Avec la cellule de suivi de Kotbo, activée par le serveur dans l’offre Plus, /confidentiel signaler envoie un message à un groupe restreint, avec l’option de rester anonyme. Désigne des personnes formées à écouter, et n’en fais pas un outil de sanction. En cas de détresse sérieuse, oriente vers des professionnels et les services d’urgence',
        },
        {
          h2: 'Laisser partir proprement',
          body: 'Un départ annoncé vaut mieux qu’une disparition. /demission permet d’envoyer une demande motivée. Remercie la personne, retire ses accès et transmets ses dossiers',
        },
      ],
      faq: [
        { q: 'Combien de modérateurs faut-il ?', a: 'Assez pour que l’absence d’une personne ne bloque rien sur tes heures les plus actives' },
        { q: 'Faut-il fixer un quota d’activité ?', a: 'Un quota pousse à produire des messages plutôt qu’à bien modérer. Préfère des responsabilités claires' },
        { q: 'Que faire si quelqu’un disparaît ?', a: 'Prends des nouvelles, réduis temporairement ses accès sensibles et explique que la place reste ouverte' },
      ],
    },
    en: {
      title: 'Prevent Discord staff burnout',
      h1: 'Prevent burnout in your Discord staff team',
      description:
        'Prevent Discord moderator burnout: share the load, log absences, offer a confidential channel and handle departures well.',
      lead: 'A volunteer moderator who burns out does not always say so: they answer less, then vanish. The holidays are a good time to set rules that protect the team',
      sections: [
        {
          h2: 'Signs to watch',
          body: 'None is proof, each is a reason to check in',
          points: [
            'Replies get rarer or sharper',
            'The same person handles every hard case',
            'Meetings are missed without notice',
            'Someone apologizes for not being around enough',
          ],
        },
        {
          h2: 'Four simple rules',
          body: 'They cost little and change a lot',
          steps: [
            { title: 'Define each role', body: 'Nobody should be responsible for everything' },
            { title: 'Make absence normal', body: 'Being away should not need a detailed excuse' },
            { title: 'Rotate the heavy topics', body: 'Ban appeals, conflicts and serious reports are shared' },
            { title: 'Check in privately', body: 'Without bringing up activity numbers' },
          ],
        },
        {
          h2: 'Log an absence with Kotbo',
          body: 'Absence tracking is part of the Plus plan. Absences are declared by command and shown on the dashboard planning',
          commands: [
            { name: '/absent declarer', body: 'Type, start date, reason, superior to notify, and optionally an end date and a message for people who mention you' },
            { name: '/absent terminer', body: 'Closes an active absence, yours or that of someone you were notified about as superior' },
          ],
        },
        {
          h2: 'Offer a confidential channel',
          body: 'Some things are not said in the staff channel. With Kotbo’s follow-up unit, enabled by the server on the Plus plan, a confidential command sends a message to a restricted group, with the option to stay anonymous. Pick people who can listen, and never use it to sanction. In serious distress, point to professionals and emergency services',
        },
        {
          h2: 'Let people leave well',
          body: 'An announced departure beats a disappearance. The resignation command lets someone send a request with a reason. Thank them, remove their access and hand over their cases',
        },
      ],
      faq: [
        { q: 'How many moderators do I need?', a: 'Enough that one absence blocks nothing during your busiest hours' },
        { q: 'Should I set an activity quota?', a: 'Quotas push people to produce messages rather than moderate well. Prefer clear responsibilities' },
        { q: 'What if someone vanishes?', a: 'Check in, temporarily reduce their sensitive access and say their place stays open' },
      ],
    },
  },
};
