/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'mots-interdits-discord', en: 'discord-banned-words' },
  date: '2027-02-25',
  author: 'Kotbo',
  modules: ['automod'],
  series: 'security',
  text: {
    fr: {
      title: 'Mots interdits sur Discord : liste propre et filtre IA',
      h1: 'Construire une liste de mots interdits sur Discord sans faux positifs (et aller plus loin avec AegisAI)',
      description:
        'Configurer une liste de mots interdits sur Discord sans bloquer des phrases innocentes : règles du joker *, liste d’exceptions et filtrage sémantique AegisAI.',
      lead: 'Ajouter quarante insultes avec des astérisques dans l’AutoMod de Discord semble rapide, jusqu’au jour où un membre se fait bloquer en écrivant « assistant », « classe » ou « configurer ». Le problème vient rarement du mot banni lui-même, mais de la façon dont les jokers et les exceptions sont écrits. Voici comment bâtir une liste propre sur Discord et couvrir les sous-entendus que les mots-clés ratent avec AegisAI',
      tldr: 'Dans l’AutoMod Discord, un mot sans astérisque ne bloque que le mot entier, alors que *mot* bloque toute chaîne qui le contient et crée des faux positifs absurdes. Combine mots entiers, jokers ciblés et exceptions (100 max), teste ta liste dans le Simulateur Kotbo, puis ajoute AegisAI pour juger le sens du message plutôt qu’un token isolé',
      sections: [
        {
          h2: 'Comment Discord lit ta liste de mots',
          body: 'L’AutoMod natif de Discord accepte jusqu’à 1 000 mots ou expressions par règle (60 caractères maximum) et 100 exceptions dans sa liste d’autorisation. Tout repose sur le placement du joker * autour de chaque entrée',
          table: {
            caption: 'Comportement du joker * dans l’AutoMod Discord',
            headers: ['Motif saisi', 'Ce qu’il bloque', 'Risque de faux positif'],
            rows: [
              ['mot', 'Uniquement le mot entier « mot »', 'Faible, mais rate les pluriels et variantes'],
              ['mot*', 'Tout mot qui commence par « mot »', 'Moyen si la racine est courte'],
              ['*mot', 'Tout mot qui finit par « mot »', 'Moyen selon les suffixes courants'],
              ['*mot*', 'Toute suite de lettres contenant « mot »', 'Élevé sur les mots de 3 ou 4 lettres'],
            ],
          },
          points: [
            'Évite *mot* sur des séquences courtes de trois ou quatre lettres : un motif trop court coupe des dizaines de mots du quotidien',
            'Pour les gros mots courants, écris les déclinaisons réelles en mots entiers ou utilise la liste d’exceptions pour sauver les faux positifs connus',
            'Les listes prédéfinies de Discord (Profanités, Contenu sexuel, Propos haineux) restent surtout calibrées pour l’anglais : en français, une liste personnalisée courte reste souvent plus fiable',
          ],
        },
        {
          h2: 'Règles pour zéro faux positif absurde',
          body: 'Une bonne liste de mots interdits reste courte, lisible et révisée selon ce qui remonte vraiment dans tes journaux',
          steps: [
            {
              title: 'Sépare les blocages nets des alertes',
              body: 'Garde la suppression immédiate pour les injures graves et les propos haineux. Passe d’abord les nouveaux motifs en alerte seule pendant quelques jours',
            },
            {
              title: 'Réserve *mot* aux termes longs ou uniques',
              body: 'N’ajoute les deux astérisques que sur des mots longs de cinq lettres ou plus, ou des termes d’arnaque précis qui ne se trouvent pas dans des mots normaux',
            },
            {
              title: 'Alimente la liste d’exceptions en direct',
              body: 'Dès qu’un membre se fait bloquer sur un mot innocent qui contient un motif, ajoute ce mot complet dans les exceptions plutôt que de supprimer toute la règle',
            },
            {
              title: 'N’essaie pas d’anticiper chaque faute',
              body: 'Empiler cent variantes avec des chiffres (1, 3, 0) alourdit la liste pour rien : celui qui veut contourner changera une autre lettre dès le lendemain',
            },
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Régler l’AutoMod Discord pas à pas' },
          ],
        },
        {
          h2: 'Censurer et tester avant d’enregistrer',
          body: 'Dans Kotbo, l’onglet Filtres de Discord sous Protection > Filtres synchronise ta liste de mots interdits (1 000 mots maximum, 100 exceptions) directement avec la règle native de Discord, tout en ajoutant deux outils pratiques',
          items: [
            {
              title: 'Censure du seul passage fautif',
              body: 'Au lieu de supprimer un paragraphe entier utile pour un seul mot vulgaire, l’action Censurer laisse Discord bloquer l’envoi puis demande à Kotbo de republier le message sous le nom du membre en masquant uniquement le mot interdit (requiert Gérer les webhooks)',
            },
            {
              title: 'Simulateur de règles',
              body: 'Avant de sauvegarder tes changements, ouvre l’onglet Simulateur et colle de vraies phrases du chat pour voir exactement quels mots déclenchent le filtre ou passent grâce à tes exceptions',
            },
          ],
        },
        {
          h2: 'Pourquoi passer au filtrage sémantique',
          body: 'Même la meilleure liste de mots bloque au niveau du mot, jamais au niveau du contexte. Elle rate le harcèlement poli (« personne ne veut de toi ici »), les fautes volontaires et les blagues anodines entre amis qui utilisent un gros mot familier sans agresser personne',
          points: [
            'AegisAI note chaque message de 0 à 100 sur la toxicité et détecte l’émotion dominante (colère, tristesse, peur, joie, surprise ou neutre)',
            'Les mentions, liens, emojis personnalisés, pièces jointes et identités des membres sont retirés ou exclus avant l’envoi à AegisAI',
            'En cas de ralentissement de l’API AegisAI, Kotbo bascule les sanctions automatiques en revue staff plutôt que de supprimer à retardement ; si l’API est indisponible, il se rabat sur ta liste de mots interdits et envoie les correspondances en revue',
          ],
          links: [
            { href: '/blog/moderation-ia-discord-aegisai', label: 'Guide complet d’AegisAI : seuils, escalade et détresse' },
            { href: '/fonctionnalites/automod-discord', label: 'Découvrir l’AutoMod et la protection Kotbo' },
          ],
        },
        {
          h2: 'Associer liste de mots et seuils AegisAI',
          body: 'La méthode la plus fiable consiste à laisser ta liste de mots gérer les interdits absolus (slurs, termes illicites) et à confier la zone grise à AegisAI dans Protection > AegisAI',
          items: [
            {
              title: 'Offre Gratuite (revue seule)',
              body: 'AegisAI note les messages et envoie les plus toxiques dans la file À vérifier et en cartes Discord pour que ton staff valide ou marque Faux positif, sans jamais supprimer ou sanctionner seul',
            },
            {
              title: 'Offre Plus (deux seuils réglables)',
              body: 'Tu fixes un seuil de revue (ex. 80 en mode Équilibré) et un seuil d’action automatique (ex. 95) avec préréglages Tolérant (88/97), Équilibré (80/95) ou Strict (70/90), plus la détection d’escalade, de harcèlement ciblé et de détresse',
            },
            {
              title: 'Messages modifiés et pseudos',
              body: 'Active l’analyse des messages modifiés pour empêcher quelqu’un d’éditer un message propre après coup pour y glisser une insulte',
            },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment éviter les faux positifs dans l’AutoMod Discord ?',
          a: 'N’utilise pas *mot* sur des mots courts de trois ou quatre lettres, privilégie les mots entiers ou les préfixes précis, et ajoute chaque faux positif réel dans la liste d’exceptions (jusqu’à 100 entrées par règle)',
        },
        {
          q: 'Combien de mots interdits peut-on mettre sur Discord ?',
          a: 'Discord accepte jusqu’à 1 000 mots ou expressions par règle de mots-clés personnalisés (60 caractères max par entrée), avec jusqu’à 6 règles personnalisées par serveur et 100 exceptions par règle',
        },
        {
          q: 'Comment empêcher les membres de contourner les mots interdits ?',
          a: 'Une liste statique est vite contournée par des fautes volontaires ou des caractères spéciaux. Combine ta liste avec un filtre sémantique comme AegisAI, qui évalue le sens complet de la phrase',
        },
        {
          q: 'Peut-on masquer seulement le mot interdit sans supprimer tout le message ?',
          a: 'Oui, avec l’action Censurer de Kotbo sur les mots personnalisés : Kotbo republie le message avec le passage interdit remplacé par des symboles, à condition d’avoir la permission Gérer les webhooks',
        },
        {
          q: 'AegisAI est-il payant sur Kotbo ?',
          a: 'Sur l’offre Gratuite, AegisAI tourne en revue seule pour signaler les messages suspects au staff sans sanctionner automatiquement. Les actions automatiques et les modules Escalade, Harcèlement et Détresse font partie de l’offre Plus à 5 € HT/mois',
        },
      ],
    },
    en: {
      title: 'Discord Banned Words List Without False Positives',
      h1: 'How to build a Discord banned words list without absurd false positives (plus AegisAI)',
      description:
        'Build a Discord banned words list without false positives: AutoMod wildcard rules, allow-list exceptions, rule simulator and AegisAI semantic filtering.',
      lead: 'Dropping forty swear words wrapped in asterisks into Discord AutoMod looks fast until members get blocked for typing “classic”, “assistant”, or “document”. Those false positives rarely come from the banned word itself, they come from how wildcards and exceptions are written. Here is how to structure a clean word list on Discord and cover the subtle toxicity keywords miss using AegisAI',
      tldr: 'In Discord AutoMod, a plain word matches whole words only, while *word* matches substrings inside innocent words and creates absurd false positives. Use whole words, long wildcard phrases, and allow-list exceptions (up to 100), test drafts in Kotbo’s Rule Simulator, and add AegisAI to score meaning rather than isolated tokens',
      sections: [
        {
          h2: 'How Discord matches banned words',
          body: 'Discord’s native Custom Keyword rule holds up to 1,000 keywords or phrases per rule (60 characters max each) and up to 100 allow-list exceptions. Whether a rule hits innocent chat depends on where you put the * wildcard',
          table: {
            caption: 'Wildcard matching behavior in Discord AutoMod',
            headers: ['Pattern', 'What it matches', 'False positive risk'],
            rows: [
              ['word', 'Whole word “word” only', 'Low, though it misses plurals and derivatives'],
              ['word*', 'Any word starting with “word”', 'Medium on short roots'],
              ['*word', 'Any word ending with “word”', 'Medium depending on common suffixes'],
              ['*word*', 'Any substring containing “word”', 'High on 3-letter or 4-letter strings'],
            ],
          },
          points: [
            'Never wrap three-letter or four-letter strings in *...* unless you enjoy blocking dozens of everyday English words',
            'List actual variations as whole words instead of broad wildcards, and keep Discord’s 100-entry allow list for legitimate exceptions',
            'Discord’s built-in Profanity, Sexual Content, and Slurs presets cover common English terms automatically, though you cannot inspect or edit every word inside them individually',
          ],
        },
        {
          h2: 'Rules for avoiding absurd false positives',
          body: 'A reliable word list stays compact, starts in alert-only mode when adding new rules, and grows from real logs rather than guesswork',
          steps: [
            {
              title: 'Separate hard blocks from log alerts',
              body: 'Reserve instant blocking and timeouts for clear slurs and hate speech. Run newly added slang or borderline phrases in Alert Only mode for a few days first',
            },
            {
              title: 'Save *word* for long unique strings',
              body: 'Use leading and trailing wildcards only on longer terms (five letters or more) or unambiguous scam phrases that do not sit inside regular words',
            },
            {
              title: 'Feed the allow list from real hits',
              body: 'Whenever a normal word triggers a pattern, add the full innocent word to your Allow list instead of deleting the whole keyword',
            },
            {
              title: 'Skip endless leetspeak variations',
              body: 'Piling up dozens of digit swaps bloats your 1,000-word budget and still misses new spellings the next day',
            },
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Setting up Kotbo’s full AutoMod filters' },
          ],
        },
        {
          h2: 'Censoring and testing before saving',
          body: 'In Kotbo, the Discord filters tab under Protection > Filters syncs your custom word list (up to 1,000 words and 100 exceptions) straight to Discord’s native rule while adding two practical controls',
          items: [
            {
              title: 'Censor only the offending word',
              body: 'Instead of deleting a useful paragraph because of one swear word, choosing Censor lets Discord block the original message while Kotbo reposts it under the member’s name with only the matched word masked (requires Manage Webhooks)',
            },
            {
              title: 'Built-in Rule Simulator',
              body: 'Open the Simulator tab before hitting Save to paste real chat messages and see which words trigger or pass through your allow list',
            },
          ],
        },
        {
          h2: 'Covering context with AegisAI',
          body: 'Even the cleanest keyword list only checks strings, never intent. It misses polite harassment (“nobody wants you here”) and letter-swap evasion, while flagging harmless banter that happens to include mild swearing',
          points: [
            'AegisAI scores each message from 0 to 100 for toxicity and detects emotion (anger, sadness, fear, joy, surprise, or neutral)',
            'Kotbo strips mentions, links, custom emojis, timestamps, and member identities, and excludes attachments before sending text to AegisAI',
            'If the AegisAI API runs late, auto-sanctions shift to staff review instead of delayed deletion; if the API is unavailable, Kotbo falls back to your banned-word list for review',
          ],
          links: [
            { href: '/en/blog/ai-moderation-discord-aegisai', label: 'How AegisAI thresholds, escalation and review queues work' },
            { href: '/en/features/discord-automod', label: 'Explore Kotbo’s Discord AutoMod module' },
          ],
        },
        {
          h2: 'Combining word lists and AI thresholds',
          body: 'Let static keywords handle zero-tolerance slurs and hand nuanced toxicity over to Protection > AegisAI',
          items: [
            {
              title: 'Free plan (review-only mode)',
              body: 'AegisAI scores messages and sends toxic hits to the To review queue and Discord review cards so staff confirm or mark False positive, with zero automatic bans or timeouts',
            },
            {
              title: 'Plus plan (dual thresholds)',
              body: 'Pick Lenient (88/97), Balanced (80/95), Strict (70/90), or custom numbers: borderline scores go to review while extreme scores trigger delete, warn, or timeout, alongside Escalation, Harassment, and Distress modules',
            },
            {
              title: 'Edited messages and nicknames',
              body: 'Turn on Edited messages so someone cannot post a clean sentence and edit an insult in five seconds later',
            },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I stop Discord AutoMod false positives?',
          a: 'Avoid wrapping short three-letter or four-letter strings in *...*, stick to whole words or prefix wildcards where possible, and add innocent words that collide with a pattern to your 100-entry Allow list',
        },
        {
          q: 'How many banned words can you add to Discord AutoMod?',
          a: 'Each Discord Custom Keyword rule supports up to 1,000 keywords or phrases (60 characters max each) and up to 100 allow-list exceptions, with up to 6 custom rules per server',
        },
        {
          q: 'How do I stop members bypassing banned words with typos?',
          a: 'Static word lists always struggle against deliberate typos and leetspeak. Pair a short hard-ban word list with a semantic filter like AegisAI, which evaluates full sentence meaning',
        },
        {
          q: 'Can I censor only the bad word instead of deleting the whole message?',
          a: 'Yes. In Kotbo’s custom words filter, set the action to Censor so Kotbo reposts the rest of the message under the user’s name with only the offending word masked',
        },
        {
          q: 'Is AegisAI free in Kotbo?',
          a: 'On the Free plan, AegisAI runs in review-only mode so staff see flagged messages without automatic sanctions. Automatic actions, escalation, targeted harassment, and distress alerts are part of Kotbo Plus (€5/mo excl. VAT)',
        },
      ],
    },
  },
};
