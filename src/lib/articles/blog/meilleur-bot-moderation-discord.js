/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'meilleur-bot-moderation-discord', en: 'best-discord-moderation-bot' },
  date: '2027-02-14',
  author: 'Kotbo',
  modules: ['automod'],
  series: 'growth',
  text: {
    fr: {
      title: 'Meilleur bot de modération Discord : comparatif 2027',
      h1: 'Meilleur bot de modération Discord : choisir selon la taille de ton serveur',
      description:
        'Choisir un bot de modération Discord adapté à ta taille : AutoMod natif, Dyno, Wick, RaidProtect et Kotbo comparés sans langue de bois sur les vrais critères.',
      lead: 'Un serveur de trente amis n’a pas besoin du même arsenal qu’une communauté de dix mille membres avec vingt modérateurs. Empiler deux bots de modération crée surtout des doubles sanctions et des trous de permissions. Voici comment choisir entre l’AutoMod natif de Discord, Dyno, Wick, RaidProtect et Kotbo',
      tldr: 'Sous 200 membres, l’AutoMod natif de Discord suffit souvent, complété par un bot léger si tu veux garder un historique des warns. Entre 200 et 2 000 membres, il faut des logs de messages, un casier des sanctions et un vrai anti-raid. Au-delà, privilégie anti-nuke, détection de doubles comptes et casier unifié comme Kotbo le propose gratuitement',
      sections: [
        {
          h2: 'Les limites de l’AutoMod natif Discord',
          body: 'Discord intègre gratuitement un AutoMod très rapide puisqu’il bloque les messages avant même leur envoi. Mais ses plafonds montrent vite où s’arrête la modération sans bot',
          points: [
            'Maximum 6 règles de mots personnalisés (1 000 mots chacune, 100 exceptions), 1 règle de spam, 1 règle de mentions et 1 règle de listes prédéfinies',
            'Aucun historique de sanctions : impossible de consulter un casier d’avertissements ou de calculer des paliers automatiques de mute ou de ban',
            'Aucun contenu conservé dans le journal d’audit quand un membre modifie ou supprime son propre message',
            'Pas d’anti-nuke contre un compte admin piraté, pas d’appel de ban hors serveur et aucune détection des doubles comptes',
          ],
        },
        {
          h2: 'Comparatif des bots de modération',
          body: 'Chaque bot du marché répond à une priorité différente : filtrage simple, sécurité pure ou gestion complète du staff et des dossiers',
          table: {
            caption: 'Comparatif entre AutoMod natif, Dyno, Wick, RaidProtect et Kotbo',
            headers: ['Outil', 'Point fort', 'Ce qui manque', 'Langue et tarif'],
            rows: [
              ['AutoMod natif Discord', 'Bloque avant envoi, zéro permission tierce', 'Pas de casier, pas de logs de messages, pas d’anti-nuke', 'FR/EN, gratuit'],
              ['Dyno', 'Commandes classiques fiables et logs rapides', 'Anglais surtout, pas de doubles comptes ni tickets web', 'EN surtout, ≈ 5 €/mois en Premium'],
              ['Wick', 'Anti-nuke très poussé et anti-spam par score de chaleur', 'Courbe d’apprentissage raide, interface en anglais', 'EN, cœur gratuit + offre Premium payante'],
              ['RaidProtect', 'Anti-raid francophone, captcha, honeypot et anti-arnaque', 'Bot pure sécurité : ni tickets ni outils staff', 'FR/EN, gratuit avec options payantes'],
              ['Kotbo', 'Sanctions + preuves, AutoMod, Shield, doubles comptes, logs', 'Moins minimaliste si tu veux uniquement un anti-raid nu', 'FR/EN natif, sécurité gratuite (Plus à 5 € HT/mois)'],
            ],
          },
          links: [
            { href: '/alternatives/dyno', label: 'Comparer Kotbo et Dyno pour la modération' },
            { href: '/alternatives/raidprotect', label: 'Comparer Kotbo et RaidProtect pour la sécurité' },
          ],
        },
        {
          h2: 'Quel choix selon la taille du serveur',
          body: 'Le bon critère reste le nombre de messages par heure et le nombre de modérateurs à coordonner, pas le nombre total de membres inscrits',
          items: [
            { title: 'Petit serveur (moins de 200 membres)', body: 'Active l’AutoMod natif de Discord sur les liens, le spam et quelques mots clés, puis utilise les timeouts natifs. Ajoute Kotbo gratuit uniquement si tu veux des logs avant/après et des avertissements enregistrés' },
            { title: 'Serveur actif (200 à 2 000 membres)', body: 'Un bot avec casier de sanctions, logs détaillés et anti-raid devient indispensable. RaidProtect couvre très bien la sécurité seule ; Kotbo ajoute au même endroit tickets d’assistance, vérification et doubles comptes' },
            { title: 'Gros serveur (2 000 membres et plus)', body: 'Le risque change de nature : compte staff piraté, vagues de bots, contournement de ban. Wick ou Kotbo (Shield, validation des admins, retrait d’urgence et casier complet) protègent aussi contre les dégâts internes' },
          ],
        },
        {
          h2: 'Ce que Kotbo réunit gratuitement',
          body: 'Chez Kotbo, toute la sécurité et la modération quotidienne restent dans l’offre gratuite sans limite de durée, pour qu’aucun serveur ne reste vulnérable faute d’abonnement',
          commands: [
            { name: '/sanction warn / to / kick / ban', body: 'Enregistre chaque avertissement, timeout, expulsion ou bannissement dans le casier du membre avec motif et preuves' },
            { name: '/casier voir membre:<membre>', body: 'Affiche en message privé au modérateur le dossier complet : sanctions passées, notes, comptes suspects liés et historique' },
            { name: '/shield niveau / panneau', body: 'Fait passer le serveur d’un niveau normal (5) à un gel d’urgence (1) quand un raid éclate, ou poste le panneau de contrôle en salon staff' },
            { name: '/audit', body: 'Note la sécurité Discord du serveur sur 100 (2FA modération, vérification, filtre média, webhooks, permissions à risque) et liste les correctifs' },
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Configurer chaque filtre AutoMod de Kotbo pas à pas' },
          ],
        },
        {
          h2: 'Modération sémantique et anti-nuke',
          body: 'Passé un certain volume, les filtres par mots-clés ratent le harcèlement sans gros mots et les attaques venues d’un compte modérateur compromis',
          points: [
            'La validation des admins dans Kotbo annule automatiquement un ajout de permission Administrateur fait sans accord dans Discord, et le retrait d’urgence coupe un compte staff qui enchaîne suppressions ou bannissements',
            'Le module AegisAI (en revue seule gratuite, et avec seuils automatiques, escalade et détection de harcèlement dans Kotbo Plus) note la toxicité d’une phrase entière plutôt qu’un mot isolé',
            'Ne laisse jamais deux anti-raids ou deux filtres anti-spam actifs en même temps : garde un seul bot maître pour les sanctions automatiques afin d’éviter les doubles timeouts',
          ],
        },
      ],
      faq: [
        {
          q: 'Quel est le meilleur bot de modération Discord gratuit ?',
          a: 'Pour la sécurité pure en français, RaidProtect est très efficace. Pour réunir gratuitement sanctions avec casier, AutoMod, Shield anti-raid, anti-nuke, détection de doubles comptes, logs et tickets support, Kotbo couvre tout le socle sans limite de durée',
        },
        {
          q: 'Wick ou RaidProtect : lequel choisir ?',
          a: 'Wick offre un anti-nuke très complet et un anti-spam par score de chaleur, mais son interface anglaise demande du temps à régler. RaidProtect est plus simple à prendre en main en français, avec captcha, honeypot et filtre anti-arnaque',
        },
        {
          q: 'L’AutoMod natif de Discord peut-il remplacer un bot ?',
          a: 'Pour filtrer quelques mots et le spam basique sur un petit serveur, oui. Dès que tu as besoin d’un historique des avertissements, de logs des messages supprimés, d’un anti-raid ou d’une détection d’alts, il faut ajouter un bot',
        },
        {
          q: 'Faut-il installer Dyno et RaidProtect ensemble ?',
          a: 'C’est possible en désactivant l’AutoMod de Dyno pour éviter les doublons, mais cela multiplie les dashboards. Un bot unifié comme Kotbo gère à la fois les sanctions quotidiennes, les logs et la protection anti-raid',
        },
        {
          q: 'Comment éviter qu’un modérateur piraté détruise le serveur ?',
          a: 'Exige la 2FA pour la modération dans Discord, limite la permission Administrateur, puis active la protection anti-nuke (validation des admins, blocage d’ajout de bots, retrait d’urgence) présente dans Kotbo Shield et AutoMod',
        },
      ],
    },
    en: {
      title: 'Best Discord Moderation Bot: 2027 Guide by Size',
      h1: 'Best Discord moderation bot: how to pick the right setup for your server size',
      description:
        'Pick the best Discord moderation bot for your server size: native AutoMod, Dyno, Wick, RaidProtect and Kotbo compared on sanctions, logs and anti-nuke.',
      lead: 'A thirty-person friend group does not need the same moderation stack as a ten-thousand-member community with twenty moderators. Running two overlapping moderation bots mostly causes duplicate timeouts and messy permissions. Here is how Discord’s native AutoMod, Dyno, Wick, RaidProtect and Kotbo actually compare',
      tldr: 'Under 200 members, Discord’s native AutoMod plus timeouts often covers the basics. Between 200 and 2,000 members, you need deleted-message logs, a warning history and raid protection. Larger staffed servers need anti-nuke, alt detection and unified case files like Kotbo provides for free',
      sections: [
        {
          h2: 'Where native Discord AutoMod stops',
          body: 'Discord’s built-in AutoMod is free, needs zero third-party permissions and blocks bad messages before they post. Once your chat speeds up, though, native tools leave clear gaps',
          points: [
            'Hard limits of 6 custom keyword rules (1,000 words and 100 allow-list entries each), 1 spam rule, 1 mention-spam rule and 1 preset list rule',
            'No sanction history: moderators cannot track past warnings or run progressive punishment ladders',
            'No before-and-after content in Discord’s audit log when members edit or delete messages',
            'No anti-nuke guard for hijacked staff accounts, no alt detection and no ban appeal workflow',
          ],
        },
        {
          h2: 'Moderation bots compared side by side',
          body: 'Each major moderation bot optimizes for a different job: simple commands, hardcore anti-nuke or unified staff case management',
          table: {
            caption: 'Comparison of native AutoMod, Dyno, Wick, RaidProtect and Kotbo',
            headers: ['Tool', 'Strength', 'Main gap', 'Language & cost'],
            rows: [
              ['Native Discord AutoMod', 'Blocks before posting, zero extra permissions', 'No case files, no message logs, no anti-nuke', 'Multi-language, free'],
              ['Dyno', 'Familiar slash/classic mod commands and logs', 'No alt detection, no web tickets or anti-nuke', 'English-first, ≈ €5/mo Premium'],
              ['Wick', 'Strong anti-nuke quarantine and heat anti-spam', 'Steeper setup curve; backups & extra triggers paid', 'English, free core + paid Premium'],
              ['RaidProtect', 'Focused anti-raid, captcha, honeypot & scam filter', 'Pure security: lacks tickets, leveling & staff workflows', 'EN/FR, free with paid extras'],
              ['Kotbo', 'Case files, AutoMod, Shield anti-nuke, alt detection, logs', 'More features than needed if you only want bare anti-raid', 'Native EN/FR, security free (Plus €5/mo excl. VAT)'],
            ],
          },
          links: [
            { href: '/en/alternatives/dyno', label: 'Compare Kotbo vs Dyno in detail' },
            { href: '/en/alternatives/raidprotect', label: 'Compare Kotbo vs RaidProtect for server security' },
          ],
        },
        {
          h2: 'Choosing by server size and traffic',
          body: 'Base your choice on hourly message volume and how many moderators you coordinate, rather than raw member count alone',
          items: [
            { title: 'Small servers (under 200 members)', body: 'Turn on native Discord AutoMod for spam, mentions and banned words, and rely on built-in timeouts. Add free Kotbo only if you want deleted-message logs and saved warning history' },
            { title: 'Mid-sized communities (200 to 2,000 members)', body: 'You need fast member records, message logs and anti-raid. RaidProtect works well if you only want security; Kotbo adds support tickets, captcha verification and alt detection in the same dashboard' },
            { title: 'Large staffed servers (2,000+ members)', body: 'Hijacked mod accounts, bot raids and ban evaders become the main threat. Wick or Kotbo (with Shield lockdown, admin approval lock and emergency admin removal) guard against internal damage too' },
          ],
        },
        {
          h2: 'What Kotbo includes for free',
          body: 'Kotbo keeps core moderation and security free with no time limit so communities do not drop protection because of server growth',
          commands: [
            { name: '/sanction warn / to / kick / ban', body: 'Logs warnings, timeouts, kicks and bans directly into the member’s dossier with reason and evidence' },
            { name: '/casier voir', body: 'Opens a private moderator view of the member’s sanctions, staff notes and linked suspect alt accounts' },
            { name: '/shield set / panel', body: 'Switches server danger level from 5 (normal) down to 1 (emergency lock), or posts a live Shield panel in staff chat' },
            { name: '/audit', body: 'Scores your Discord security settings out of 100 (2FA for moderation, verification, media filter, webhooks, risky roles) with clear fixes' },
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Set up Kotbo’s AutoMod filters step by step' },
          ],
        },
        {
          h2: 'Semantic filtering and anti-nuke rules',
          body: 'At higher volume, static word lists miss polite harassment, and traditional moderation bots cannot stop a compromised administrator from wiping channels',
          points: [
            'Kotbo’s Admin Lock automatically reverts unauthorized Administrator role grants made straight in Discord, while Emergency Removal strips admin rights during rapid deletions or bans',
            'AegisAI runs in free review-only mode to flag toxic context to staff, while Kotbo Plus adds automatic score thresholds, escalation tracking and harassment alerts',
            'Never run two AutoMods or two anti-raid engines simultaneously on the same channel: pick one primary security bot and disable overlapping filters on the others',
          ],
        },
      ],
      faq: [
        {
          q: 'What is the best free Discord moderation bot?',
          a: 'For pure anti-nuke and heat-based anti-spam, Wick and RaidProtect have strong free cores. If you also want sanction case files, per-event logs, alt account detection, captcha verification and free support tickets, Kotbo includes all of them on its free tier',
        },
        {
          q: 'Should I use Wick or RaidProtect?',
          a: 'Pick Wick if you want granular anti-nuke thresholds and heat-score spam control in English. Pick RaidProtect for straightforward captcha verification, honeypot traps and scam filtering with a simpler interface',
        },
        {
          q: 'Is native Discord AutoMod enough without a bot?',
          a: 'Yes for small servers that just need word blocking, basic anti-spam and mention caps. Once you need warning logs, deleted-message tracking, anti-raid or alt detection, add a moderation bot',
        },
        {
          q: 'Can I run Dyno and RaidProtect together?',
          a: 'You can if you switch off Dyno’s AutoMod so they do not punish the same message twice, though managing two dashboards takes extra work. An all-in-one security stack like Kotbo avoids duplicate rules',
        },
        {
          q: 'How do I stop a hacked moderator from nuking my server?',
          a: 'Require moderation 2FA in Discord Server Settings, avoid giving Administrator to regular moderators, and turn on anti-nuke protections such as Kotbo’s Admin Lock and Emergency Removal',
        },
      ],
    },
  },
};
