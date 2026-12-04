/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'giveaway-discord-sans-triche', en: 'cheat-proof-discord-giveaway' },
  date: '2026-12-04',
  author: 'Kotbo',
  modules: ['giveaways'],
  series: 'community',
  text: {
    fr: {
      title: 'Giveaway Discord sans triche : les conditions',
      h1: 'Giveaway Discord sans triche : les conditions qui écartent les faux comptes',
      description:
        'Empêcher la triche sur un giveaway Discord : ancienneté, activité, doubles comptes, vote Top.gg et revérification avant le tirage.',
      lead: 'Les concours de fin d’année attirent les comptes créés pour l’occasion et les membres qui partent le soir du tirage. Quelques conditions bien choisies les écartent sans décourager tes habitués',
      sections: [
        {
          h2: 'Les triches les plus courantes',
          body: 'Savoir ce que tu bloques évite d’empiler des conditions inutiles',
          points: [
            'Des comptes neufs créés pour multiplier les chances',
            'Des arrivées le jour même, suivies d’un départ après le tirage',
            'Des membres inactifs qui ne reviennent que pour les lots',
            'De faux organisateurs qui écrivent aux participants en message privé',
          ],
        },
        {
          h2: 'Les conditions disponibles avec Kotbo',
          body: 'Chaque giveaway peut porter ses propres conditions, quinze au maximum. Elles sont toutes obligatoires, sauf celles réunies dans un groupe, où une seule suffit',
          items: [
            { title: 'Ancienneté', body: 'Âge du compte Discord et ancienneté sur le serveur, en jours' },
            { title: 'Activité', body: 'Messages et minutes de vocal, au total, sur 7 jours, 30 jours ou depuis le lancement' },
            { title: 'Compteurs', body: 'Invitations restées, niveau, XP, pièces ou réputation minimum' },
            { title: 'Rôles et profil', body: 'Rôles requis ou exclus, boost, photo de profil, bannière, tag de serveur, texte dans le pseudo ou le statut' },
            { title: 'Externe', body: 'Vote Top.gg ou présence sur un autre serveur' },
          ],
        },
        {
          h2: 'Lancer avec des conditions en une commande',
          body: 'Les conditions les plus utiles sont des options de la commande. Le reste se règle dans le formulaire du dashboard, page Giveaways',
          commands: [
            { name: '/giveaway lancer lot:<lot> gagnants:1 duree:1440', body: 'La base : un lot, un gagnant, 24 heures' },
            { name: 'anciennete_compte et anciennete_membre', body: 'Le nombre de jours minimum du compte et sur le serveur' },
            { name: 'messages_min, niveau, role', body: 'Réserve le lot aux membres actifs ou à un rôle précis' },
          ],
        },
        {
          h2: 'La vérification avant le tirage',
          body: 'Les conditions sont vérifiées au clic, puis à nouveau avant le tirage et lors d’une relance. Un gagnant qui ne les remplit plus est écarté et un autre est tiré. Le participant voit la liste dans l’annonce, avec un bouton Vérifier mes conditions et le détail de ce qui lui manque',
          points: ['Si Kotbo ne peut pas connaître une donnée, le membre passe : vérifie à la main les gros lots avec l’option validation'],
        },
        {
          h2: 'Rassurer les participants',
          body: 'Écris dans l’annonce que tu n’enverras jamais de lien de réclamation en message privé et que personne n’a à payer, à scanner un QR code ou à se connecter ailleurs pour recevoir son lot',
        },
      ],
      faq: [
        { q: 'Comment empêcher les doubles comptes dans un giveaway ?', a: 'Combine une ancienneté minimale du compte et sur le serveur avec une condition d’activité. La détection de doubles comptes de Kotbo aide le staff à repérer les cas restants' },
        { q: 'Combien de conditions faut-il mettre ?', a: 'Deux ou trois suffisent le plus souvent. Trop de conditions font fuir les vrais membres' },
        { q: 'Un gagnant peut-il être écarté après le tirage ?', a: 'Oui, tu peux relancer le tirage. Les conditions sont alors revérifiées' },
      ],
    },
    en: {
      title: 'Cheat-proof Discord giveaway: entry requirements',
      h1: 'Cheat-proof Discord giveaway: requirements that keep fake accounts out',
      description:
        'Stop Discord giveaway cheating: account age, activity, alt accounts, Top.gg vote and a second check before the draw.',
      lead: 'End-of-year giveaways attract throwaway accounts and members who leave the night of the draw. A few well-chosen requirements keep them out without discouraging your regulars',
      sections: [
        {
          h2: 'The most common tricks',
          body: 'Knowing what you block avoids piling up useless requirements',
          points: [
            'New accounts created to multiply chances',
            'Same-day joins followed by a leave after the draw',
            'Inactive members who only come back for prizes',
            'Fake hosts messaging entrants privately',
          ],
        },
        {
          h2: 'Requirements available in Kotbo',
          body: 'Each giveaway can carry its own requirements, fifteen at most. All are mandatory, except those grouped together, where one is enough',
          items: [
            { title: 'Age', body: 'Discord account age and time on the server, in days' },
            { title: 'Activity', body: 'Messages and voice minutes, all time, over 7 days, 30 days or since launch' },
            { title: 'Counters', body: 'Minimum invites that stayed, level, XP, coins or reputation' },
            { title: 'Roles and profile', body: 'Required or excluded roles, boost, avatar, banner, server tag, text in nickname or status' },
            { title: 'External', body: 'Top.gg vote or membership in another server' },
          ],
        },
        {
          h2: 'Start with requirements in one command',
          body: 'The most useful requirements are command options. The rest is set in the dashboard form, on the Giveaways page. Option names appear in your Discord language',
          commands: [
            { name: '/giveaway start', body: 'The base: a prize, a number of winners and a duration in minutes' },
            { name: 'Account age and member age options', body: 'Minimum days for the account and on the server' },
            { name: 'Minimum messages, level and role options', body: 'Keep the prize for active members or a specific role' },
          ],
        },
        {
          h2: 'The check before the draw',
          body: 'Requirements are checked on click, then again before the draw and on a reroll. A winner who no longer meets them is dropped and another is drawn. Entrants see the list in the announcement, with a button to check their own requirements and what is missing',
          points: ['If Kotbo cannot know a piece of data, the member passes: review big prizes by hand with the validation option'],
        },
        {
          h2: 'Reassure entrants',
          body: 'State in the announcement that you will never send a claim link by direct message, and that nobody has to pay, scan a QR code or log in elsewhere to get their prize',
        },
      ],
      faq: [
        { q: 'How do I stop alt accounts in a giveaway?', a: 'Combine a minimum account age and server age with an activity requirement. Kotbo’s alt detection helps staff spot the remaining cases' },
        { q: 'How many requirements should I set?', a: 'Two or three are usually enough. Too many drive real members away' },
        { q: 'Can a winner be removed after the draw?', a: 'Yes, you can reroll. Requirements are checked again' },
      ],
    },
  },
};
