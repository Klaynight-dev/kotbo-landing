/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'equilibrer-clans-discord', en: 'how-to-balance-discord-clans' },
  date: '2027-04-08',
  author: 'Kotbo',
  modules: ['clans'],
  series: 'community',
  text: {
    fr: {
      title: 'Équilibrer ses clans Discord : effectifs et activité',
      h1: 'Comment équilibrer ses clans sur Discord pour éviter qu’un clan écrase la saison',
      description:
        'Empêcher un clan Discord de dominer toutes les saisons : répartition à l’arrivée, rééquilibrage par activité et protection des chefs et parieurs.',
      lead: 'Le défaut numéro un d’un système de clans sur Discord, c’est l’effet boule de neige : les membres actifs rejoignent le clan déjà premier, et la saison est pliée en trois jours. Voici comment garder des équipes équilibrées en effectif comme en activité réelle',
      tldr: 'Ne te fie pas seulement au nombre de membres par clan : deux clans de trente personnes peuvent avoir un écart énorme si tous les actifs sont du même côté. Kotbo place chaque arrivant dans le clan le moins peuplé et rééquilibre selon les points par jour de présence',
      sections: [
        {
          h2: 'Pourquoi compter les membres ne suffit pas',
          body: 'Un clan rempli de membres inactifs perdra toujours face à une équipe plus petite mais connectée tous les soirs. L’équilibre se joue sur deux plans distincts',
          points: [
            'L’effectif brut : utile au démarrage et pour l’ambiance dans chaque salon QG',
            'L’activité réelle : les points gagnés par jour de présence, seul indicateur juste entre un ancien membre et un nouvel arrivant',
          ],
        },
        {
          h2: 'Répartir automatiquement les nouveaux arrivants',
          body: 'Si tu laisses tout le monde choisir librement son clan via un bouton, le clan qui a la couleur la plus populaire ou le premier rang du classement attire tous les nouveaux. Active plutôt l’attribution automatique dans Kotbo',
          steps: [
            { title: 'Active l’attribution à l’arrivée', body: 'Dans la page Clans de dash.kotbo.fr, active le placement automatique des nouveaux membres' },
            { title: 'Laisse Kotbo viser le plus petit clan', body: 'Chaque arrivant reçoit automatiquement le rôle du clan qui compte le moins de membres à cet instant' },
            { title: 'Répartis les anciens sans clan', body: 'Lance /clan distribute pour placer au hasard les membres déjà présents qui n’avaient pas encore d’équipe' },
          ],
          links: [
            { href: '/blog/systeme-clan-discord', label: 'Guide complet du système de clans Discord' },
          ],
        },
        {
          h2: 'Comment Kotbo rééquilibre lors d’un ajout de clan',
          body: 'Quand ta communauté grandit et que tu crées un troisième ou quatrième clan, le rééquilibrage de Kotbo déplace des membres depuis les clans les plus peuplés selon le critère de ton choix',
          table: {
            caption: 'Critères de rééquilibrage disponibles dans Kotbo',
            headers: ['Critère choisi', 'Qui est déplacé en priorité', 'Quand l’utiliser'],
            rows: [
              ['Moins actifs d’abord', 'Membres avec le moins de points par jour', 'Quand tu veux créer un nouveau clan sans casser les noyaux durs'],
              ['Au hasard', 'Tirage aléatoire dans les clans surpeuplés', 'Pour brasser les équipes rapidement avant une nouvelle saison'],
              ['Plus actifs d’abord', 'Gros contributeurs (mesurés par jour)', 'Quand un clan domine trop et qu’il faut relancer la compétition'],
            ],
          },
        },
        {
          h2: 'Qui n’est jamais déplacé par erreur',
          body: 'Bouger un membre en plein milieu d’une animation crée vite de la frustration. Kotbo applique deux garde-fous stricts pendant un rééquilibrage, et transfère les points de la saison en cours avec le membre déplacé',
          points: [
            'Les chefs de clan (rôle de chef) restent toujours dans leur équipe',
            'Les membres qui ont un pari /paris en cours ne changent jamais de clan avant la clôture du pari',
          ],
          links: [
            { href: '/blog/guerre-de-clans-discord', label: 'Organiser une guerre de clans équilibrée par saisons' },
          ],
        },
        {
          h2: 'Remettre les compteurs à zéro à chaque saison',
          body: 'Même avec des effectifs parfaits, une avance de 50 000 points démotive tout le monde. Programme des saisons automatiques sur quatre à six semaines : à la clôture, Kotbo archive le classement dans /clan historique, récompense le vainqueur et repart à zéro pour tout le monde',
        },
      ],
      faq: [
        {
          q: 'Comment éviter qu’un seul clan gagne toutes les saisons sur Discord ?',
          a: 'Active l’attribution automatique des nouveaux dans le plus petit clan, limite les saisons à quatre ou six semaines et utilise le rééquilibrage par activité quand tu ouvres un nouveau clan',
        },
        {
          q: 'Un membre déplacé perd-il ses points de saison ?',
          a: 'Non. Lors d’un rééquilibrage avec Kotbo, chaque membre déplacé emporte ses points de la saison en cours',
        },
        {
          q: 'Comment mesurer l’activité sans pénaliser les nouveaux membres ?',
          a: 'Kotbo calcule les points gagnés par jour de présence sur le serveur, ce qui évite de comparer un ancien présent depuis un an à un arrivant de la semaine',
        },
        {
          q: 'Un chef de clan peut-il être déplacé automatiquement ?',
          a: 'Non. Les chefs de clan et les membres engagés dans un pari en cours sont toujours exclus du rééquilibrage automatique',
        },
      ],
    },
    en: {
      title: 'How to Balance Discord Clans by Roster & Activity',
      h1: 'How to balance Discord clans so one team doesn’t stomp every season',
      description:
        'Stop one Discord clan from snowballing every season: auto-assigning newcomers, activity-per-day rebalancing and protecting clan leaders.',
      lead: 'The number one flaw in most Discord clan setups is snowballing: active members pile into whichever clan is already in first place, and the season is over by day three. Here is how to keep both roster size and real activity balanced',
      tldr: 'Member count alone is misleading if every daily chatter sits in the same team. Kotbo assigns newcomers to the smallest clan automatically and rebalances new clans by points per day of presence while keeping leaders and active bettors in place',
      sections: [
        {
          h2: 'Why headcount alone fails',
          body: 'A clan full of lurkers will lose every week to a smaller team of daily regulars. Fair clan balance relies on two separate numbers',
          points: [
            'Headcount: keeps each private HQ channel lively and gives newcomers a fair welcome',
            'Activity rate: points earned per day of presence, which measures real participation without penalizing newer members',
          ],
        },
        {
          h2: 'Auto-assign newcomers to the smallest clan',
          body: 'When members pick teams freely with reaction buttons, the brightest color or current first-place team takes most joins. Switch to automatic assignment on join instead',
          steps: [
            { title: 'Enable assignment on join', body: 'Open the Clans page on dash.kotbo.fr and turn on automatic placement for new arrivals' },
            { title: 'Target the smallest roster', body: 'Kotbo places every newcomer into whichever clan currently has the fewest members' },
            { title: 'Spread clanless regulars', body: 'Run /clan distribute to place existing members who still have no clan role at random' },
          ],
          links: [
            { href: '/en/blog/discord-clan-bot', label: 'Full Discord clan bot setup guide' },
          ],
        },
        {
          h2: 'Rebalancing rosters when adding new clans',
          body: 'As your server grows and you open a third or fourth clan, Kotbo’s rebalancing moves members out of crowded clans using the rule you select',
          table: {
            caption: 'Clan rebalancing rules in Kotbo',
            headers: ['Rule', 'Who moves first', 'Best used when'],
            rows: [
              ['Least active first', 'Members with the lowest points per day', 'Opening a new clan without breaking core friend groups'],
              ['Random', 'Random pick from the largest clans', 'Shuffling teams cleanly before a fresh season'],
              ['Most active first', 'Top daily contributors', 'Breaking a dominant streak to restore competition'],
            ],
          },
        },
        {
          h2: 'Who stays protected during rebalancing',
          body: 'Moving team captains or mid-match players creates instant backlash. Kotbo enforces two strict safeguards and moves each player’s current season points with them',
          points: [
            'Clan leaders (holding the leader role) are never moved automatically',
            'Members with an open /paris bet stay in their current clan until the bet settles',
          ],
          links: [
            { href: '/en/blog/discord-clan-war-bot', label: 'How to run fair Discord clan war seasons' },
          ],
        },
        {
          h2: 'Resetting scores every season',
          body: 'Even balanced rosters stall if one clan sits 50,000 points ahead after month three. Schedule recurring four-to-six-week seasons in Kotbo so standings archive into /clan historique and every team starts fresh',
        },
      ],
      faq: [
        {
          q: 'How do I stop one Discord clan from winning every season?',
          a: 'Enable auto-assignment to the smallest clan on join, run four-to-six-week seasons with score resets and rebalance by daily activity when adding new clans',
        },
        {
          q: 'Do moved members lose their current season points?',
          a: 'No. When Kotbo rebalances clans, every moved member brings their current season points along',
        },
        {
          q: 'How does Kotbo measure clan activity fairly for new members?',
          a: 'Activity is measured in points per day of server presence, so a newcomer is never compared on raw lifetime totals against a one-year veteran',
        },
        {
          q: 'Can a clan leader get moved by auto-rebalancing?',
          a: 'No. Clan leaders and anyone with an open /paris bet are always excluded from automatic moves',
        },
      ],
    },
  },
};
