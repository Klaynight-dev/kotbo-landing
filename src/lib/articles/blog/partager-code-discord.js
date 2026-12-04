/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'partager-code-discord', en: 'share-code-on-discord' },
  date: '2027-04-05',
  author: 'Kotbo',
  modules: ['codepolice'],
  series: 'community',
  text: {
    fr: {
      title: 'Partager du code sur Discord : blocs, couleurs et bot',
      h1: 'Partager du code lisiblement sur Discord : blocs syntaxiques et Code Police',
      description:
        'Envoyer du code propre sur Discord : syntaxe des blocs colorés, langages reconnus, blocs diff et ansi, limites et correction auto avec Code Police.',
      lead: 'Coller cinquante lignes de code brut dans un salon Discord transforme les étoiles en italique, casse l’indentation et noie la question. Discord gère pourtant la coloration syntaxique en natif grâce aux accents graves, et Kotbo prend le relais avec Code Police quand un membre oublie de mettre en forme son extrait',
      tldr: 'Entoure un court extrait d’un accent grave (`code`) et un bloc multi-ligne de trois accents graves suivis du langage (```js puis retour à la ligne). Sur un serveur technique, le module Code Police de Kotbo (offre Plus) détecte le code collé sans balises dans les salons texte, le reformate et signale les boucles ou motifs risqués',
      sections: [
        {
          h2: 'Code en ligne ou bloc multi-ligne',
          body: 'Discord utilise les accents graves (`) pour isoler le code du Markdown classique. Selon que tu cites une variable ou une fonction entière, deux syntaxes s’appliquent',
          items: [
            {
              title: 'Code en ligne (`extrait`)',
              body: 'Place un accent grave avant et après un nom de fonction, une commande terminal ou un fichier comme `package.json`. La police passe à chasse fixe sur fond gris',
            },
            {
              title: 'Bloc multi-ligne (```langage)',
              body: 'Ouvre avec trois accents graves suivis du nom du langage, passe obligatoirement à la ligne, colle ton code, puis ferme avec trois accents graves sur la dernière ligne',
            },
            {
              title: 'Protéger des accents graves imbriqués',
              body: 'Si ton extrait contient déjà trois accents graves (par exemple du Markdown), encadre le tout avec quatre accents graves (````) à l’ouverture et à la fermeture pour éviter de couper le bloc',
            },
          ],
          links: [
            { href: '/blog/mise-en-forme-texte-discord', label: 'Voir toute la mise en forme Markdown sur Discord' },
          ],
        },
        {
          h2: 'Langages, diff et couleurs ANSI',
          body: 'Sous le capot, Discord colore les blocs grâce à Highlight.js. Ajouter l’identifiant juste après les trois premiers accents graves améliore tout de suite la lecture d’une trace d’erreur ou d’une requête',
          table: {
            caption: 'Identifiants de coloration syntaxique utiles sur Discord',
            headers: ['Identifiant', 'Usage recommandé', 'Rendu dans Discord'],
            rows: [
              ['js ou ts', 'JavaScript, TypeScript, Node.js, JSX', 'Mots-clés, chaînes et commentaires colorés'],
              ['py', 'Scripts Python, FastAPI, bots', 'Définitions def, imports et littéraux'],
              ['sql', 'Requêtes SELECT, migrations, schémas', 'Clauses SQL et valeurs distinctes'],
              ['bash ou sh', 'Commandes Linux, Docker, git', 'Commandes, drapeaux et variables shell'],
              ['json', 'Payloads d’API, configurations', 'Clés et types bien séparés'],
              ['diff', 'Comparer deux versions (+ et - en début de ligne)', 'Lignes en vert (+) et en rouge (-)'],
              ['ansi', 'Sorties terminal colorées sur ordinateur et web', 'Couleurs personnalisées via séquences ESC'],
            ],
          },
        },
        {
          h2: 'Limites Discord et erreurs courantes',
          body: 'Deux pièges reviennent dans presque tous les salons d’entraide quand un membre colle un bout de code pressé',
          points: [
            'Écrire du code sur la même ligne que les trois accents graves : Discord interprète le premier mot comme le nom du langage et ne l’affiche pas dans le bloc',
            'Dépasser les 2 000 caractères par message (4 000 avec Nitro) : pour un gros fichier de logs ou un composant complet, envoie plutôt un fichier .txt ou .ts en pièce jointe ou ouvre un sujet dans un salon forum',
            'Laisser un bloc ansi pour des utilisateurs sur téléphone : les séquences ANSI s’affichent en couleur sur ordinateur et navigateur, mais pas de manière fiable sur l’app mobile',
          ],
          links: [
            { href: '/blog/salon-forum-discord', label: 'Utiliser un salon forum Discord pour trier les demandes d’aide' },
          ],
        },
        {
          h2: 'Protéger tes secrets avant d’envoyer',
          body: 'Avant de coller une configuration ou une sortie d’erreur dans un salon public, relis trois lignes pour éviter une fuite immédiate',
          steps: [
            {
              title: 'Supprime clés d’API et tokens',
              body: 'Remplace chaque token Discord, clé Stripe, mot de passe de base de données ou chaîne .env par une valeur factice comme TOKEN_ICI',
            },
            {
              title: 'Nettoie les URL internes et e-mails',
              body: 'Masque les webhooks Discord complets et les adresses IP privées si le salon est ouvert à toute la communauté',
            },
            {
              title: 'Isole l’erreur minimale',
              body: 'Ne colle que la fonction concernée et les dix lignes utiles de la stack trace plutôt qu’un fichier entier de 300 lignes',
            },
          ],
        },
        {
          h2: 'Reformater le code brut avec Kotbo',
          body: 'Sur un serveur actif, répéter « utilise trois backticks » dix fois par jour lasse les modérateurs. Le module Code Police de Kotbo (inclus dans Kotbo Plus à 5 € HT/mois ou 30 € HT/an) surveille les salons texte normaux dès qu’il dispose de la permission Gérer les messages',
          steps: [
            {
              title: 'Active Code Police',
              body: 'Ouvre /config sur Discord puis le bouton Code (Police du code), ou active le module Code Police dans la page Modules du dashboard',
            },
            {
              title: 'Vérifie la permission du bot',
              body: 'Donne à Kotbo le droit Gérer les messages dans les salons d’entraide : il en a besoin pour supprimer le message brut d’origine après l’avoir reformaté',
            },
            {
              title: 'Sache où il agit',
              body: 'Code Police inspecte les salons texte du serveur, mais ignore volontairement les messages privés, les bots, les fils de discussion et les messages qui contiennent déjà des accents graves',
            },
          ],
          commands: [
            {
              name: '/config',
              body: 'Ouvre le panneau de configuration sur Discord pour activer ou couper la Police du code en un clic (réservé aux administrateurs)',
            },
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Combiner AutoMod et filtrage sur ton serveur Discord' },
          ],
        },
        {
          h2: 'Comment Code Police réagit au salon',
          body: 'Lorsqu’un membre colle au moins huit caractères qui déclenchent une règle de détection (et sans simple mention Discord isolée), Code Police identifie le langage probable parmi JavaScript, Python, SQL, Shell, HTML, Java, C++ ou générique, puis choisit l’une des deux actions suivantes',
          items: [
            {
              title: 'Reformatage propre et conseils',
              body: 'Le bot supprime le message brut, le republie entouré d’accents graves adaptés (tronqué au-delà de 1 500 caractères pour rester lisible), signale les boucles while (true), for (;;) ou récursions sans condition de sortie visible, et rappelle la syntaxe ```langage',
            },
            {
              title: 'Blocage d’un motif dangereux',
              body: 'Si le code correspond à une règle de danger configurée sur le serveur ou par défaut, Code Police supprime le message sans le republier et poste un avertissement de sécurité à la place',
            },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment mettre du code en couleur sur Discord ?',
          a: 'Tape trois accents graves suivis du nom du langage (par exemple ```js ou ```py), passe à la ligne, colle ton code, puis termine sur une nouvelle ligne avec trois accents graves. Ne colle jamais de code sur la même ligne que le nom du langage',
        },
        {
          q: 'Comment afficher du texte vert et rouge dans un bloc Discord ?',
          a: 'Utilise l’identifiant diff juste après les trois accents graves, puis commence les lignes à afficher en vert par + et les lignes en rouge par -',
        },
        {
          q: 'Pourquoi mes trois accents graves s’affichent-ils dans le code sur Discord ?',
          a: 'Si le code partagé contient déjà trois accents graves (comme un exemple Markdown), entoure tout ton message avec quatre accents graves à l’ouverture et à la fermeture pour que Discord ne coupe pas le bloc trop tôt',
        },
        {
          q: 'Code Police fonctionne-t-il dans les fils de discussion et salons forum ?',
          a: 'Non, dans Kotbo, Code Police écoute uniquement les salons texte classiques du serveur et ignore les fils de discussion ainsi que les messages qui utilisent déjà un accent grave',
        },
        {
          q: 'Le module Code Police est-il gratuit dans Kotbo ?',
          a: 'La coloration syntaxique manuelle dans Discord est gratuite pour tout le monde. Le module automatique Code Police de Kotbo fait partie de l’offre Plus à 5 € HT par mois ou 30 € HT par an',
        },
      ],
    },
    en: {
      title: 'How to Share Code on Discord: Syntax Blocks & Auto-Fix',
      h1: 'How to share readable code on Discord: syntax blocks and Code Police',
      description:
        'Format code on Discord properly: inline backticks, syntax-highlighted blocks, diff and ANSI colors, length limits and auto-formatting with Code Police.',
      lead: 'Pasting fifty lines of raw code into a Discord channel turns asterisks into italics, flattens indentation and makes debugging painful for everyone trying to help. Discord supports Highlight.js syntax blocks out of the box, and Kotbo’s Code Police steps in whenever someone forgets to format a snippet',
      tldr: 'Wrap short identifiers in single backticks (`code`) and multi-line snippets in triple backticks with a language tag on its own line (```js then a newline). On dev servers, Kotbo’s Code Police (Plus plan) catches unformatted code in text channels, reposts it in a clean fence and warns on risky loops or patterns',
      sections: [
        {
          h2: 'Inline snippets vs fenced blocks',
          body: 'Discord uses backticks (`) to tell chat apart from code so symbols like underscores and asterisks print literally. Pick inline or fenced formatting depending on length',
          items: [
            {
              title: 'Inline code (`snippet`)',
              body: 'Wrap a single function name, flag or filename like `package.json` in one backtick on each side for a monospace inline pill',
            },
            {
              title: 'Multi-line code block (```lang)',
              body: 'Start with three backticks plus the language identifier, press Enter so your code begins on the next line, and close with three backticks at the bottom',
            },
            {
              title: 'Escaping nested backticks',
              body: 'When sharing Markdown or code that already contains triple backticks, wrap the outer block with four backticks (````) so Discord does not close the block early',
            },
          ],
          links: [
            { href: '/en/blog/discord-text-formatting', label: 'Full Discord Markdown and text formatting guide' },
          ],
        },
        {
          h2: 'Supported languages, diff and ANSI',
          body: 'Discord highlights code blocks using Highlight.js. Adding the right short tag right after the opening triple backticks makes stack traces, queries and config files scan cleanly',
          table: {
            caption: 'Practical Discord syntax highlighting tags',
            headers: ['Language tag', 'Best for', 'How Discord renders it'],
            rows: [
              ['js or ts', 'JavaScript, TypeScript, Node.js, JSX', 'Highlighted keywords, strings and comments'],
              ['py', 'Python scripts, FastAPI, automation', 'Distinct def signatures, imports and literals'],
              ['sql', 'SELECT queries, migrations, joins', 'Highlighted SQL clauses and values'],
              ['bash or sh', 'Terminal commands, Docker, git', 'Commands, flags and shell variables'],
              ['json', 'API payloads and config files', 'Separated keys, strings and numbers'],
              ['diff', 'Before/after changes using + and - prefixes', 'Green (+) and red (-) lines'],
              ['ansi', 'Colored terminal output on desktop and web', 'Custom colors via ESC sequences'],
            ],
          },
        },
        {
          h2: 'Discord limits and common gotchas',
          body: 'Even developers familiar with Markdown trip over three Discord-specific quirks when pasting logs or snippets quickly',
          points: [
            'Putting code on the first line right after ```: Discord reads that first word as the language identifier and hides it from the rendered block',
            'Hitting the 2,000-character message limit (4,000 with Nitro): for long stack traces or full modules, upload a .txt or source file attachment instead of splitting across five messages',
            'Relying on ansi blocks for mobile readers: ANSI escape colors render on desktop and web clients, but mobile Discord apps do not display them reliably',
          ],
          links: [
            { href: '/en/blog/discord-forum-channel', label: 'Organize debugging threads with a Discord forum channel' },
          ],
        },
        {
          h2: 'Strip keys and tokens before pasting',
          body: 'Help channels are public to anyone on the server. Take ten seconds to sanitize a snippet before pressing Enter',
          steps: [
            {
              title: 'Scrub API keys and bot tokens',
              body: 'Replace every Discord token, database connection string, Stripe key or .env secret with a placeholder like YOUR_TOKEN_HERE',
            },
            {
              title: 'Remove webhook URLs and private IPs',
              body: 'Strip full Discord webhook endpoints and internal hostnames before posting config files',
            },
            {
              title: 'Post a minimal reproduction',
              body: 'Share only the failing function and the relevant ten lines of the traceback rather than dumping a 300-line file',
            },
          ],
        },
        {
          h2: 'Auto-format raw code with Kotbo',
          body: 'Telling newcomers to use triple backticks twenty times a week gets old fast. Kotbo’s Code Police module (included in Kotbo Plus at €5/mo or €30/yr excl. VAT) watches regular server text channels whenever the bot holds Manage Messages permission',
          steps: [
            {
              title: 'Turn on Code Police',
              body: 'Run /config in Discord and open the Code Police section, or enable Code Police in the dashboard Modules page',
            },
            {
              title: 'Grant Manage Messages',
              body: 'Kotbo needs Manage Messages in your coding help channels so it can remove the unformatted message after reposting the clean version',
            },
            {
              title: 'Know where it listens',
              body: 'Code Police runs in normal server text channels and skips bots, DMs, threads and any message that already contains backticks',
            },
          ],
          commands: [
            {
              name: '/config',
              body: 'Opens Kotbo’s server configuration panel in Discord so admins can toggle Code Police in one click',
            },
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Pair Code Police with AutoMod filtering on Discord' },
          ],
        },
        {
          h2: 'What Code Police checks and blocks',
          body: 'When a plain-text message is at least eight characters long and triggers a code signal or danger rule (ignoring isolated Discord mentions), Code Police detects the likely language among JavaScript, Python, SQL, Shell, HTML, Java, C++ or generic, then takes one of two paths',
          items: [
            {
              title: 'Clean reformat with code feedback',
              body: 'Deletes the raw post, wraps it in a fenced block (truncating snippets longer than 1,500 characters for readability), flags while (true), for (;;) or recursion lacking a visible base case, and reminds the sender to add a ```lang tag',
            },
            {
              title: 'Block dangerous patterns',
              body: 'If the snippet matches a configured danger rule, Kotbo deletes the raw message without reposting the payload and replies with a safety warning instead',
            },
          ],
        },
      ],
      faq: [
        {
          q: 'How do you format code with syntax highlighting on Discord?',
          a: 'Type three backticks followed by the language name (such as ```js or ```py), start a new line, paste your code, and close on a new line with three backticks. Never place code on the same line as the language tag',
        },
        {
          q: 'How do you make green and red colored text in Discord code blocks?',
          a: 'Use ```diff on the opening line, then start lines you want highlighted green with + and lines you want highlighted red with -',
        },
        {
          q: 'How do you escape triple backticks inside a Discord code block?',
          a: 'Wrap the outer code block with four backticks (````) at the top and bottom whenever the code inside already contains triple backticks',
        },
        {
          q: 'Does Kotbo Code Police run inside Discord threads and forum posts?',
          a: 'No. Code Police watches standard guild text channels and skips threads, DMs, bots and any message that already includes inline or fenced backticks',
        },
        {
          q: 'Is Code Police free on Kotbo?',
          a: 'Native Discord code blocks are free for every user. Kotbo’s automated Code Police module is included in the Kotbo Plus plan (€5/mo or €30/yr excl. VAT)',
        },
      ],
    },
  },
};
