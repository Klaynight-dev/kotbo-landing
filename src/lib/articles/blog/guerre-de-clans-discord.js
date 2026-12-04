/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'guerre-de-clans-discord', en: 'discord-clan-war-bot' },
  date: '2027-04-06',
  author: 'Kotbo',
  modules: ['clans'],
  series: 'community',
  text: {
    fr: {
      title: 'Guerre de clans Discord : saisons, points et règles',
      h1: 'Organiser une guerre de clans sur Discord sans toxique ni spam',
      description:
        'Comment lancer une guerre de clans sur Discord : barème des points, durée de saison, récompenses, paris /paris et règles pour garder une bonne ambiance.',
      lead: 'Une guerre de clans réveille vite un serveur calme, à condition que les règles soient claires dès le premier jour. Sans cadre, les membres floodent pour gratter de l’XP ou accusent le staff de favoritisme. Voici comment structurer tes saisons, tes sources de points et tes sanctions',
      tldr: 'Une guerre de clans réussie dure quatre à six semaines, limite les sources de points faciles à spammer et remet les compteurs à zéro à chaque saison. Kotbo gère le classement, les bilans hebdomadaires du lundi et les récompenses de clôture',
      sections: [
        {
          h2: 'Choisir la durée et le rythme des saisons',
          body: 'Une compétition sans date de fin décourage les nouveaux arrivés : l’écart de points devient vite impossible à rattraper. Fixe une durée courte et prévisible dès l’ouverture',
          table: {
            caption: 'Formats de guerre de clans selon la taille du serveur',
            headers: ['Taille du serveur', 'Nombre de clans', 'Durée conseillée', 'Récompense de fin'],
            rows: [
              ['Petit (50 à 200 membres)', '2 ou 3 clans', '4 semaines', 'Titre [CHAMPION] sur le QG et rôle de chef'],
              ['Moyen (200 à 1 000)', '3 ou 4 clans', '4 à 6 semaines', 'Bonus giveaway + rôle chef au meilleur contributeur'],
              ['Grand (1 000+ membres)', '4 à 6 clans', '1 mois fixe', 'Page publique du classement + trophée par saison'],
            ],
          },
        },
        {
          h2: 'Régler les sources de points sans flood',
          body: 'Si chaque message rapporte directement des points de clan, certains salons se transforment en spam. Avec Kotbo, les points viennent d’actions déjà encadrées par un délai ou un effort réel',
          points: [
            'Passages de niveau : comme l’XP du module de niveaux a un temps de recharge par message, écrire dix lignes d’affilée ne sert à rien',
            'Boosts du serveur : un coup de pouce ponctuel pour le clan du booster',
            'Drops aléatoires : un bonus posé dans les salons actifs, à attraper au clic',
            'Daily Algo et jeu de rôle : les défis de code hebdomadaires et les combats RPG alimentent aussi le score si ces modules sont actifs',
            'Ajustement staff : le dashboard permet d’ajouter des points lors d’un tournoi ou d’en retirer après une infraction',
          ],
          links: [
            { href: '/blog/systeme-clan-discord', label: 'Guide complet : créer un système de clans sur Discord' },
          ],
        },
        {
          h2: 'Encadrer les paris avec /paris',
          body: 'Les paris entre membres mettent du piment quand deux équipes se provoquent avant un tournoi ou un événement du week-end. Fixe un plafond de mise raisonnable dans le règlement pour éviter qu’un joueur ne vide le score d’un clan sur un coup de tête',
          commands: [
            { name: '/paris duel sujet:<sujet> mise:<mise> adversaire:<membre>', body: 'Un défi direct entre deux membres, arbitré à la fin de l’épreuve' },
            { name: '/paris equipes sujet:<sujet> mise:<mise> camps:<camps>', body: 'Affrontement entre clans où le camp gagnant se partage le pot au prorata des mises' },
            { name: '/clan paris', body: 'Affiche tes paris ouverts, ta dette et ton bilan en privé' },
          ],
        },
        {
          h2: 'Règles de fair-play à publier avant le départ',
          body: 'Copie ces quatre lignes dans ton annonce de lancement pour couper court aux litiges',
          steps: [
            { title: 'Pas de double compte pour gonfler un clan', body: 'Un membre joue avec un seul compte ; tout alt repéré entraîne un retrait de points du clan et une sanction' },
            { title: 'Pas de flood dans les salons pour l’XP', body: 'Les messages vides ou répétés déclenchent AutoMod et ne comptent pas pour la saison' },
            { title: 'Pas de raid dans le QG adverse', body: 'Chaque QG reste privé ; les provocations se règlent en salon tournoi ou via /paris' },
            { title: 'Arbitrage définitif du staff', body: 'En cas de clôture contestée ou d’erreur, le dashboard Kotbo permet d’annuler une clôture de saison proprement' },
          ],
          links: [
            { href: '/blog/doubles-comptes-votes-discord', label: 'Empêcher les doubles comptes de fausser les votes et concours' },
          ],
        },
        {
          h2: 'Suivre la guerre en direct sans spammer',
          body: 'Active le bilan hebdomadaire dans Kotbo pour poster chaque lundi matin le résumé de la semaine dans chaque QG : points gagnés, place au classement et meilleurs contributeurs. Ajoute un salon de flux dédié si tu veux afficher les variations en temps réel sans notifier les membres, et partage le lien de la page publique du classement',
        },
      ],
      faq: [
        {
          q: 'Combien de clans faut-il pour une guerre de clans sur Discord ?',
          a: 'Trois ou quatre clans fonctionnent le mieux. Avec deux clans seulement, un écart se creuse vite ; avec plus de six, les QG deviennent trop calmes sur un serveur de taille moyenne',
        },
        {
          q: 'Comment éviter le spam pendant une guerre de clans ?',
          a: 'Relie les points de clan aux passages de niveau plutôt qu’au nombre brut de messages, et laisse AutoMod filtrer les envois répétés',
        },
        {
          q: 'Peut-on voir l’historique des guerres de clans passées ?',
          a: 'Oui. À la clôture de chaque saison, Kotbo enregistre le classement final et les scores restent consultables avec /clan historique',
        },
        {
          q: 'Que gagne le clan vainqueur en fin de saison ?',
          a: 'Tu peux activer le titre [CHAMPION] sur la catégorie de son QG, un bonus de chances aux giveaways et le rôle de chef remis au meilleur contributeur',
        },
      ],
    },
    en: {
      title: 'Discord Clan War Bot: Seasons, Points & Rules',
      h1: 'How to run a Discord clan war without spam or drama',
      description:
        'Run a Discord clan war with clear rules: point sources, season length, weekly recaps, /paris bets and anti-spam guardrails using Kotbo.',
      lead: 'A clan war wakes up a quiet Discord server fast, as long as the rules are clear on day one. Without structure, members flood chat for XP or accuse staff of rigging scores. Here is how to set season length, scoring and fair-play rules',
      tldr: 'Keep clan war seasons between four and six weeks, tie points to rate-limited actions instead of raw message counts, and reset scores at the end of every cycle. Kotbo tracks points, posts Monday HQ recaps and handles season rewards',
      sections: [
        {
          h2: 'Picking season length and clan count',
          body: 'An endless competition kills motivation for newcomers once one team pulls far ahead. Set a clear end date before the war starts so every season feels winnable',
          table: {
            caption: 'Recommended Discord clan war formats by server size',
            headers: ['Server size', 'Clans', 'Season length', 'End-of-season reward'],
            rows: [
              ['Small (50 to 200 members)', '2 or 3 clans', '4 weeks', '[CHAMPION] HQ category tag and leader role'],
              ['Medium (200 to 1,000)', '3 or 4 clans', '4 to 6 weeks', 'Giveaway odds boost + top contributor leader role'],
              ['Large (1,000+ members)', '4 to 6 clans', '1 calendar month', 'Public live leaderboard page + season trophy'],
            ],
          },
        },
        {
          h2: 'Scoring points without chat spam',
          body: 'Rewarding every raw message directly turns general chat into gibberish. Kotbo ties clan points to rate-limited progress and optional community modules',
          points: [
            'Level-ups: because leveling XP already enforces a cooldown per message, rapid-fire spam adds zero points',
            'Server boosts: an immediate point boost for the booster’s clan',
            'Channel drops: random clickable drops in active channels that award clan points',
            'Daily Algo and RPG: coding challenges and RPG boss or quest wins feed clan totals when enabled',
            'Manual staff adjustments: add tournament prizes or deduct penalty points from the dashboard',
          ],
          links: [
            { href: '/en/blog/discord-clan-bot', label: 'Full guide: set up a Discord clan system with Kotbo' },
          ],
        },
        {
          h2: 'Adding friendly wagers with /paris',
          body: 'Point bets give rivals a way to settle trash talk before a weekend tournament. Set a sensible max stake in your rules so one member cannot tank a close race in a single bet',
          commands: [
            { name: '/paris duel', body: 'Challenge a specific rival (or open the duel to the first taker) with a referee to settle the winner' },
            { name: '/paris equipes', body: 'Team-versus-team wager where the winning side splits the pot in proportion to stakes' },
            { name: '/clan paris', body: 'Check your open bets, net balance and debt privately' },
          ],
        },
        {
          h2: 'Fair-play rules to pin before launch',
          body: 'Post these four rules in your season announcement so moderators never have to improvise mid-war',
          steps: [
            { title: 'One account per player', body: 'Alts used to farm clan points or double-enter drops result in point deductions and sanctions' },
            { title: 'No XP flooding', body: 'Short spam strings trigger AutoMod and earn nothing toward clan totals' },
            { title: 'Keep HQ channels private', body: 'Rival banter belongs in public arena channels, not inside another team’s HQ' },
            { title: 'Transparent season rollbacks', body: 'If a season closes by mistake, admins can roll back the close cleanly from the Kotbo dashboard' },
          ],
          links: [
            { href: '/en/blog/alt-accounts-discord-polls', label: 'Stop alt accounts from gaming Discord polls and events' },
          ],
        },
        {
          h2: 'Live standings without ping fatigue',
          body: 'Turn on Kotbo’s weekly recap to post each clan’s Monday summary inside its HQ (points earned, rank and top contributors). Pair it with an optional silent feed channel for real-time point changes and share the public leaderboard page so members can watch the race live',
        },
      ],
      faq: [
        {
          q: 'How many clans should a Discord server have for a clan war?',
          a: 'Three or four clans work best on most servers. Two clans often turn into a runaway lead, while six or more spread activity too thin in HQ channels',
        },
        {
          q: 'How do you stop members from spamming during a clan war?',
          a: 'Tie clan points to level-ups rather than raw message count so XP cooldowns cap spam, and keep AutoMod active on duplicate messages',
        },
        {
          q: 'Can you view past Discord clan war seasons?',
          a: 'Yes. When a season ends, Kotbo archives the final standings and anyone can check past winners with /clan historique',
        },
        {
          q: 'What does the winning clan get at the end of the season?',
          a: 'Admins can award a [CHAMPION] tag on the winning HQ category, boosted giveaway odds for clan members and the leader role for the top contributor',
        },
      ],
    },
  },
};
