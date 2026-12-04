/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'pseudo-discord-dehoist', en: 'discord-dehoist' },
  date: '2027-03-29',
  author: 'Kotbo',
  modules: ['nickname_moderation'],
  series: 'growth',
  text: {
    fr: {
      title: 'Dehoist Discord : bloquer les pseudos avec ! ou symboles',
      h1: 'Dehoist Discord : empêcher les pseudos en ! ou symboles de monter en haut de la liste',
      description:
        'Empêcher les pseudos avec ! ou caractères spéciaux de monter sur Discord : règle AutoMod profil membre, regex prête, limites natives et modération Kotbo.',
      lead: 'Mettre un point d’exclamation, un tiret ou un crochet devant son pseudo suffit à passer devant tout le monde dans la colonne des membres sur Discord. Cette astuce, appelée hoisting, pollue la barre latérale dès que dix personnes l’utilisent en même temps. Voici comment bloquer ces pseudos directement avec les réglages natifs de Discord, puis ce que Kotbo couvre autour des pseudos',
      tldr: 'Discord trie les membres par ordre ASCII au sein d’un même rang : les symboles (!, ., _, [) passent avant les lettres A à Z. Une règle AutoMod Discord de type Profil des membres avec la regex ^[^\\p{L}\\p{N}] bloque ce hoist sans aucun bot. Côté Kotbo, la Modération des pseudos gratuite cible les pseudos invisibles et mots interdits, tandis qu’un workflow Déclencheurs (Plus) peut renommer un préfixe précis comme !',
      sections: [
        {
          h2: 'Comment fonctionne le hoist sur Discord',
          body: 'Dans la barre latérale droite, Discord regroupe d’abord les rôles configurés avec l’option Afficher les membres séparément, puis trie les membres à l’intérieur de chaque groupe selon l’ordre Unicode et ASCII du nom affiché',
          points: [
            'La ponctuation et les symboles (!, ", #, $, ., -, _) portent des codes plus petits que les chiffres (0 à 9) et les lettres (A à Z)',
            'Un pseudo comme !Alex ou .Paul passe donc systématiquement devant Adrien ou Zoé dans la même section de rôles',
            'Retirer la permission Changer de pseudo sur @everyone ne suffit plus seul : un membre sans surnom local affiche son nom d’affichage global Discord, qui peut commencer par !',
            'Un rôle staff affiché séparément reste toujours au-dessus de la liste des membres en ligne classiques, quel que soit le pseudo d’un membre normal',
          ],
        },
        {
          h2: 'Bloquer en natif avec AutoMod Discord',
          body: 'Depuis l’ajout du déclencheur Profil des membres dans l’AutoMod natif de Discord, tu n’as plus besoin de bot externe pour refuser les pseudos qui commencent par un symbole',
          steps: [
            { title: 'Ouvre les règles de sécurité', body: 'Va dans Paramètres du serveur, Configuration de sécurité, puis AutoMod' },
            { title: 'Crée la règle sur les profils', body: 'Choisis Bloquer les mots dans les profils des membres (déclencheur Profil de membre)' },
            { title: 'Ajoute la regex de début de pseudo', body: 'Dans la section Expressions régulières (Rust, 260 caractères max par motif), colle ^[^\\p{L}\\p{N}] pour exiger que le nom commence par une lettre ou un chiffre' },
            { title: 'Configure les actions et exceptions', body: 'Coche le blocage de mise à jour du profil, choisis un salon d’alerte si utile et exempte les rôles de modération ou bots autorisés' },
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Régler toutes les protections AutoMod sur Discord' },
          ],
        },
        {
          h2: 'Regex prêtes pour bloquer le hoist',
          body: 'Choisis le motif selon ce que tu veux autoriser en premier caractère, car certaines regex classiques bloquent les lettres accentuées françaises ou laissent passer le tiret bas _',
          table: {
            caption: 'Motifs regex compatibles avec l’AutoMod Profil de membre Discord',
            headers: ['Motif regex', 'Ce qu’il bloque en début de nom', 'Point d’attention'],
            rows: [
              ['^[^\\p{L}\\p{N}]', 'Tout sauf lettre Unicode ou chiffre (!, ., _, [, espaces)', 'Laisse passer Élodie, Àlex et 123Pro'],
              ['^[^\\w\\s]', 'Ponctuation et symboles (!, ., -, [)', 'Laisse passer _Pseudo car \\w inclut le underscore _'],
              ['^[!-/:-@\\[-`{-~_]', 'Ponctuation ASCII classique et _', 'N’attrape pas les caractères spéciaux Unicode rares'],
              ['^[^a-zA-Z0-9]', 'Tout sauf lettre sans accent ou chiffre', 'Bloque aussi Éric, Àlex et les alphabets non latins'],
            ],
          },
        },
        {
          h2: 'Ce que Kotbo gère sur les pseudos',
          body: 'La page Modération des pseudos de Kotbo (gratuite, sous Sécurité puis Filtres) ne propose pas de bouton dehoist dédié qui retire automatiquement ! devant tous les pseudos. Elle couvre en revanche les autres abus de pseudos, et les workflows peuvent compléter sur des préfixes précis',
          items: [
            { title: 'Pseudos invisibles ou vides (gratuit)', body: 'Repère à l’arrivée et au changement de profil les noms composés uniquement d’espaces ou de caractères Unicode invisibles (zero-width, BOM, trait d’union conditionnel) et les remplace par pseudo non conforme | automod' },
            { title: 'Mots bannis dans les pseudos (gratuit)', body: 'Filtre les insultes, menaces et termes personnalisés avec une liste globale par catégorie, une liste serveur, jusqu’à 250 pseudos autorisés en whitelist et 250 membres exemptés' },
            { title: 'Synchronisation AutoMod Discord (gratuit)', body: 'Option intégrée pour pousser ta liste de mots interdits (jusqu’à 1 000 mots de 60 caractères max) et jusqu’à 100 exceptions vers la règle Profil de membre de Discord' },
            { title: 'Renommer sur un préfixe avec Déclencheurs (Plus)', body: 'Avec Kotbo Plus (5 € HT/mois), un déclencheur Surnom modifié ou Arrivée d’un membre combiné à Texte commence par ! et Changer le surnom renomme automatiquement ou alerte le staff' },
          ],
          commands: [
            { name: '/rescan pseudo rescan', body: 'Analyse tous les membres modifiables du serveur et renomme les pseudos invisibles ou contenant un mot interdit, avec journal dans les logs' },
          ],
          links: [
            { href: '/blog/mots-interdits-discord', label: 'Configurer la liste de mots interdits sur Discord et Kotbo' },
            { href: '/fonctionnalites/automod-discord', label: 'Voir les protections AutoMod de Kotbo' },
          ],
        },
        {
          h2: 'Bonnes pratiques pour éviter les abus',
          body: 'Quelques règles simples évitent les blocages gênants et les conflits de hiérarchie entre Discord et tes bots',
          points: [
            'Ni l’AutoMod natif ni aucun bot ne peuvent renommer le propriétaire du serveur ou un membre dont le rôle le plus haut dépasse celui du bot',
            'Discord limite chaque pseudo de serveur à 32 caractères : garde des messages de renommage courts et lisibles',
            'Préviens dans le règlement que les pseudos commençant par un symbole pour monter dans la liste ou les caractères invisibles sont retirés, pour que les membres comprennent pourquoi leur changement est refusé',
          ],
        },
      ],
      faq: [
        {
          q: 'Que veut dire dehoist sur Discord ?',
          a: 'Le dehoist consiste à empêcher ou renommer les pseudos qui commencent par un symbole (!, ., _, [) afin d’éviter que ces membres remontent artificiellement en tête de la liste des membres',
        },
        {
          q: 'Comment dehoist sur Discord sans bot externe ?',
          a: 'Crée une règle AutoMod Discord de type Bloquer les mots dans les profils des membres et ajoute la regex ^[^\\p{L}\\p{N}] dans Expressions régulières. Discord refusera tout nom d’affichage ou pseudo commençant par un symbole',
        },
        {
          q: 'Pourquoi la regex ^[^a-zA-Z0-9] pose-t-elle problème en français ?',
          a: 'Elle bloque aussi les lettres accentuées en début de pseudo, comme Élodie ou Àlex. Préfère ^[^\\p{L}\\p{N}] qui accepte toutes les lettres Unicode et les chiffres tout en bloquant les symboles',
        },
        {
          q: 'Kotbo a-t-il une fonction de dehoist automatique gratuite ?',
          a: 'Le module gratuit Modération des pseudos de Kotbo cible les pseudos invisibles et les mots interdits (à l’arrivée, à la modification et via /rescan pseudo rescan), sans option dehoist dédiée. Utilise l’AutoMod Profil de membre de Discord pour bloquer tous les symboles, ou un workflow Déclencheurs Kotbo Plus sur un préfixe donné',
        },
        {
          q: 'Pourquoi un bot ne renomme-t-il pas certains membres ou le fondateur ?',
          a: 'La hiérarchie Discord interdit à un bot de modifier le pseudo du propriétaire du serveur ou d’un membre portant un rôle supérieur ou égal au rôle le plus haut du bot',
        },
      ],
    },
    en: {
      title: 'Discord Dehoist: Block ! and Symbol Nicknames',
      h1: 'Discord dehoist: stop ! and symbol nicknames from jumping to the top',
      description:
        'How to dehoist on Discord without a dedicated bot: native AutoMod Member Profile regex rules, character limits, and Kotbo nickname moderation.',
      lead: 'Putting an exclamation mark, dot, or bracket at the start of a nickname pushes a member to the very top of the Discord member list. Once a few people copy the trick, your sidebar turns into a wall of ! names. Here is how to block name hoisting natively with Discord AutoMod, and what Kotbo handles around nickname filtering',
      tldr: 'Discord sorts members inside each role group by ASCII and Unicode order, so symbols (!, ., _, [) rank above A to Z. A native Discord AutoMod Member Profile rule using ^[^\\p{L}\\p{N}] blocks leading symbols with no bot needed. Kotbo’s free Nickname moderation catches invisible names and banned words, while a Triggers workflow (Plus) can rewrite specific prefixes like !',
      sections: [
        {
          h2: 'Why ! nicknames sort to the top',
          body: 'In the right-hand member sidebar, Discord groups members by hoisted roles first, then sorts alphabetically inside each group using character codes',
          points: [
            'Punctuation and symbols (!, ", #, $, ., -, _) have lower character codes than digits (0 to 9) and letters (A to Z)',
            'A name like !Alex or .Sam always sorts ahead of Aaron or Zoe within the same role tier',
            'Revoking Change Nickname from @everyone no longer prevents it on its own, because members without a server nickname show their global Display Name',
            'Hoisted staff roles still sit above regular online members regardless of what symbols a regular member adds',
          ],
        },
        {
          h2: 'Block hoisting with Discord AutoMod',
          body: 'Discord’s Member Profile AutoMod trigger blocks non-compliant nicknames and display names before they appear in the sidebar, with no third-party bot required',
          steps: [
            { title: 'Open Safety Setup', body: 'Go to Server Settings, Safety Setup, then AutoMod' },
            { title: 'Pick the Member Profile rule', body: 'Create or edit the rule under Block Words in Member Profile Names' },
            { title: 'Add a leading-character regex', body: 'Under Regex Patterns (Rust regex, max 260 characters per pattern), paste ^[^\\p{L}\\p{N}] to require a letter or digit as the first character' },
            { title: 'Set the action and exemptions', body: 'Enable profile update blocking, optionally send alerts to a mod log channel, and exempt trusted staff or bot roles' },
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Configure all Discord AutoMod rules alongside anti-spam' },
          ],
        },
        {
          h2: 'Regex patterns you can paste today',
          body: 'Different regex patterns handle underscores, numbers and accented characters differently. Pick the one that matches your community rules',
          table: {
            caption: 'Regex patterns for Discord AutoMod Member Profile rules',
            headers: ['Regex pattern', 'What it blocks at the start', 'Trade-off to know'],
            rows: [
              ['^[^\\p{L}\\p{N}]', 'Anything except a Unicode letter or digit (!, ., _, [, spaces)', 'Allows accented letters (Élodie) and digits (123Alex)'],
              ['^[^\\w\\s]', 'Symbols and punctuation (!, ., -, [)', 'Allows leading underscores like _Admin because \\w includes _'],
              ['^[!-/:-@\\[-`{-~_]', 'Standard ASCII punctuation and underscore', 'Does not block rarer Unicode symbol blocks'],
              ['^[^a-zA-Z0-9]', 'Anything other than ASCII letters or digits', 'Blocks accented European letters and non-Latin scripts'],
            ],
          },
        },
        {
          h2: 'What Kotbo covers on nicknames',
          body: 'Kotbo’s free Nickname moderation module (under Security, Filters) does not include a built-in dehoist toggle that strips leading ! characters automatically. It handles banned and invisible names instead, while Triggers can cover targeted prefix renames',
          items: [
            { title: 'Invisible or blank names (free)', body: 'Catches zero-width spaces, soft hyphens, BOM characters and whitespace-only names on join or profile update and renames them to non-compliant nickname | automod' },
            { title: 'Banned words in nicknames (free)', body: 'Checks global slur/threat lists and custom server words, with up to 250 whitelisted nicknames and 250 bypassed member IDs' },
            { title: 'Discord AutoMod sync (free)', body: 'Optionally syncs your banned-word list (up to 1,000 keywords, max 60 chars each) and up to 100 allowlist entries into Discord’s Member Profile rule' },
            { title: 'Prefix rename via Triggers (Plus)', body: 'On Kotbo Plus (€5/mo excl. VAT), pair Nickname changed or Member joins with Text starts with ! and Set nickname to rename specific prefixes or log them automatically' },
          ],
          commands: [
            { name: '/rescan pseudo rescan', body: 'Scans all manageable members on the server and renames invisible or banned-word nicknames, logging each action' },
          ],
          links: [
            { href: '/en/blog/discord-banned-words', label: 'Manage banned word lists on Discord and Kotbo' },
            { href: '/en/features/discord-automod', label: 'Explore Kotbo’s free AutoMod protections' },
          ],
        },
        {
          h2: 'Limits and pitfalls to avoid',
          body: 'Keep Discord’s permission boundaries and length caps in mind before rolling out a strict nickname rule',
          points: [
            'Neither AutoMod nor any bot can rename the server owner or members whose highest role sits at or above the bot’s highest role',
            'Discord caps server nicknames at 32 characters, so keep automated replacement names short',
            'Mention in your rules that leading symbols and invisible characters are blocked, otherwise members will think Discord is throwing a random profile error',
          ],
        },
      ],
      faq: [
        {
          q: 'What does dehoisting mean on Discord?',
          a: 'Dehoisting means blocking or renaming nicknames that start with symbols like !, ., _, or [ so members cannot force themselves to the top of the member list',
        },
        {
          q: 'How do I dehoist on Discord without a bot?',
          a: 'Open Server Settings, Safety Setup, AutoMod, create a rule under Block Words in Member Profile Names, and add ^[^\\p{L}\\p{N}] under Regex Patterns. Discord blocks any nickname or display name starting with a symbol',
        },
        {
          q: 'Why does ^[^\\w\\s] miss names like _Alex?',
          a: 'In regex, \\w matches letters, digits and underscores (_). Use ^[^\\p{L}\\p{N}] instead if you want to block leading underscores while keeping accented letters and numbers',
        },
        {
          q: 'Does Kotbo have a built-in free dehoist switch?',
          a: 'No. Kotbo’s free Nickname moderation filters invisible-only names and banned words (live and via /rescan pseudo rescan). Use Discord’s native AutoMod Member Profile regex to block leading symbols globally, or a Kotbo Plus Triggers workflow for specific prefixes',
        },
        {
          q: 'Why can’t a bot rename the server owner or high-role members?',
          a: 'Discord’s role hierarchy prevents any bot from editing the server owner’s nickname or anyone holding a role equal to or higher than the bot’s top role',
        },
      ],
    },
  },
};
