/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'boutique-discord', en: 'discord-shop-bot' },
  date: '2027-03-07',
  author: 'Kotbo',
  modules: ['marketplace', 'economy'],
  series: 'community',
  text: {
    fr: {
      title: 'Boutique Discord et marché entre membres : guide complet',
      h1: 'Créer une boutique Discord et un marché entre membres sans ruiner l’économie',
      description:
        'Comment créer une boutique Discord en monnaie virtuelle (/boutique) et un hôtel des ventes entre membres (/market) avec Kotbo sans inflation incontrôlée.',
      lead: 'Une économie Discord sans boutique finit toujours pareil : tout le monde accumule des milliers de pièces qui ne servent à rien. Discord propose sa propre Boutique de serveur uniquement en argent réel, avec frais de plateforme. Pour vendre des rôles, des accès ou des objets contre ta monnaie virtuelle et laisser les membres commercer entre eux, il faut un bot structuré autour de vrais puits de dépenses',
      tldr: 'La boutique native de Discord ne vend qu’en euros ou en dollars. Avec Kotbo, /boutique (et la page Boutique du site serveur) vend rôles, abonnements, objets, XP et prestations en monnaie virtuelle, tandis que /market ouvre un marché entre membres avec taxe de 0 à 50 % pour freiner l’inflation',
      sections: [
        {
          h2: 'Boutique Discord native ou bot économie ?',
          body: 'Beaucoup d’admins cherchent la boutique dans les paramètres du serveur avant de voir qu’elle sert uniquement aux abonnements payants en monnaie réelle. Si tu veux récompenser l’activité de ta communauté avec des pièces virtuelles gratuites, Discord ne fournit rien en natif',
          points: [
            'Boutique native Discord : réservée aux serveurs éligibles à la monétisation, paiements par carte bancaire et frais prélevés par Discord et les stores mobiles',
            'Boutique par bot (Kotbo) : 100 % en monnaie virtuelle du serveur, gagnée par l’activité, les quêtes, les drops ou le /daily',
            'Double vitrine dans Kotbo : tes membres achètent directement sur Discord avec /boutique ou depuis la page Boutique du site de ton serveur',
          ],
        },
        {
          h2: 'Les 5 types d’offres dans /boutique',
          body: 'Depuis le dashboard Kotbo (Économie > Boutique), tu peux créer jusqu’à 100 offres réparties par catégorie, avec prix jusqu’à 100 millions, stock limité, plafond par membre, niveau requis et jusqu’à 10 rôles requis',
          items: [
            { title: 'Rôle permanent ou temporaire', body: 'Attribué pour toujours ou pour 1 à 365 jours. Racheter un rôle temporaire déjà actif prolonge simplement sa durée restante' },
            { title: 'Abonnement en pièces', body: 'Rôle renouvelé chaque période (30 jours par défaut) avec 0 à 14 jours de grâce si le solde manque. Le membre résilie ou reprend depuis Mes abonnements dans /boutique' },
            { title: 'Objets RPG', body: 'Livre directement 1 à 1 000 exemplaires d’un objet dans l’inventaire du joueur (nécessite le RPG actif)' },
            { title: 'XP de niveaux', body: 'Crédite jusqu’à 1 000 000 d’XP sur la progression du serveur quand le module Leveling & XP tourne' },
            { title: 'Prestation manuelle', body: 'Idéal pour un emoji perso, une couleur sur mesure ou un rôle vocal privé. La commande passe toujours par la validation du staff, et un refus rembourse automatiquement' },
          ],
        },
        {
          h2: 'Calibrer les prix sans créer d’inflation',
          body: 'L’erreur la plus fréquente consiste à fixer les prix au hasard, puis à distribuer trop de pièces par les jeux ou le /daily. Calcule toujours tes prix en jours d’activité réelle d’un membre moyen',
          table: {
            caption: 'Exemple de barème cohérent pour un serveur avec ~200 pièces gagnées par jour',
            headers: ['Offre en boutique', 'Type Kotbo', 'Prix conseillé', 'Effet sur la masse de pièces'],
            rows: [
              ['Rôle couleur (30 jours)', 'Rôle temporaire', '1 200 pièces (~6 jours)', 'Sortie régulière chaque mois'],
              ['Accès salon VIP (30 jours)', 'Abonnement (3 j de grâce)', '2 500 pièces (~12 jours)', 'Puits récurrent automatique'],
              ['Pack 500 XP de niveaux', 'XP', '1 800 pièces (max 2/membre)', 'Plafond par membre évite le pay-to-win'],
              ['Rôle prestige permanent', 'Rôle permanent', '15 000 pièces (niv. 15 min)', 'Objectif long terme bloqué par niveau'],
              ['Emoji ou sticker perso', 'Prestation (validation staff)', '8 000 pièces (stock 5/mois)', 'Stock limité pour protéger le temps du staff'],
            ],
          },
          links: [
            { href: '/blog/bot-economie-discord', label: 'Régler la monnaie, le /work et les limites de mises' },
          ],
        },
        {
          h2: 'Ouvrir un marché entre membres (/market)',
          body: 'Une fois que les objets circulent via la boutique, les drops et le RPG, le module Marché entre membres (qui requiert Économie & RPG) lance un hôtel des ventes avec /market. Chaque membre vend les objets de son inventaire, soit à prix fixe, soit aux enchères pour une durée de 1 heure à 7 jours',
          points: [
            'Prix conseillé calculé automatiquement sur la moyenne pondérée des ventes du même objet sur les 30 derniers jours (ou prix boutique majoré de 25 % par niveau de forge s’il n’y a aucune vente récente)',
            'Enchères sécurisées : un enchérisseur dépassé récupère immédiatement sa mise',
            'Objets forgés ou enchantés : ils se vendent à l’unité en gardant leur niveau de forge et leurs enchantements, mais un objet actuellement équipé ne peut pas être mis en vente',
            'Taxe du marché (0 à 50 %, 5 % par défaut) : prélevée au vendeur à chaque transaction, elle détruit des pièces à chaque échange et stabilise l’économie',
          ],
          links: [
            { href: '/blog/drops-discord', label: 'Alimenter le marché avec des drops aléatoires d’objets' },
          ],
        },
        {
          h2: 'Codes promo, cadeaux et pièges de rôles',
          body: 'Kotbo ajoute des réglages souvent oubliés qui évitent les blocages ou les mauvaises surprises le jour de l’ouverture',
          steps: [
            { title: 'Vérifie la hiérarchie des rôles', body: 'Place le rôle de Kotbo au-dessus des rôles vendus en boutique. Kotbo refuse les rôles gérés par une intégration, @everyone et les rôles plus hauts que le sien' },
            { title: 'Active les cadeaux avec mesure', body: 'Les offres (hors abonnements) peuvent être offertes à un autre membre depuis /boutique. Les conditions de rôle et de niveau s’appliquent au bénéficiaire' },
            { title: 'Crée des codes promo temporaires', body: 'Jusqu’à 100 codes promo, en pourcentage ou en montant fixe, limités en date ou en nombre d’utilisations pour récompenser un événement' },
            { title: 'Sépare salon de validation et logs', body: 'Renseigne un salon d’approbation pour les prestations et un salon de logs dédié pour suivre chaque achat et remboursement' },
          ],
          links: [
            { href: '/blog/creer-site-serveur-discord', label: 'Publier ta boutique sur le site web du serveur' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment créer une boutique Discord gratuite sans argent réel ?',
          a: 'Active le module Économie & RPG dans Kotbo, nomme ta monnaie virtuelle, puis active la boutique et ajoute des rôles, objets, XP ou prestations dans Économie > Boutique. Tes membres y accèdent avec /boutique',
        },
        {
          q: 'Pourquoi le bot refuse d’ajouter un rôle dans la boutique ?',
          a: 'Pour que Kotbo puisse livrer un rôle, celui-ci ne doit pas être géré par un autre bot ou par les boosts Discord, ne doit pas être @everyone, et doit se trouver sous le rôle le plus haut de Kotbo dans les paramètres du serveur',
        },
        {
          q: 'Comment fonctionne la taxe du marché (/market) dans Kotbo ?',
          a: 'Tu règles un taux de 0 à 50 % (5 % par défaut) dans Économie > Configuration. À chaque vente conclue sur /market, cette part est retirée du paiement reçu par le vendeur et sort de l’économie',
        },
        {
          q: 'Que se passe-t-il si un membre n’a plus assez de pièces pour son abonnement ?',
          a: 'L’abonnement passe en période de grâce pendant le nombre de jours configuré (0 à 14 jours, 3 par défaut). Si le solde reste insuffisant à la fin de ce délai, le rôle est retiré automatiquement',
        },
        {
          q: 'Peut-on proposer la boutique sur un site web hors de Discord ?',
          a: 'Oui. Si le site communautaire est activé, active la boutique web publique dans Économie > Boutique pour afficher la vitrine avec titre, bannière et couleur d’accent personnalisés',
        },
      ],
    },
    en: {
      title: 'Discord Shop Bot & Member Marketplace Setup Guide',
      h1: 'Build a Discord server shop and player marketplace without breaking your economy',
      description:
        'How to run a virtual-currency Discord shop (/shop) and member auction house (/market) with Kotbo while keeping inflation under control.',
      lead: 'A Discord economy without a shop always ends the same way: regulars sit on piles of coins with nothing worth buying. Discord’s built-in Server Shop only supports real-money purchases and takes a platform cut. To sell roles, perks or items for free virtual coins and let players trade with each other, you need a shop and marketplace built around real coin sinks',
      tldr: 'Discord’s native Server Shop only handles real money. With Kotbo, /shop (plus an optional web storefront) sells roles, subscriptions, RPG items, XP and staff services for virtual currency, while /market opens a member auction house with a 0% to 50% sales tax to drain excess coins',
      sections: [
        {
          h2: 'Native Discord Shop vs economy bot',
          body: 'Many server owners open Server Settings looking for a shop and find out Discord’s built-in shop is strictly for real-money monetization. If you want members to earn coins by chatting and spend them on server perks, you need a bot',
          points: [
            'Discord native Server Shop: real-money Stripe or app-store billing only, restricted to eligible servers with platform fees',
            'Bot shop (Kotbo): runs 100% on virtual server currency earned from chat, quests, drops or /daily',
            'Two storefronts in Kotbo: members browse and buy inside Discord with /shop or on your server’s community website shop page',
          ],
        },
        {
          h2: 'Five offer types inside /shop',
          body: 'In Kotbo’s dashboard (Economy > Shop), you can configure up to 100 offers grouped by category, with prices up to 100 million, optional stock caps, per-member limits, minimum levels and up to 10 required roles',
          items: [
            { title: 'Permanent or timed role', body: 'Granted forever or for 1 to 365 days. Buying a timed role again extends the remaining duration automatically' },
            { title: 'Coin subscription', body: 'A role billed each cycle (30 days by default) with 0 to 14 grace days if funds run low. Members cancel or resume anytime under My subscriptions in /shop' },
            { title: 'RPG items', body: 'Delivers 1 to 1,000 copies directly into the member’s RPG bag when RPG mode is turned on' },
            { title: 'Leveling XP', body: 'Credits up to 1,000,000 server XP when the Leveling & XP module is enabled' },
            { title: 'Custom staff service', body: 'Ideal for custom emojis, custom role colors or private channels. Orders always pause for staff approval, and denying an order refunds the buyer' },
          ],
        },
        {
          h2: 'Pricing items without causing inflation',
          body: 'Most Discord economies break because admins pick shop prices at random while handing out too many coins through games or daily streaks. Anchor every price to how many days an average member takes to earn it',
          table: {
            caption: 'Sample shop pricing for a server earning ~200 coins per active day',
            headers: ['Shop offer', 'Kotbo offer type', 'Suggested price', 'Economic impact'],
            rows: [
              ['Color role (30 days)', 'Timed role', '1,200 coins (~6 days)', 'Steady monthly coin sink'],
              ['VIP lounge access (30 days)', 'Subscription (3 grace days)', '2,500 coins (~12 days)', 'Automated recurring drain'],
              ['500 Leveling XP pack', 'XP', '1,800 coins (cap 2/member)', 'Per-member limit blocks pay-to-win'],
              ['Permanent veteran role', 'Permanent role', '15,000 coins (lvl 15 min)', 'Long-term goal gated by level'],
              ['Custom server emoji', 'Custom (staff approval)', '8,000 coins (stock 5/mo)', 'Stock cap protects staff workload'],
            ],
          },
          links: [
            { href: '/en/blog/discord-economy-bot', label: 'Balance coin faucets, /work payouts and bet caps' },
          ],
        },
        {
          h2: 'Launch a player marketplace (/market)',
          body: 'Once members collect items from the shop, drops or RPG adventures, enabling the Member market module (which requires Economy & RPG) opens /market. Players list inventory items either at a fixed buyout price or as an auction lasting 1 hour to 7 days',
          points: [
            'Suggested price guide: computed from the quantity-weighted average of sales over the last 30 days (or shop price + 25% per upgrade level if there are no recent sales)',
            'Safe bidding: outbid players get their coins returned immediately',
            'Upgraded and enchanted gear: forged items list individually with their upgrade level and enchants intact, and equipped gear cannot be sold',
            'Marketplace sales tax (0% to 50%, 5% default): deducted from the seller’s payout on every completed trade, pulling coins out of circulation',
          ],
          links: [
            { href: '/en/blog/discord-drops', label: 'Supply the player market with random item drops' },
          ],
        },
        {
          h2: 'Promo codes, gifting and role pitfalls',
          body: 'Four checks before opening your shop prevent failed deliveries and confused members on launch day',
          steps: [
            { title: 'Check role hierarchy first', body: 'Move Kotbo’s role above every role you sell. Kotbo blocks managed integration roles, @everyone and roles sitting at or above its own position' },
            { title: 'Allow gifting carefully', body: 'Offers (except subscriptions) can be gifted to another member in /shop. Role and level requirements are checked against the recipient, not the buyer' },
            { title: 'Run limited promo codes', body: 'Create up to 100 percentage or flat-amount promo codes with optional expiration dates or max uses for server events' },
            { title: 'Set approval and log channels', body: 'Pick dedicated channels for custom order approvals and transaction logs so staff never miss a pending delivery or refund' },
          ],
          links: [
            { href: '/en/blog/website-for-discord-server', label: 'Host your shop on your community web page' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I make a free Discord shop without real money?',
          a: 'Enable Economy & RPG in Kotbo, customize your virtual currency, then add role, item, XP or custom offers under Economy > Shop. Members open the catalog anytime with /shop',
        },
        {
          q: 'Why can I not select a role in Kotbo’s shop builder?',
          a: 'Kotbo can only assign roles that sit below its highest role in Discord Server Settings, are not @everyone, and are not managed by another bot or by Discord Server Boosts',
        },
        {
          q: 'How does the /market tax help control inflation?',
          a: 'You can set a 0% to 50% marketplace tax (5% by default) in Economy settings. Every completed sale removes that percentage from the seller’s payout instead of handing it to anyone, steadily draining coins',
        },
        {
          q: 'What happens if a subscriber runs out of coins on renewal?',
          a: 'The subscription enters a grace period for the number of days you configured (0 to 14 days, 3 by default). If the balance is still too low when grace ends, the role is removed automatically',
        },
        {
          q: 'Can members browse the shop outside Discord?',
          a: 'Yes. If you enable the community website and turn on the web storefront option, members get a dedicated shop page with your custom title, banner and accent color',
        },
      ],
    },
  },
};
