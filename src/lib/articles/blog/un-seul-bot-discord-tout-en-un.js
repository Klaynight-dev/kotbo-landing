/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'un-seul-bot-discord-tout-en-un', en: 'all-in-one-discord-bot' },
  date: '2027-01-05',
  author: 'Kotbo',
  modules: ['analytics', 'automod', 'tickets', 'leveling'],
  series: 'growth',
  text: {
    fr: {
      title: 'Bot Discord tout-en-un : remplacer cinq bots',
      h1: 'Remplacer cinq bots Discord par un seul : méthode et limites',
      description:
        'Passer à un bot Discord tout-en-un : faire l’inventaire, ce que couvre l’offre gratuite de Kotbo, migrer sans casse et savoir quand garder plusieurs bots.',
      lead: 'Un bot pour la modération, un pour les niveaux, un pour les tickets, un pour les giveaways : chacun a ses permissions, son dashboard et sa panne. Regrouper peut simplifier, à condition de le faire par étapes.',
      tldr: 'Passer d’une pile de cinq bots à un bot tout-en-un comme Kotbo réduit le nombre d’autorisations à risque et rassemble sanctions, tickets, niveaux et logs sur une seule fiche membre. L’offre gratuite couvre les besoins courants sans limite de durée ; la bascule se fait module par module sans couper l’ancien bot avant vérification.',
      sections: [
        {
          h2: 'Faire l’inventaire avant de toucher aux rôles',
          body: 'Note pour chaque bot ce que ton staff utilise vraiment chaque semaine. La plupart des serveurs gardent deux ou trois bots pour une seule commande oubliée.',
          points: [
            'Les fonctions actives et les salons concernés (accueil, logs, tickets, annonces)',
            'Les permissions accordées, en particulier la case Administrateur',
            'Les données à ne pas perdre : classements de niveaux, historiques de sanctions, tickets ouverts',
            'Les commandes slash que tes membres tapent par habitude',
          ],
          table: {
            caption: 'Exemple d’audit d’une pile de bots Discord',
            headers: ['Besoin du serveur', 'Bot habituel', 'Dans Kotbo', 'Offre Kotbo'],
            rows: [
              ['Modération, AutoMod et anti-raid', 'Dyno / Wick', 'Sanctions, AutoMod, Shield', 'Gratuit'],
              ['Journaux d’activité et de messages', 'Carl-bot / Dyno', 'Logs par type d’événement', 'Gratuit'],
              ['Tickets support et formulaires', 'Ticket Tool', 'Tickets Discord, web et e-mail', 'Gratuit'],
              ['Niveaux, XP et rôles de palier', 'MEE6 / DraftBot', 'Leveling & XP + import classement', 'Gratuit'],
              ['Gestion du staff et absences', 'Tableur + salon Discord', 'Hiérarchies, absences, évaluations', 'Plus (5 € HT/mois)'],
            ],
          },
        },
        {
          h2: 'Ce que l’offre gratuite de Kotbo couvre déjà',
          body: 'L’essentiel d’un serveur communautaire tourne sans abonnement ni limite de durée, avec des plafonds raisonnables sur certains éléments comme le nombre de formulaires ou de sauvegardes.',
          items: [
            {
              title: 'Modération et sécurité',
              body: 'Sanctions graduées, AutoMod, journaux détaillés, anti-raid Shield, vérification captcha, modération des pseudos et détection des doubles comptes.',
              link: { feature: 'automod', label: 'Voir le module AutoMod' },
            },
            {
              title: 'Logs et dossiers membres',
              body: 'Chaque message supprimé ou modifié, rôle changé ou vocal rejoint est archivé avec l’avant et l’après sur la fiche du membre.',
              link: { feature: 'logs', label: 'Voir le module Logs' },
            },
            {
              title: 'Tickets et support',
              body: 'Panneaux à types, formulaires d’ouverture, transcriptions archivées et formulaire web pour les personnes hors de Discord.',
              link: { feature: 'tickets', label: 'Voir le module Tickets' },
            },
            {
              title: 'Communauté et niveaux',
              body: 'Niveaux texte et vocal, rôles de récompense, giveaways à conditions, événements, suggestions, Starlight et suivi sur 7 jours.',
              link: { feature: 'leveling', label: 'Voir le module Niveaux' },
            },
          ],
        },
        {
          h2: 'Migrer sans casse en quatre étapes',
          body: 'Ne retire jamais tes anciens bots le premier jour. Fais tourner Kotbo à côté, migre une fonction à la fois et vérifie avec un membre test.',
          steps: [
            { title: 'Commence par ce qui n’a pas d’historique', body: 'Messages de bienvenue, règlement, rôles à boutons et auto-réponses se recréent en dix minutes.' },
            { title: 'Importe les niveaux et reprends les salons', body: 'Kotbo repère les bots connus à l’installation (MEE6, Dyno, Ticket Tool, Carl-bot) et importe les classements publics MEE6, DraftBot ou Lurkr.' },
            { title: 'Désactive le doublon aussitôt', body: 'Deux bots qui répondent au même événement (deux messages de bienvenue ou deux AutoMod) perturbent les membres.' },
            { title: 'Retire le bot devenu inutile', body: 'Quand aucun salon ni rôle ne dépend plus de l’ancien bot, retire-le du serveur pour supprimer ses permissions.' },
          ],
        },
        {
          h2: 'Quand garder plusieurs bots reste pertinent',
          body: 'Un bot unique simplifie la vie du staff, mais il reste aussi un point de panne unique. Garde un outil spécialisé s’il répond à un usage précis dont ton serveur dépend (par exemple un bot musical, un bot de jeu dédié ou une économie globale partagée entre serveurs). Vérifie aussi dans la grille des offres ce qui relève de l’abonnement Plus, notamment la gestion complète du staff, l’IA de modération AegisAI et le serveur MCP.',
        },
      ],
      faq: [
        { q: 'Un bot tout-en-un est-il plus sûr pour un serveur Discord ?', a: 'Moins de bots, c’est moins de jetons tiers et moins de permissions accordées sur le serveur. La sécurité dépend toujours des droits laissés : Kotbo ne demande jamais la permission Administrateur.' },
        { q: 'Faut-il activer les 58 modules dès l’installation ?', a: 'Non. Chaque module s’active et se coupe indépendamment depuis le dashboard : n’active que ceux dont ton serveur a besoin.' },
        { q: 'Kotbo est-il entièrement gratuit ?', a: 'Non. Une offre gratuite sans limite de durée couvre la modération, les logs, les tickets, les niveaux, l’accueil et les giveaways ; l’offre Plus ajoute la gestion du staff, AegisAI, le site web et le serveur MCP (5 € HT/mois ou 30 € HT/an).' },
        { q: 'Peut-on garder un ancien bot temporairement pendant la transition ?', a: 'Oui. Coupe uniquement les modules déjà repris sur Kotbo pour éviter les réponses en double.' },
      ],
    },
    en: {
      title: 'All-in-one Discord bot: replace five bots',
      h1: 'Replace five Discord bots with one: method and limits',
      description:
        'Move to an all-in-one Discord bot: take stock, what Kotbo’s free plan covers, migrate safely and know when to keep several bots.',
      lead: 'One bot for moderation, one for levels, one for tickets, one for giveaways: each has its permissions, its dashboard and its outages. Merging simplifies daily work, as long as you do it in steps.',
      tldr: 'Consolidating five bots into one all-in-one tool like Kotbo cuts risky permissions and ties sanctions, tickets, levels and logs to a single member profile. Kotbo’s free tier covers everyday modules with no time limit; switch one feature at a time before removing old bots.',
      sections: [
        {
          h2: 'Take stock before touching roles',
          body: 'Write down what your staff actually uses every week. Most servers keep two or three bots around for a single forgotten command.',
          points: [
            'Active features and the channels they touch (welcome, logs, tickets, announcements)',
            'Granted permissions, especially Administrator',
            'Data you cannot lose: level leaderboards, sanction logs, open tickets',
            'Slash commands your members rely on',
          ],
          table: {
            caption: 'Sample Discord bot stack audit',
            headers: ['Server need', 'Common bot', 'In Kotbo', 'Kotbo tier'],
            rows: [
              ['Moderation, AutoMod & anti-raid', 'Dyno / Wick', 'Sanctions, AutoMod, Shield', 'Free'],
              ['Message and server logs', 'Carl-bot / Dyno', 'Per-event logging channels', 'Free'],
              ['Support tickets and forms', 'Ticket Tool', 'Discord, web & email tickets', 'Free'],
              ['Levels, XP and reward roles', 'MEE6 / DraftBot', 'Leveling & XP + leaderboard import', 'Free'],
              ['Staff management & absences', 'Spreadsheet + channel', 'Ranks, time off, reviews', 'Plus (€5/mo excl. VAT)'],
            ],
          },
        },
        {
          h2: 'What Kotbo’s free plan already covers',
          body: 'Core community management runs without a subscription or time limit, with sensible caps on a few items such as custom forms or backups.',
          items: [
            {
              title: 'Moderation and security',
              body: 'Graduated sanctions, AutoMod, detailed logs, Shield anti-raid, captcha verification, nickname filtering and alt account detection.',
              link: { feature: 'automod', label: 'Explore AutoMod' },
            },
            {
              title: 'Logs and member dossiers',
              body: 'Edited or deleted messages, role changes and voice activity are archived with before-and-after context on each member profile.',
              link: { feature: 'logs', label: 'Explore Discord logs' },
            },
            {
              title: 'Support tickets',
              body: 'Typed panels, pre-open forms, saved transcripts and web form tickets for people outside Discord.',
              link: { feature: 'tickets', label: 'Explore Tickets' },
            },
            {
              title: 'Community and levels',
              body: 'Text and voice XP, role rewards, conditional giveaways, events, suggestions, Starlight and 7-day analytics.',
              link: { feature: 'leveling', label: 'Explore Leveling' },
            },
          ],
        },
        {
          h2: 'Migrate safely in four steps',
          body: 'Never kick existing bots on day one. Run Kotbo alongside them, move one feature at a time and test each module before switching.',
          steps: [
            { title: 'Start with stateless features', body: 'Welcome messages, rules, button roles and auto-replies take minutes to set up.' },
            { title: 'Import levels and reuse channels', body: 'Kotbo detects known bots at setup (MEE6, Dyno, Ticket Tool, Carl-bot) and imports public MEE6, DraftBot or Lurkr leaderboards.' },
            { title: 'Turn off duplicates immediately', body: 'Two bots reacting to the same join or message event confuse members.' },
            { title: 'Remove the retired bot', body: 'Once nothing depends on the old bot, remove it so its permissions disappear.' },
          ],
        },
        {
          h2: 'When keeping several bots makes sense',
          body: 'A single bot is easier for staff to learn, though it is also a single point of failure. Keep a specialist tool if it powers a unique workflow you depend on (such as a dedicated music bot or cross-server game economy), and check the pricing table for Plus-only modules like full staff management, AegisAI moderation and the MCP server.',
        },
      ],
      faq: [
        { q: 'Is an all-in-one bot safer for a server?', a: 'Fewer bots mean fewer third-party permissions to audit. Kotbo never requests the Administrator permission.' },
        { q: 'Should I enable all 58 modules?', a: 'No. Every module toggles independently in the dashboard; turn on only what your server uses.' },
        { q: 'Is Kotbo entirely free?', a: 'No. A free plan with no time limit covers moderation, logs, tickets, levels and giveaways; Plus adds staff management, AegisAI, community websites and the MCP server (€5/month excl. VAT or €30/year).' },
        { q: 'Can I keep my old bot while migrating?', a: 'Yes, just turn off each overlapping module on the old bot as you switch it over to Kotbo.' },
      ],
    },
  },
};
