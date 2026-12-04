/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'analyser-statistiques-serveur-discord', en: 'discord-server-analytics' },
  date: '2027-03-10',
  author: 'Kotbo',
  modules: ['analytics'],
  series: 'growth',
  text: {
    fr: {
      title: 'Analyser les stats d’un serveur Discord : les courbes',
      h1: 'Analyser les statistiques d’un serveur Discord : rétention, heures actives et invitations',
      description:
        'Lire les vraies courbes d’un serveur Discord dans Server Insights et Kotbo : rétention des nouveaux, heures actives par créneau et rétention par invitation.',
      lead: 'Compter le nombre total de membres flatte l’ego, mais un serveur de mille inscrits avec dix messages par jour se vide en silence. Pour savoir si ta communauté tient dans le temps, trois courbes comptent vraiment : la rétention des nouveaux, la carte des heures actives et la rétention par invitation',
      tldr: 'Discord Server Insights donne une vue agrégée à partir de 500 membres en mode Communauté, mais reste aveugle en dessous et ne détaille pas les invitations. Kotbo mesure messages, vocal, heures actives et rétention par lien dès le premier membre (7 jours sur l’offre gratuite, historique complet et cohortes dans Plus)',
      sections: [
        {
          h2: 'Ce que Server Insights montre (et cache)',
          body: 'L’outil natif Server Insights vit dans Paramètres du serveur, mais Discord ne l’ouvre qu’aux serveurs Communauté ayant atteint au moins 500 membres et avec quelques jours de délai de calcul. Quand il est débloqué, vérifie quand même ses angles morts',
          points: [
            'Tu vois la croissance globale, la rétention des nouveaux à une semaine et le volume de membres qui communiquent',
            'Sous 500 membres, tu n’as aucune courbe native dans Discord',
            'Tu ne peux pas comparer la rétention entre deux liens d’invitation précis (Disboard face à un partenaire ou à TikTok)',
            'Aucune carte heure par heure sur la semaine pour caler tes annonces, ni distinction entre comptes abandonnés et lecteurs silencieux',
          ],
        },
        {
          h2: 'Lire la rétention et les départs',
          body: 'La croissance nette (entrées moins sorties) ne suffit pas : il faut savoir à quel moment les nouveaux décrochent pour corriger le bon maillon',
          items: [
            { title: 'Départs sous 24 heures', body: 'Dans Arrivées et départs de Kotbo (partie Plus), l’indicateur Repartis en moins de 24 h isole la part des arrivants partis le jour même. Un pic indique un accueil confus, une pub trompeuse ou des bots' },
            { title: 'Ancienneté au départ', body: 'La répartition des départs (moins d’1 jour, 7 jours, 30 jours, 180 jours ou plus) montre si tu perds des curieux dès l’entrée ou des habitués qui s’ennuient après un mois' },
            { title: 'Tableau de cohortes', body: 'L’onglet Cohortes suit semaine après semaine quelle proportion d’une vague d’arrivants écrit ou parle encore après deux, quatre ou huit semaines' },
            { title: 'Membres silencieux', body: 'Sépare les comptes vraiment inactifs des membres qui lisent, réagissent ou écoutent en vocal sans envoyer de messages' },
          ],
          links: [
            { href: '/blog/statistiques-serveur-discord', label: 'Découvrir toutes les vues Statistiques et Santé du serveur' },
          ],
        },
        {
          h2: 'Trouver les vraies heures actives',
          body: 'Poster une annonce à 10 heures du matin parce que tu es disponible condamne souvent ton message au silence. L’onglet Heures d’activité (inclus dans l’offre gratuite de Kotbo sur 7 jours) croise les jours et les heures dans le fuseau du serveur',
          points: [
            'Bascule la grille entre messages, membres actifs, vocal, arrivées, départs ou solde net pour voir quand le serveur vit vraiment',
            'Active le mode variation par rapport à la période précédente pour repérer si un nouveau créneau horaire décolle ou s’éteint',
            'Repère les trois meilleurs créneaux pour lancer tes événements ou annonces importantes, et le créneau calme pour tes maintenances',
          ],
        },
        {
          h2: 'Rétention par lien d’invitation',
          body: 'Une source qui t’envoie cinquante personnes dont quarante-cinq repartent dans la semaine coûte plus d’effort de modération qu’elle n’apporte de membres actifs. La page Invitations de Kotbo (gratuite avec le module Membres) croise provenance et rétention',
          steps: [
            { title: 'Isole chaque source avec un lien fixe', body: 'Crée une invitation sans expiration pour chaque partenaire, annuaire ou réseau social' },
            { title: 'Nomme la provenance dans le dashboard', body: 'Dans Invitations, clique sur Nommer pour regrouper plusieurs codes sous une même étiquette' },
            { title: 'Compare le taux de rétention', body: 'L’onglet Provenances classe chaque source par arrivées, départs et pourcentage de membres toujours présents' },
          ],
          links: [
            { href: '/blog/tracker-invitations-discord', label: 'Configurer le suivi d’invitations et les provenances' },
            { href: '/blog/promouvoir-serveur-discord', label: 'Promouvoir ton serveur en mesurant ce qui reste' },
          ],
        },
        {
          h2: 'Commandes slash et lecture diagnostique',
          body: 'Pour vérifier une tendance sans ouvrir le navigateur, deux commandes slash donnent l’essentiel dans Discord, puis ce tableau aide à traduire un signal en action concrète',
          commands: [
            { name: '/serverstats periode:<7|30|90>', body: 'Génère une carte récapitulative avec messages, minutes vocales, nouveaux arrivants, membres actifs et effectif total sur 7, 30 ou 90 jours' },
            { name: '/stats membre:<membre> periode:<7|30|90>', body: 'Affiche l’activité d’un membre (messages, vocal, jours actifs et courbe) ou la tienne si aucun membre n’est précisé' },
          ],
          table: {
            caption: 'Grille de lecture rapide des courbes Analytics Kotbo',
            headers: ['Signal observé', 'Cause probable', 'Correctif concret'],
            rows: [
              ['Départs sous 24 h élevés sur une provenance', 'Promesse d’annonce décalée ou accueil bloquant', 'Revoir la fiche source ou simplifier l’Onboarding'],
              ['Messages stables mais membres actifs en baisse', 'Deux ou trois habitués monopolisent le chat', 'Ouvrir un sujet large aux heures de pointe ou relancer un événement'],
              ['Temps de réponse médian qui s’allonge', 'Questions des nouveaux noyées ou trop de salons', 'Fusionner les salons calmes et épingler une FAQ'],
              ['Baisse nette entre semaine 2 et semaine 4', 'Rien ne donne envie de revenir après la découverte', 'Instaurer un rendez-vous hebdomadaire ou des quêtes simples'],
            ],
          },
        },
      ],
      faq: [
        {
          q: 'À partir de combien de membres a-t-on Server Insights sur Discord ?',
          a: 'Discord demande d’activer le mode Communauté et d’atteindre au moins 500 membres, plus un délai de quelques jours pour générer les premiers graphiques. Sous ce seuil, il faut passer par un bot comme Kotbo',
        },
        {
          q: 'Les statistiques de Kotbo sont-elles gratuites ?',
          a: 'Oui en partie : l’offre gratuite inclut 7 jours d’historique sur les onglets principaux (Aperçu, Messages, Vocal, Heures d’activité, Membres, Arrivées et départs, Modération, Boosts), le score Santé du serveur et toute la page Invitations. L’historique complet, les cohortes, l’entonnoir d’arrivée et les prévisions font partie de Kotbo Plus',
        },
        {
          q: 'Comment voir la rétention par lien d’invitation sur Discord ?',
          a: 'Discord natif affiche seulement le nombre d’utilisations d’un lien. Dans Kotbo, la page Invitations calcule pour chaque code et chaque provenance nommée le nombre d’arrivées, de départs et le pourcentage de membres encore présents',
        },
        {
          q: 'Comment connaître les heures les plus actives de son serveur ?',
          a: 'Ouvre l’onglet Heures d’activité dans Analytics sur Kotbo : la carte jour × heure affiche l’activité réelle dans ton fuseau horaire et met en avant les meilleurs créneaux pour publier ou organiser un événement',
        },
        {
          q: 'Quelle est la différence entre /serverstats et le dashboard ?',
          a: '/serverstats publie une image synthétique rapide directement dans Discord sur 7, 30 ou 90 jours. Le dashboard ajoute les courbes détaillées, la carte horaire, la comparaison entre périodes et la rétention par invitation',
        },
      ],
    },
    en: {
      title: 'Discord Server Analytics: Reading the Real Curves',
      h1: 'Discord server analytics: how to read retention, active hours and invite quality',
      description:
        'How to read real Discord server analytics in Server Insights and Kotbo: member retention cohorts, hourly activity heatmaps and retention by invite link.',
      lead: 'Watching total member count climb feels good, yet a server with a thousand members and ten messages a day is quietly dying. To see whether your community actually holds people, watch three curves: new-member retention, hourly activity and retention by invite source',
      tldr: 'Discord Server Insights opens at 500 members in Community mode and skips per-invite retention or hourly heatmaps. Kotbo tracks messages, voice, active hours and invite retention from member one, with 7 days on core Analytics tabs free and full history, cohorts and forecasts in Plus',
      sections: [
        {
          h2: 'What Discord Server Insights misses',
          body: 'Server Insights sits in Server Settings once your server turns on Community mode and reaches at least 500 members, after a few days of data processing. Even when enabled, it leaves blind spots',
          points: [
            'Under 500 members, Discord gives you no native analytics charts at all',
            'Numbers stay high-level: you see aggregate retention, not which invite link brought people who stayed',
            'There is no day-by-hour heatmap across metrics to time announcements or events',
            'Native insights do not separate ghost accounts from silent members who still read or join voice',
          ],
        },
        {
          h2: 'Reading retention and early leaves',
          body: 'Net growth alone hides timing. Knowing whether newcomers leave in twenty minutes or fade out after three weeks tells you exactly what to fix',
          items: [
            { title: 'Under-24-hour quick leaves', body: 'Kotbo’s Joins and leaves view (Plus insights) tracks Left within 24 h, the share of joins who leave the same day. High quick-leave rates point to confusing Onboarding, misleading promos or raid bots' },
            { title: 'Departures by tenure', body: 'Breaking leaves down by tenure (under 1 day, 7 days, 30 days, 180 days or longer) separates first-impression failures from mid-term boredom' },
            { title: 'Activity cohort triangle', body: 'The Cohorts tab tracks week by week how many members from each arrival wave remain active two, four or eight weeks later' },
            { title: 'Silent members view', body: 'Distinguishes dead accounts from members who still read, react or sit in voice without chatting' },
          ],
          links: [
            { href: '/en/blog/discord-server-stats', label: 'Explore all Kotbo server stats and Server health tools' },
          ],
        },
        {
          h2: 'Finding your real active hours',
          body: 'Posting events whenever staff happens to be free leaves announcements unread. Kotbo’s Activity hours tab (included on the free plan over 7 days) plots a day-by-hour grid in your server’s timezone',
          points: [
            'Switch metrics between messages, active members, voice minutes, joins, leaves or net joins',
            'Toggle period comparison to see whether weekday evenings or weekend afternoons are growing or cooling down',
            'Pick your top three time slots for announcements and events, and keep quiet morning windows for maintenance',
          ],
        },
        {
          h2: 'Tracking retention by invite source',
          body: 'An ad channel sending fifty joins where forty-five leave before Friday wastes moderation time without building regulars. Kotbo’s Invites page (free under the Members module) connects every code to retention',
          steps: [
            { title: 'Create one link per channel', body: 'Generate a permanent invite for each partner, listing site or social bio' },
            { title: 'Label the source in Kotbo', body: 'In the Invites tab, click Name next to a code and group related links under one label' },
            { title: 'Compare retention in Sources', body: 'Sort sources by joins, departures and percentage of members still on the server' },
          ],
          links: [
            { href: '/en/blog/discord-invite-tracker', label: 'Set up invite tracking and source labels' },
            { href: '/en/blog/promote-discord-server', label: 'Promote your Discord server while measuring retention' },
          ],
        },
        {
          h2: 'Slash commands and reading signals',
          body: 'Two slash commands bring quick summaries into Discord, while this diagnostic table helps turn dashboard signals into concrete fixes',
          commands: [
            { name: '/serverstats', body: 'Posts an image summary of messages, voice minutes, new members, active members and server total over 7, 30 or 90 days' },
            { name: '/stats', body: 'Shows a member’s messages, voice minutes, active days and activity curve over 7, 30 or 90 days (or your own stats by default)' },
          ],
          table: {
            caption: 'Diagnostic cheat sheet for Discord server analytics',
            headers: ['Observed curve', 'Likely cause', 'Concrete fix'],
            rows: [
              ['High 24h leave rate on one invite', 'Misleading promo copy or gated entry wall', 'Update the source pitch or simplify Onboarding'],
              ['Flat messages while active members drop', 'Two or three regulars dominate every chat', 'Host a broad prompt at peak hours or rotate topics'],
              ['Median response time climbing', 'Questions buried or split across too many rooms', 'Merge quiet channels and pin clear FAQ links'],
              ['Drop-off between week 2 and week 4', 'No recurring reason to return after joining', 'Add a weekly event, digest or light quests'],
            ],
          },
        },
      ],
      faq: [
        {
          q: 'How many members do you need for Discord Server Insights?',
          a: 'Discord requires Community mode enabled and at least 500 members, plus a few days for initial data processing. Smaller servers need a bot like Kotbo to track activity and growth',
        },
        {
          q: 'Are Kotbo’s server analytics free?',
          a: 'Core tabs (Overview, Messages, Voice, Activity hours, Members, Joins and leaves, Moderation and Boosts) over the last 7 days, Server health overview and the full Invites page are free. Full history, cohorts, the onboarding funnel and forecasts are in Kotbo Plus',
        },
        {
          q: 'How can I see retention per Discord invite link?',
          a: 'Discord’s native Invites menu only tracks total uses. Kotbo’s Invites page records joins, leaves and live retention percentage for every invite code and named source',
        },
        {
          q: 'How do I check when my Discord server is most active?',
          a: 'Open the Activity hours tab inside Kotbo Analytics to see a 7-day by 24-hour grid of messages, voice and active members adjusted to your timezone',
        },
        {
          q: 'What is the difference between /serverstats and the web dashboard?',
          a: '/serverstats renders a quick 7, 30 or 90-day snapshot inside Discord, while the dashboard adds heatmaps, cohort retention, departure tenure and per-invite source breakdowns',
        },
      ],
    },
  },
};
