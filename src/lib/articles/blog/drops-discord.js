/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'drops-discord', en: 'discord-drops' },
  date: '2027-03-04',
  author: 'Kotbo',
  modules: ['drops'],
  series: 'community',
  text: {
    fr: {
      title: 'Drops Discord : animer tes salons avec XP et pièces',
      h1: 'Drops aléatoires sur Discord : configurer des coffres en salon sans spammer',
      description:
        'Configurer des drops Discord aléatoires (XP, pièces, objets, points de clan) : modes de ramassage, seuil d’activité, jackpots et règles anti-abus.',
      lead: 'Un salon général calme repart vite quand un coffre tombe au milieu d’une discussion. Discord ne propose aucun système de drops natif : il faut un bot. Voici comment doser la fréquence, les modes de ramassage et les garde-fous pour animer tes échanges sans transformer le chat en course de robots',
      tldr: 'Discord n’a pas de drops intégrés en salon. Le module Drops de Kotbo pose à heures imprévisibles de l’XP, des pièces, des points de clan ou des objets RPG selon trois modes (premier arrivé, N premiers, fenêtre ouverte), avec attente d’activité et suppression automatique après clôture',
      sections: [
        {
          h2: 'Pourquoi Discord n’a pas de drops natifs',
          body: 'Discord propose des Quêtes sponsorisées à l’échelle de la plateforme, mais aucun outil natif ne lâche de récompenses propres à ton serveur dans un salon texte. Sans bot, les admins bricolent des concours manuels, ce qui demande une présence constante du staff',
          points: [
            'Un drop automatisé tombe tout seul à un moment imprévisible, même quand aucun modérateur n’est connecté',
            'Chaque serveur choisit ce qui a de la valeur chez lui : XP de niveaux, monnaie virtuelle, points de clan ou équipement RPG',
            'Le tirage aléatoire autour d’un intervalle moyen empêche les membres de camper le salon à la minute pile',
          ],
        },
        {
          h2: 'Les 5 types et 3 modes dans Kotbo',
          body: 'Dans le dashboard Kotbo, page Drops, cinq types de ressources vivent chacun dans leur onglet avec leur propre salon et leurs fourchettes de gains. Chaque type vérifie que son module d’origine est actif avant de publier',
          table: {
            caption: 'Ressources disponibles et réglages par défaut dans Kotbo',
            headers: ['Type de drop', 'Module requis', 'Fourchette par défaut (1er arrivé)', 'Particularité'],
            rows: [
              ['XP de niveaux', 'Leveling & XP', '50 à 250 XP', 'Aligne les gains sur la courbe de niveaux du serveur'],
              ['XP RPG', 'Économie & RPG', '25 à 150 XP RPG', 'Fait progresser le personnage sans gonfler la monnaie'],
              ['Points de clan', 'Clans', '10 à 60 points', 'Le membre sans clan ne peut pas ramasser ce drop'],
              ['Pièces', 'Économie & RPG', '50 à 300 pièces', 'Injecte de la monnaie selon le nom défini en Économie'],
              ['Objets RPG', 'Économie & RPG (RPG actif)', '1 exemplaire', 'Liste choisie jusqu’à 25 objets avec poids total à 100 %'],
            ],
          },
        },
        {
          h2: 'Choisir comment les membres ramassent',
          body: 'Pour chaque ressource, tu peux activer un, deux ou trois modes de ramassage. Quand plusieurs sont allumés, Kotbo tire au sort l’un d’eux à chances égales. Les barèmes de départ divisent le gain quand le lot est partagé, pour mieux payer la rapidité',
          items: [
            { title: 'Premier arrivé', body: 'Un seul gagnant emporte la mise au premier clic sur le bouton Ramasser' },
            { title: 'Les N premiers', body: 'De 2 à 50 gagnants touchent chacun le montant annoncé avant que le coffre ne se ferme' },
            { title: 'Fenêtre ouverte', body: 'Tous les membres qui cliquent pendant la durée choisie (5 à 1 440 minutes, 10 minutes par défaut) reçoivent la récompense' },
          ],
          links: [
            { href: '/blog/systeme-niveaux-xp-discord', label: 'Configurer le système de niveaux et d’XP' },
          ],
        },
        {
          h2: 'Éviter les drops la nuit et le spam',
          body: 'Un drop posé à 4 heures du matin dans un salon vide expire sans personne. À l’inverse, quatre ressources qui tombent coup sur coup encombrent la discussion et risquent de déclencher les limites anti-spam de Discord',
          steps: [
            { title: 'Fixe un intervalle large', body: 'L’intervalle va de 5 minutes à 7 jours (360 minutes par défaut). Kotbo tire chaque apparition entre 0,5x et 1,5x cette valeur : pour 6 h, le drop tombe entre 3 h et 9 h après le précédent' },
            { title: 'Active l’attente d’activité', body: 'Exige de 1 à 50 messages humains (bots ignorés) sur les dernières 5 à 120 minutes. Si le salon reste calme au-delà d’un intervalle complet, le drop part quand même' },
            { title: 'Laisse l’écart minimal agir', body: 'Kotbo impose au moins 5 minutes entre deux drops sur un même serveur, tous types confondus' },
            { title: 'Nettoie les messages clos', body: 'Règle la durée de vie (5 à 1 440 minutes, 60 par défaut) et la suppression après clôture (jamais, 5 min, 30 min, 1 h, 6 h ou 24 h)' },
          ],
        },
        {
          h2: 'Règles de ramassage et jackpots',
          body: 'Sans garde-fou, deux ou trois membres connectés toute la journée raflent la majorité des coffres, et des comptes créés la veille récoltent les pièces',
          points: [
            'Plafond quotidien : limite chaque membre entre 1 et 100 ramassages sur 24 heures glissantes, tous drops confondus',
            'Ancienneté minimale : exige de 1 à 365 jours sur le serveur pour écarter les doubles comptes tout neufs',
            'Rôle requis : réserve les drops aux membres vérifiés ou à un rôle actif',
            'Jackpots calibrés : ajoute un bonus 1 fois sur 10, 20 ou 50 avec multiplicateur x3, x5 ou x10 (désactivé sur les objets RPG)',
            'Mentions discrètes : réserve le ping de rôle aux jackpots pour éviter que les membres coupent les notifications',
          ],
          links: [
            { href: '/blog/bot-economie-discord', label: 'Relier les drops à une boutique et une économie saine' },
          ],
        },
        {
          h2: 'Deux configurations prêtes à copier',
          body: 'Commence léger et ajuste après une semaine depuis l’onglet Configuration globale (section Derniers drops) du dashboard',
          table: {
            caption: 'Réglages conseillés selon la taille du serveur',
            headers: ['Paramètre', 'Serveur calme (50 à 200 membres)', 'Serveur actif (500+ membres)'],
            rows: [
              ['Types allumés', 'XP + Pièces dans #général', 'XP dans #général, Pièces/Objets dans #jeux-bot'],
              ['Intervalle moyen', '240 à 360 minutes', '90 à 180 minutes'],
              ['Modes activés', 'Fenêtre ouverte (10 min) + Les 3 premiers', 'Premier arrivé + Les 5 premiers'],
              ['Attente d’activité', '3 messages en 30 minutes', '10 messages en 15 minutes'],
              ['Règles de ramassage', 'Ancienneté 3 jours, max 4 drops / 24 h', 'Ancienneté 7 jours, max 3 drops / 24 h'],
            ],
          },
          links: [
            { href: '/blog/systeme-clan-discord', label: 'Utiliser les drops pour animer la compétition entre clans' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment activer des drops aléatoires sur Discord ?',
          a: 'Discord ne propose pas de drops sans bot. Dans Kotbo, active le module Drops, choisis un salon par défaut puis allume au moins une ressource (XP, pièces, points de clan ou objets RPG) avec ses modes de ramassage',
        },
        {
          q: 'Comment éviter que les drops tombent dans un salon vide la nuit ?',
          a: 'Dans les réglages du type de drop, active l’attente d’activité avec par exemple 5 messages humains sur 15 minutes. Kotbo ignore les bots et attend que la discussion reprenne avant de publier',
        },
        {
          q: 'Peut-on limiter le nombre de drops qu’un membre ramasse par jour ?',
          a: 'Oui. Dans les règles de ramassage du module Drops, fixe un plafond sur 24 heures glissantes (1 à 100), une ancienneté minimale et un rôle requis si besoin',
        },
        {
          q: 'Pourquoi mes drops d’objets RPG ne tombent pas ?',
          a: 'Vérifie trois points : le module Économie & RPG doit être actif, l’option RPG allumée, et la liste doit contenir au moins un objet éligible avec un total à 100 %',
        },
        {
          q: 'Les drops disparaissent-ils si le salon est trop pollué ?',
          a: 'Tu peux activer la suppression automatique après clôture (5 min, 30 min, 1 h, 6 h ou 24 h). L’historique des gagnants reste consultable dans le dashboard',
        },
      ],
    },
    en: {
      title: 'Discord Drops: Random Channel Rewards Without Spam',
      h1: 'Discord drops: set up random XP, coin and item drops in chat without spam',
      description:
        'Set up Discord random drops (XP, coins, RPG items, clan points) with claim modes, activity checks, jackpots and anti-camping rules.',
      lead: 'A quiet general chat wakes up fast when a random reward chest lands mid-conversation. Discord does not include any native server drop system, so automated channel drops require a bot. Here is how to configure spawn timing, claim modes and anti-camping caps so drops spark real chat instead of bot-camping',
      tldr: 'Discord has no native channel drops. Kotbo’s Drops module spawns XP, coins, clan points or RPG items at unpredictable times across three claim modes (first click, first N, open window), with activity checks and auto-cleanup after closing',
      sections: [
        {
          h2: 'Why Discord has no native drop system',
          body: 'Discord runs platform-wide sponsored Quests tied to partner games, yet offers no built-in way for server admins to drop server XP, custom currency or items inside text channels. Without a bot, teams either post manual giveaway codes in chat or skip spontaneous rewards altogether',
          points: [
            'Automated drops appear on their own at random intervals even when moderators are offline',
            'Each community rewards what actually matters on that server: leveling XP, virtual coins, clan points or RPG gear',
            'Randomized spawn windows stop members from sitting in chat staring at a countdown clock',
          ],
        },
        {
          h2: 'Five drop types and three claim modes',
          body: 'On the Kotbo dashboard, the Drops page separates five resource types into their own tabs with independent channels and payout ranges. A type only spawns when its parent module is active',
          table: {
            caption: 'Drop types and default first-claim amounts in Kotbo',
            headers: ['Drop type', 'Required module', 'Default range (First click)', 'Key behavior'],
            rows: [
              ['Leveling XP', 'Leveling & XP', '50 to 250 XP', 'Feeds directly into server level progression'],
              ['RPG XP', 'Economy & RPG', '25 to 150 RPG XP', 'Levels up RPG characters without inflating coin balances'],
              ['Clan points', 'Clans', '10 to 60 points', 'Members without a clan cannot claim the drop'],
              ['Coins', 'Economy & RPG', '50 to 300 coins', 'Credits the server’s custom currency'],
              ['RPG items', 'Economy & RPG (RPG on)', '1 copy', 'Weighted pool of up to 25 curated items summing to 100%'],
            ],
          },
        },
        {
          h2: 'Pick how members claim each drop',
          body: 'You can turn on one, two or all three claim modes per drop type, and Kotbo picks evenly among enabled modes on each spawn. Default payouts scale down for shared drops so speed still pays more than a wide open window',
          items: [
            { title: 'First click', body: 'One winner takes the full amount as soon as they click Claim' },
            { title: 'First N winners', body: 'Between 2 and 50 fast clickers each receive the announced payout before the drop closes' },
            { title: 'Open window', body: 'Everyone who clicks during the timer (5 to 1,440 minutes, 10 minutes by default) collects the reward' },
          ],
          links: [
            { href: '/en/blog/discord-leveling-system-bot', label: 'Set up leveling XP and role rewards' },
          ],
        },
        {
          h2: 'Prevent dead-hour drops and chat flood',
          body: 'A drop landing at 4 AM in an empty channel expires unclaimed, while four active types firing back-to-back clutter chat and risk hitting Discord rate limits',
          steps: [
            { title: 'Start with a wide spawn interval', body: 'Intervals range from 5 minutes to 7 days (360 minutes by default). Kotbo schedules each spawn randomly between 0.5x and 1.5x that value, so a 6-hour setting spawns anywhere between 3 and 9 hours later' },
            { title: 'Require recent chat activity', body: 'Set 1 to 50 human member messages (bots and webhooks ignored) within the last 5 to 120 minutes. If chat stays silent for a full extra interval, the drop still fires so small servers never stall' },
            { title: 'Rely on the global spacing guard', body: 'Kotbo enforces a minimum 5-minute gap between any two drops on the same server across all types' },
            { title: 'Clean up finished messages', body: 'Configure how long an unclaimed drop stays open (5 to 1,440 minutes, 60 default) and auto-delete closed messages after 5m, 30m, 1h, 6h or 24h' },
          ],
        },
        {
          h2: 'Claim caps, age gates and jackpots',
          body: 'Without fair limits, a handful of always-online regulars sweep most drops, or brand-new alt accounts camp coin spawns',
          points: [
            'Rolling 24-hour cap: restrict each member to between 1 and 100 claims per 24 hours across all drop types',
            'Minimum server tenure: require 1 to 365 days on the server before a member can claim',
            'Role restriction: limit drops to verified or active member roles',
            'Jackpot multiplier: enable a 1-in-10, 1-in-20 or 1-in-50 chance to multiply payouts by 3x, 5x or 10x (disabled on RPG items so rare gear stays scarce)',
            'Jackpot-only pings: restrict role mentions to jackpots so members do not mute the channel',
          ],
          links: [
            { href: '/en/blog/discord-economy-bot', label: 'Connect drops to a balanced server economy' },
          ],
        },
        {
          h2: 'Two starter presets you can copy',
          body: 'Start conservative and review recent outcomes under the Global settings tab (Recent drops) after a week before raising drop frequency',
          table: {
            caption: 'Recommended Discord drop settings by server size',
            headers: ['Setting', 'Quiet server (50 to 200 members)', 'Busy server (500+ members)'],
            rows: [
              ['Enabled types', 'XP + Coins in #general', 'XP in #general, Coins/Items in #bot-games'],
              ['Average interval', '240 to 360 minutes', '90 to 180 minutes'],
              ['Claim modes', 'Open window (10 min) + First 3', 'First click + First 5'],
              ['Activity check', '3 messages in 30 minutes', '10 messages in 15 minutes'],
              ['Claim rules', '3 days on server, max 4 drops / 24h', '7 days on server, max 3 drops / 24h'],
            ],
          },
          links: [
            { href: '/en/blog/discord-clan-bot', label: 'Fuel clan rivalries with clan point drops' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I add random drops to a Discord server?',
          a: 'Discord has no native channel drops, so you need a bot. In Kotbo, turn on the Drops module in the dashboard, pick a default channel and enable at least one resource type (XP, coins, clan points or RPG items)',
        },
        {
          q: 'How do I stop drops from spawning in an empty channel at night?',
          a: 'Enable the activity requirement on each drop type, such as 5 member messages within the last 15 minutes. Kotbo ignores bot messages and waits for real chat activity before posting',
        },
        {
          q: 'Can I limit how many drops one user claims per day?',
          a: 'Yes. Under claim rules on the Drops page, you can cap claims per rolling 24 hours (1 to 100), require a minimum number of days on the server and require a specific role',
        },
        {
          q: 'Why are my RPG item drops not spawning?',
          a: 'Check three things: Economy & RPG must be enabled, the RPG option must be turned on in Economy settings, and your item drop pool needs at least one eligible item with weights adding up to 100%',
        },
        {
          q: 'Can Kotbo delete old drop messages automatically?',
          a: 'Yes. Set the post-close deletion timer to 5 minutes, 30 minutes, 1 hour, 6 hours or 24 hours. Winner history stays saved in the dashboard even after the Discord message is removed',
        },
      ],
    },
  },
};
