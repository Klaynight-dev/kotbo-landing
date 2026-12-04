/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'meilleurs-bots-discord', en: 'best-discord-bots' },
  date: '2027-01-24',
  author: 'Kotbo',
  modules: ['settings'],
  series: 'growth',
  text: {
    fr: {
      title: 'Meilleurs bots Discord : comparatif honnête par besoin',
      h1: 'Meilleurs bots Discord : quel bot choisir selon les besoins de ton serveur',
      description:
        'Comparatif honnête des meilleurs bots Discord par besoin : outils natifs, MEE6, Dyno, Carl-bot, Ticket Tool, RaidProtect, DraftBot et Kotbo dès 0 €.',
      lead: 'Chercher le meilleur bot Discord revient souvent à empiler quatre ou cinq bots gratuits qui se marchent dessus. Avant d’inviter quoi que ce soit, regarde d’abord ce que Discord gère déjà tout seul, puis choisis un bot par besoin réel plutôt que par popularité',
      tldr: 'Discord couvre déjà l’AutoMod de base, l’Onboarding, les sondages et les événements planifiés sans bot. Pour le reste, tu peux associer des bots spécialisés (Dyno, Carl-bot, Ticket Tool, RaidProtect, DraftBot) ou regrouper 58 modules dans Kotbo gratuitement pour la modération, les tickets et les niveaux',
      sections: [
        {
          h2: 'Ce que Discord gère déjà sans bot',
          body: 'Installer un bot pour une fonction native ajoute des permissions inutiles et une panne potentielle de plus. Sur un petit serveur ou au lancement, quatre outils intégrés suffisent souvent à couvrir l’essentiel',
          points: [
            'L’AutoMod natif bloque déjà les mots interdits, les mentions en masse et le spam avant même que le message apparaisse dans le salon',
            'L’Onboarding et l’écran de règlement attribuent les premiers rôles et canaux par défaut dès l’arrivée',
            'Les sondages natifs et événements planifiés remplacent les vieux bots de vote et de calendrier',
            'Le timeout natif suspend un membre sans avoir à bricoler un rôle muet sur chaque salon',
          ],
        },
        {
          h2: 'Comparatif par besoin réel',
          body: 'Aucun bot ne domine tous les usages à la fois. Le bon choix dépend de ce qui te manque vraiment par rapport aux outils natifs de Discord et de la langue de ton équipe',
          table: {
            caption: 'Comparatif des principaux bots Discord selon le besoin du serveur',
            headers: ['Besoin principal', 'Options connues', 'Limites en gratuit', 'Ce que Kotbo change'],
            rows: [
              ['Niveaux, XP et rôles de palier', 'MEE6, DraftBot', 'Rôles de niveau payants sur MEE6 (≈ 12 €/mois complet)', 'Gratuit sans pub + import public MEE6 et DraftBot'],
              ['Modération, AutoMod et logs', 'Dyno, Carl-bot', 'Interface en anglais, pas de tickets ni doubles comptes', 'Gratuit en FR/EN + fiche membre unique et casier'],
              ['Anti-raid et sécurité', 'RaidProtect, Wick', 'Pure sécurité : il faut d’autres bots à côté', 'Shield anti-raid, anti-nuke et doubles comptes gratuits'],
              ['Tickets support', 'Ticket Tool', 'Panneaux limités en gratuit (≈ 7 €/mois en payant)', 'Panneaux illimités, formulaire web et e-mail gratuits'],
              ['Rôles boutons et embeds', 'Carl-bot, DraftBot', 'Interface vieillissante ou absence de tickets sur DraftBot', 'Rôles à boutons, créateur d’embeds et workflows gratuits'],
              ['Gestion du staff et IA', 'Tableurs + bots maison', 'Absent de la quasi-totalité des bots grand public', 'Inclus dans Kotbo Plus à 5 € HT/mois (2,50 € HT/mois à l’an)'],
            ],
          },
          links: [
            { href: '/alternatives/mee6', label: 'Comparer Kotbo et MEE6 en détail (et importer tes niveaux)' },
            { href: '/alternatives/dyno', label: 'Comparer Kotbo et Dyno pour la modération' },
          ],
        },
        {
          h2: 'Quand choisir un bot spécialisé',
          body: 'Regrouper tous les modules dans un seul tableau de bord simplifie les permissions, mais un bot généraliste n’est pas toujours la meilleure réponse',
          items: [
            { title: 'Bot pure sécurité minimaliste', body: 'Si tu refuses d’avoir des niveaux, des tickets ou un système communautaire sur le même jeton que ta sécurité, RaidProtect reste léger et ciblé' },
            { title: 'Habitudes sur Carl-bot ou Dyno', body: 'Si ton équipe anglophone maîtrise déjà des dizaines de tags Carl-bot ou de commandes personnalisées Dyno, tout migrer sans raison fait perdre du temps' },
            { title: 'Économie globale inter-serveurs', body: 'Un bot de mini-jeux ou d’économie partagée entre serveurs garde un intérêt propre qu’un outil de gestion communautaire ne cherche pas à imiter' },
            { title: 'Abonnement MEE6 Lifetime déjà payé', body: 'Si tu as payé MEE6 à vie et que tu n’as besoin ni de tickets web ni de gestion du staff, inutile de changer par principe' },
          ],
          links: [
            { href: '/alternatives/carl-bot', label: 'Voir le comparatif complet Kotbo vs Carl-bot' },
          ],
        },
        {
          h2: 'Pourquoi regrouper dans Kotbo',
          body: 'Quand un serveur passe les cent membres actifs, le vrai problème devient l’éparpillement : une sanction dans Dyno, un ticket dans Ticket Tool, une suspicion de double compte sur un salon privé et un tableau de présences staff sur Google Sheets',
          steps: [
            { title: 'Un seul jeu de permissions', body: 'Kotbo ne demande jamais la permission Administrateur et détaille chaque droit par module activé' },
            { title: 'Une fiche membre unifiée', body: 'Chaque modérateur voit au même endroit les sanctions, les preuves, les tickets ouverts, les comptes liés et l’activité du membre' },
            { title: 'Gratuit pour le socle quotidien', body: 'Modération, AutoMod, Shield anti-raid, doubles comptes, logs, tickets Discord et web, niveaux, accueil, giveaways et alertes Twitch/YouTube restent gratuits sans limite de durée' },
            { title: 'Un prix unique pour aller plus loin', body: 'L’offre Plus à 5 € HT/mois (30 € HT/an) ouvre la gestion du staff, l’IA AegisAI, le site public, le serveur MCP et les modules d’engagement avancé, quelle que soit la taille du serveur' },
          ],
        },
        {
          h2: 'Trois configurations prêtes à copier',
          body: 'Plutôt que d’ajouter dix bots dès l’ouverture, adapte ta liste de bots à la taille réelle et à l’organisation de ton équipe',
          items: [
            { title: 'Serveur entre amis (moins de 50 membres)', body: 'Zéro bot obligatoire : AutoMod natif, Onboarding et quelques rôles suffisent. Ajoute un bot seulement si tu veux des alertes Twitch ou un classement d’activité' },
            { title: 'Communauté active (50 à 1 000 membres)', body: 'Outils natifs de Discord pour le règlement d’entrée, plus Kotbo gratuit pour l’AutoMod étendu, les logs par événement, les tickets support, l’anti-raid et les niveaux' },
            { title: 'Gros serveur avec équipe de modération', body: 'Kotbo Plus pour relier sanctions, candidatures staff, absences, évaluations, site vitrine et modération assistée AegisAI, éventuellement doublé d’un bot musical dédié' },
          ],
        },
      ],
      faq: [
        {
          q: 'Quel est le meilleur bot Discord gratuit en français ?',
          a: 'Pour la pure sécurité, RaidProtect est une valeur sûre en français. Pour réunir modération, AutoMod, logs, tickets avec formulaire web, niveaux sans pub, accueil et alertes Twitch/YouTube en français, Kotbo couvre l’essentiel gratuitement sans limite de durée',
        },
        {
          q: 'Combien de bots faut-il sur un serveur Discord ?',
          a: 'En général, un à trois bots suffisent largement. Plus tu empiles de bots, plus tu multiplies les permissions sensibles, les conflits entre AutoMod et les commandes en double pour tes membres',
        },
        {
          q: 'Peut-on quitter MEE6 ou DraftBot sans perdre les niveaux ?',
          a: 'Oui. L’onglet Importer du module Niveaux de Kotbo récupère les classements publics de MEE6, DraftBot et Lurkr (ou un export JSON), et laisse caler la courbe d’XP sur celle de MEE6',
        },
        {
          q: 'Quel bot choisir pour gérer les tickets gratuitement ?',
          a: 'Ticket Tool reste populaire mais limite ses panneaux et fonctions en gratuit. Kotbo inclut gratuitement les panneaux et types de tickets illimités, les transcriptions archivées et le formulaire web sans compte Discord',
        },
        {
          q: 'Faut-il donner la permission Administrateur à un bot Discord ?',
          a: 'Non. Il vaut mieux n’accorder que les permissions précises dont le bot a besoin (gérer les messages, exclure, gérer les rôles en dessous du sien). Kotbo ne demande jamais la permission Administrateur',
        },
      ],
    },
    en: {
      title: 'Best Discord Bots by Need: Honest Comparison',
      h1: 'Best Discord bots: how to pick the right bot for what your server actually needs',
      description:
        'Honest guide to the best Discord bots by use case: native Discord tools, MEE6, Dyno, Carl-bot, Ticket Tool, RaidProtect, DraftBot and Kotbo from €0.',
      lead: 'Looking for the best Discord bot often ends with five bots stepping on each other’s toes. Before adding anything, check what Discord already handles natively, then match each missing job to a bot that actually earns its permissions',
      tldr: 'Discord already covers basic AutoMod, Onboarding, polls and scheduled events out of the box. Beyond that, you can pair specialist bots (Dyno, Carl-bot, Ticket Tool, RaidProtect) or consolidate 58 modules in Kotbo with moderation, tickets and leveling free forever',
      sections: [
        {
          h2: 'What Discord handles with zero bots',
          body: 'Every third-party bot adds another token with server access and another dashboard to maintain. For a small group or brand-new community, four native Discord tools already cover the basics',
          points: [
            'Native AutoMod blocks banned words, mention spam and message floods before a message even lands in chat',
            'Onboarding and Rules Screening hand out starter roles and default channels on join',
            'Built-in Polls and Scheduled Events replace older single-purpose poll and reminder bots',
            'Timeouts mute disruptive members natively without maintaining muted-role overrides on every channel',
          ],
        },
        {
          h2: 'Best Discord bots compared by job',
          body: 'No single bot wins every category. Comparing tools side by side against what you pay and what stays free makes the trade-offs clear',
          table: {
            caption: 'Comparison of popular Discord bots by server need',
            headers: ['Main job', 'Common picks', 'Free-tier catch', 'What Kotbo does'],
            rows: [
              ['Levels, XP & role rewards', 'MEE6, DraftBot', 'MEE6 locks level role rewards behind ≈ €12/mo paywall', 'Free with zero ads + public MEE6 & DraftBot import'],
              ['Moderation & detailed logs', 'Dyno, Carl-bot', 'No support tickets or alt detection built in', 'Free moderation, case files, logs & alt detection'],
              ['Anti-raid & server security', 'RaidProtect, Wick', 'Security-only: still need extra bots for community features', 'Free Shield anti-raid, anti-nuke & alt detection'],
              ['Support tickets', 'Ticket Tool', 'Panel caps on free plan (≈ €7/mo paid)', 'Unlimited panels, transcripts & web/email tickets free'],
              ['Button roles & embeds', 'Carl-bot, DraftBot', 'Older UI on Carl-bot, no tickets on DraftBot', 'Free button/dropdown roles, embed builder & triggers'],
              ['Staff management & AI', 'Spreadsheets + custom bots', 'Missing from almost all mainstream bots', 'Included in Kotbo Plus at €5/mo excl. VAT (€2.50/mo yearly)'],
            ],
          },
          links: [
            { href: '/en/alternatives/mee6', label: 'Compare Kotbo vs MEE6 (and import your levels)' },
            { href: '/en/alternatives/dyno', label: 'Compare Kotbo vs Dyno for moderation' },
          ],
        },
        {
          h2: 'When a specialist bot still wins',
          body: 'Pulling everything into one dashboard cuts clutter, yet keeping a dedicated bot makes sense in a few clear situations',
          items: [
            { title: 'Strict security-only setup', body: 'If you prefer keeping anti-raid completely isolated from leveling or fun modules, RaidProtect or Wick remain solid single-purpose choices' },
            { title: 'Deep Carl-bot tags or Dyno scripts', body: 'If your moderators already rely on dozens of custom Carl-bot tag scripts or Dyno variables, rewriting everything overnight adds friction without immediate gain' },
            { title: 'Cross-server mini-game economies', body: 'Global economy bots like Dank Memer give members an inter-server game loop that server-management bots are not built to copy' },
            { title: 'Existing MEE6 Lifetime plan', body: 'If you already paid once years ago and only want XP and simple alerts without web tickets or staff tools, staying put costs nothing extra' },
          ],
          links: [
            { href: '/en/alternatives/ticket-tool', label: 'See how Kotbo compares with Ticket Tool' },
          ],
        },
        {
          h2: 'Why servers consolidate into Kotbo',
          body: 'Once a community passes a hundred active members, scattered tools become the real bottleneck: a warning in Dyno, a ticket transcript in Ticket Tool, an alt alert in a private room and staff absences in a spreadsheet',
          steps: [
            { title: 'Least-privilege permissions', body: 'Kotbo never asks for the Administrator permission and maps required rights clearly per active module' },
            { title: 'Shared member dossiers', body: 'Moderators check sanctions, attached evidence, past tickets, linked alts and activity history on one member profile' },
            { title: 'Generous free foundation', body: 'Moderation, AutoMod, Shield anti-raid, alt detection, per-event logs, Discord and web tickets, leveling, giveaways and Twitch/YouTube alerts stay free with no time limit' },
            { title: 'Flat pricing for advanced ops', body: 'Kotbo Plus costs €5/month excl. VAT (€30/year) regardless of member count and adds staff workflows, AegisAI, community websites, the MCP server and RPG/clans' },
          ],
        },
        {
          h2: 'Three realistic bot stacks to copy',
          body: 'Match your setup to your server’s stage instead of installing ten bots on launch day',
          items: [
            { title: 'Friends server (under 50 members)', body: 'Zero bots needed: use native AutoMod, Onboarding and Discord polls. Add a bot only if you want stream alerts or a casual XP board' },
            { title: 'Growing community (50 to 1,000 members)', body: 'Native Discord Onboarding for entry flow, plus free Kotbo for extended AutoMod, logs, support tickets, anti-raid and MEE6-free leveling' },
            { title: 'Large staffed community', body: 'Kotbo Plus to unify sanctions, staff applications, time-off tracking, reviews, a public website and AegisAI, paired with a dedicated music bot if needed' },
          ],
        },
      ],
      faq: [
        {
          q: 'What is the best free all-in-one Discord bot?',
          a: 'Kotbo includes moderation, AutoMod, Shield anti-raid, alt account detection, per-event logs, support tickets with web forms, leveling without ads, giveaways and Twitch/YouTube alerts on its free tier with no time limit',
        },
        {
          q: 'How many bots should a Discord server have?',
          a: 'One to three bots cover almost every server. Adding more creates overlapping AutoMod triggers, duplicate commands and extra third-party tokens holding server permissions',
        },
        {
          q: 'Can I replace MEE6 without resetting member levels?',
          a: 'Yes. Kotbo’s Leveling Import tab reads public leaderboards from MEE6, DraftBot and Lurkr (plus Tatsu API or JSON files) and aligns the XP curve closely with MEE6',
        },
        {
          q: 'What is the best free alternative to Ticket Tool?',
          a: 'Kotbo includes unlimited ticket types, pre-open forms, saved transcripts and web/email tickets for users outside Discord on its free tier, whereas Ticket Tool caps panels on its free plan',
        },
        {
          q: 'Should I give Discord bots the Administrator permission?',
          a: 'No. Grant only the specific permissions a bot needs for the modules you turn on, and place its role carefully in your hierarchy. Kotbo never requests Administrator',
        },
      ],
    },
  },
};
