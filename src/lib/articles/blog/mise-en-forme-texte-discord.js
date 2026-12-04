/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'mise-en-forme-texte-discord', en: 'discord-text-formatting' },
  date: '2027-01-07',
  author: 'Kotbo',
  modules: ['embed_builder'],
  series: 'discord',
  text: {
    fr: {
      title: 'Mise en forme texte Discord : guide Markdown complet',
      h1: 'Mise en forme du texte sur Discord : Markdown, titres, spoilers et liens masqués',
      description:
        'Syntaxe Markdown Discord complète : titres, sous-texte, gras, spoilers, blocs de code, citations, listes, liens masqués et aperçu d’embeds.',
      lead: 'Sur Discord, tout passe par du texte brut enrichi en Markdown : titres de règlement, spoilers sur un jeu récent, extraits de code lisibles ou liens propres sous un mot. Pas besoin de bouton caché, quelques caractères suffisent devant ou autour de ta phrase. Voici toutes les syntaxes qui marchent dans un message classique et dans un embed',
      tldr: 'Discord utilise une variante de Markdown pour mettre le texte en gras (**texte**), en italique (*texte*), en spoiler (||texte||), en titre (# Titre), en sous-texte (-# note), en citation (> texte) ou en lien masqué ([libellé](url)). Pour aller plus loin qu’un message simple, Kotbo ajoute un créateur d’embeds visuel avec aperçu en direct et la commande /say',
      sections: [
        {
          h2: 'Gras, italique, souligné et spoilers',
          body: 'Les styles de base s’appliquent sur un mot ou sur toute une phrase en encadrant le passage avec des symboles identiques. Tu peux aussi les empiler, par exemple pour écrire en gras souligné (__**texte**__) ou en souligné italique (___texte___). Attention à ne pas laisser d’espace entre les marqueurs et le premier ou le dernier mot, sinon Discord affiche les symboles tels quels',
          table: {
            caption: 'Syntaxes Markdown de base sur Discord',
            headers: ['Effet voulu', 'Ce que tu tapes', 'Rendu dans Discord'],
            rows: [
              ['Italique', '*texte* ou _texte_', 'texte en italique'],
              ['Gras', '**texte**', 'texte en gras'],
              ['Souligné', '__texte__', 'texte souligné'],
              ['Barré', '~~texte~~', 'texte barré'],
              ['Spoiler', '||texte||', 'bloc gris cliquable pour révéler'],
              ['Gras et italique', '***texte***', 'texte en gras italique'],
            ],
          },
        },
        {
          h2: 'Titres, sous-texte et listes propres',
          body: 'Discord gère trois niveaux de titres, un format discret de sous-texte en gris plus petit, et les listes à puces ou numérotées. Contrairement au gras, ces balises doivent toujours commencer tout au début d’une nouvelle ligne, suivies d’un espace obligatoire',
          points: [
            'Grand titre : tape # suivi d’un espace au début de la ligne (# Règlement du serveur)',
            'Titre moyen : tape ## suivi d’un espace (## Sanctions)',
            'Petit titre : tape ### suivi d’un espace (### Rappel)',
            'Sous-texte discret : tape -# suivi d’un espace (-# Mis à jour cette semaine) pour afficher une note en petit et en gris',
            'Liste à puces : commence chaque ligne par - ou * suivi d’un espace ; ajoute deux espaces devant le tiret sur la ligne suivante pour indenter un sous-niveau',
            'Liste numérotée : commence par 1. suivi d’un espace, puis 2. à la ligne suivante',
          ],
        },
        {
          h2: 'Citations et blocs de code colorés',
          body: 'Deux balises servent à isoler un passage du reste du message : la citation pour répondre à une règle ou à un membre, et le bloc de code pour partager une commande, un JSON ou un extrait sans que Discord n’interprète les étoiles ou les dièses',
          items: [
            {
              title: 'Citation sur une ligne (> )',
              body: 'Place > puis un espace en début de ligne pour afficher la barre verticale grise sur cette seule ligne',
            },
            {
              title: 'Citation sur tout le message (>>> )',
              body: 'Place >>> puis un espace en début de ligne : tout ce qui suit jusqu’à la fin du message passe dans le bloc de citation',
            },
            {
              title: 'Code en ligne (`code`)',
              body: 'Entoure un mot ou une commande d’un accent grave de chaque côté pour lui donner un fond gris à chasse fixe',
            },
            {
              title: 'Bloc de code multi-ligne (```)',
              body: 'Encadre plusieurs lignes avec trois accents graves au-dessus et en dessous. Ajoute le nom du langage juste après les trois premiers accents (```js, ```json, ```py) pour obtenir la coloration syntaxique',
            },
          ],
        },
        {
          h2: 'Liens masqués et embeds désactivés',
          body: 'La syntaxe [texte cliquable](https://exemple.fr) transforme n’importe quel mot en lien, dans tes messages normaux comme dans les embeds. Par défaut, coller une URL dans un salon fait apparaître la carte d’aperçu du site sous ton message. Si tu veux garder un message court sans aperçu, entoure l’URL de chevrons : [lire la doc](<https://exemple.fr>)',
          points: [
            'Le lien masqué fonctionne avec http:// et https:// uniquement',
            'Sur ordinateur et mobile, Discord affiche l’adresse réelle au survol ou au clic avant d’ouvrir le navigateur pour limiter le phishing',
            'Pour cacher les aperçus sur un lien nu sans texte masqué, écris simplement <https://exemple.fr>',
            'Pour annuler toute mise en forme devant un symbole isolé (par exemple écrire *salut* sans italique), place un antislash devant : \\*salut\\*',
          ],
        },
        {
          h2: 'Exemple de règlement prêt à copier',
          body: 'En combinant titres, sous-texte, listes et spoilers, un message d’information devient lisible sans mur de texte. Attention à la limite de 2 000 caractères par message pour un compte standard (4 000 avec Nitro) et 4 096 caractères dans la description d’un embed',
          steps: [
            {
              title: 'Titre et note de mise à jour',
              body: '# Bienvenue sur le serveur puis à la ligne -# Lis ces trois points avant de poster dans le général',
            },
            {
              title: 'Points clés numérotés',
              body: '1. **Respect** : aucun harcèlement ni spam ; 2. **Salons** : utilise les fils dédiés ; 3. **Spoilers** : cache les sorties récentes avec ||ce format||',
            },
            {
              title: 'Lien propre vers le support',
              body: 'Un souci avec une sanction ? Ouvre une demande via [le salon tickets](<https://discord.com>)',
            },
          ],
          links: [
            { href: '/blog/reglement-serveur-discord', label: 'Structurer et publier le règlement de ton serveur Discord' },
          ],
        },
        {
          h2: 'Mettre en forme un embed avec Kotbo',
          body: 'Un message texte ne suffit pas toujours : pas de barre latérale de couleur, pas de colonnes et une limite à 2 000 caractères sans Nitro. Dans Kotbo, la page Messages enrichis (module Créateur d’embeds, gratuit) gère le Markdown Discord avec un aperçu fidèle en direct, des champs en colonnes et la modification sur place par ID de message. Tu peux aussi utiliser notre outil en ligne sans compte pour tester un rendu et copier le JSON',
          commands: [
            { name: '/say message:<texte> titre:<titre>', body: 'Envoie ton message mis en forme au nom du bot, en texte simple ou en embed si tu ajoutes un titre, une couleur ou l’option anonyme' },
          ],
          links: [
            { href: '/outils/embed-discord', label: 'Tester ton Markdown dans le créateur d’embed gratuit' },
            { href: '/blog/creer-embed-discord', label: 'Comment créer et modifier un embed Discord sans coder' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment écrire en grand ou mettre un titre sur Discord ?',
          a: 'Place un, deux ou trois dièses suivis d’un espace tout au début d’une ligne : # Grand titre, ## Titre moyen ou ### Petit titre. Sans l’espace après le dièse, ça reste un texte normal',
        },
        {
          q: 'Comment écrire un petit texte gris sur Discord ?',
          a: 'Commence la ligne par -# suivi d’un espace, par exemple -# Note de bas de message. Discord l’affiche en taille réduite et en gris',
        },
        {
          q: 'Comment mettre un texte en spoiler sur Discord ?',
          a: 'Entoure le passage avec deux barres verticales de chaque côté : ||texte caché||. Pour cacher une image ou une vidéo, coche « Marquer comme spoiler » avant l’envoi',
        },
        {
          q: 'Comment cacher un lien sous un mot sur Discord ?',
          a: 'Écris [le texte affiché](https://ton-lien.fr). Pour éviter que Discord n’affiche la boîte d’aperçu du site dessous, entoure l’URL de chevrons : [le texte affiché](<https://ton-lien.fr>)',
        },
        {
          q: 'Comment empêcher Discord d’appliquer le Markdown ?',
          a: 'Ajoute un antislash (\\) juste devant le symbole, par exemple \\*texte\\*, ou entoure le tout d’un bloc de code avec des accents graves (`texte`)',
        },
      ],
    },
    en: {
      title: 'Discord Text Formatting: Markdown, Headers & Spoilers',
      h1: 'Discord text formatting: headers, spoilers, code blocks and masked links',
      description:
        'Complete Discord Markdown guide: bold, italics, headers, subtext, spoiler tags, code blocks, quotes, masked links and clean embed formatting.',
      lead: 'Discord formats chat messages with Markdown symbols rather than a toolbar. A few characters turn a wall of text into clear headers, hidden spoilers, readable code snippets, or clickable masked links. Here is every formatting syntax Discord supports in regular messages and embeds',
      tldr: 'Discord Markdown covers inline styles (**bold**, *italic*, __underline__, ||spoiler||), line prefixes (# header, -# subtext, > quote, - list), code blocks (```lang), and masked links ([text](url)). When you want colored sidebars and column fields on top of Markdown, Kotbo’s free Embed builder gives you a live preview and /say posting',
      sections: [
        {
          h2: 'Bold, italics, underline and spoilers',
          body: 'Inline styles wrap around a word or sentence using matching symbols on both sides. You can combine styles such as **__bold underline__** or ___underline italic___. Avoid leaving spaces between the symbols and the first or last character, otherwise Discord prints the raw characters',
          table: {
            caption: 'Core Discord Markdown text styles',
            headers: ['Style', 'What you type', 'How Discord renders it'],
            rows: [
              ['Italics', '*text* or _text_', 'italicized text'],
              ['Bold', '**text**', 'bold text'],
              ['Underline', '__text__', 'underlined text'],
              ['Strikethrough', '~~text~~', 'crossed-out text'],
              ['Spoiler', '||text||', 'grey box revealed on click'],
              ['Bold italics', '***text***', 'bold and italic text'],
            ],
          },
        },
        {
          h2: 'Headers, subtext and clean lists',
          body: 'Discord supports three heading sizes, muted grey subtext, bullet lists, and numbered lists. Unlike bold or italics, these markers only work at the very start of a new line and require a space right after the symbol',
          points: [
            'Large header: start the line with # followed by a space (# Server Rules)',
            'Medium header: start with ## and a space (## Moderation)',
            'Small header: start with ### and a space (### Reminders)',
            'Subtext: start with -# and a space (-# Updated this week) for smaller muted grey text',
            'Bullet list: begin each line with - or * and a space; add two spaces before the dash on the next line to nest items',
            'Numbered list: start lines with 1. and a space, followed by 2. on the next line',
          ],
        },
        {
          h2: 'Block quotes and code blocks',
          body: 'Quotes highlight someone else’s words or key rules, while code blocks stop Discord from parsing asterisks, underscores, or hashes inside commands and scripts',
          items: [
            {
              title: 'Single-line quote (> )',
              body: 'Start a line with > followed by a space to add a vertical bar on that single line',
            },
            {
              title: 'Multi-line quote (>>> )',
              body: 'Start with >>> and a space so everything from that line to the end of your message sits inside the quote block',
            },
            {
              title: 'Inline code (`snippet`)',
              body: 'Wrap short commands or filenames in single backticks for a monospace inline pill',
            },
            {
              title: 'Code block (```lang)',
              body: 'Wrap multiple lines in triple backticks on the lines above and below. Add a language name after the opening backticks (```js, ```json, ```py) for syntax highlighting',
            },
          ],
        },
        {
          h2: 'Masked links without link previews',
          body: 'Write [label](https://example.com) to turn words into a clickable link in regular chat messages as well as embeds. Normally, posting any URL triggers a rich preview card below the message. Wrap the URL in angle brackets inside the parentheses, [read the guide](<https://example.com>), to suppress that preview',
          points: [
            'Masked links require http:// or https:// URLs',
            'Discord prompts users with the real destination domain on click so masked links cannot hide phishing domains silently',
            'Wrap a bare link in <https://example.com> when you want to hide its preview card without masking the text',
            'Escape any Markdown symbol with a backslash (\\*text\\*) when you want Discord to display the literal character',
          ],
        },
        {
          h2: 'Copyable server announcement template',
          body: 'Combining headers, subtext, lists, and spoilers keeps server notices short and scannable. Keep message length in mind: standard accounts cap at 2,000 characters (4,000 with Nitro), while an embed description holds up to 4,096 characters',
          steps: [
            {
              title: 'Header and update note',
              body: '# Welcome to the server, followed on the next line by -# Read these three rules before chatting',
            },
            {
              title: 'Numbered points with spoilers',
              body: '1. **Be civil** in chat and voice; 2. **Stay on topic** in each channel; 3. **Mark spoilers** using ||this syntax|| for recent releases',
            },
            {
              title: 'Masked support link',
              body: 'Need help from staff? Open a request in [our support guide](<https://discord.com>)',
            },
          ],
          links: [
            { href: '/en/blog/discord-server-rules-bot', label: 'How to write and publish Discord server rules' },
          ],
        },
        {
          h2: 'Formatting embeds with Kotbo',
          body: 'Plain chat messages lack colored sidebars, multi-column fields, and a clean way to edit old announcements from a web form. Kotbo’s free Embed builder (Rich messages in the dashboard) renders Discord Markdown live as you type and lets you update published bot messages by ID. You can also test Markdown and export raw JSON in our free online tool',
          commands: [
            { name: '/say', body: 'Posts formatted text as the bot in any text channel; add a title, color, or anonymous flag to send it as an embed' },
          ],
          links: [
            { href: '/en/tools/discord-embed-builder', label: 'Preview your formatting in the free Discord Embed Builder' },
            { href: '/en/blog/discord-embed-builder', label: 'How to build and edit Discord embeds without code' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do you make big text or headers on Discord?',
          a: 'Start a new line with #, ##, or ### followed by a space, such as # Big Header. Without the space right after the hash symbol, Discord leaves it as plain text',
        },
        {
          q: 'How do you write small grey text on Discord?',
          a: 'Begin a new line with -# followed by a space, for example -# Footnote text. Discord renders it smaller and muted grey',
        },
        {
          q: 'How do you hide text as a spoiler on Discord?',
          a: 'Wrap the words with two vertical bars on each side: ||hidden text||. For images or videos, click the eye icon to mark the attachment as a spoiler before sending',
        },
        {
          q: 'How do you make a masked clickable link on Discord?',
          a: 'Use [link text](https://example.com). Add angle brackets around the URL like [link text](<https://example.com>) if you want to hide the link preview card underneath',
        },
        {
          q: 'How do you stop Discord from formatting symbols?',
          a: 'Put a backslash (\\) before the symbol, such as \\*text\\*, or wrap the snippet in backticks (`text`) so Discord prints it literally',
        },
      ],
    },
  },
};
