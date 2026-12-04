/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'defi-code-quotidien-discord', en: 'daily-coding-challenge-discord' },
  date: '2027-04-04',
  author: 'Kotbo',
  modules: ['events', 'auto_thread', 'workflows'],
  series: 'community',
  text: {
    fr: {
      title: 'Défi de code quotidien sur Discord : guide d’animation',
      h1: 'Animer un serveur de dev avec un défi de code quotidien sur Discord',
      description:
        'Organiser un défi de code quotidien sur Discord : salon forum, balises spoiler, publication planifiée, fils automatiques et CTF hebdomadaires.',
      lead: 'Un serveur de programmation ou d’entraide étudiante reste vivant quand les membres ont une bonne raison de passer chaque jour. Lancer un défi algorithmique quotidien crée ce rituel, à condition que les réponses ne gâchent pas l’énoncé pour ceux qui arrivent le soir. Voici comment monter le format avec Discord seul, puis l’automatiser avec Kotbo',
      tldr: 'Un salon forum Discord avec tags de difficulté, blocs de code et balises ||spoiler|| suffit pour lancer un défi quotidien lisible. Avec Kotbo, tu automatises l’ouverture des fils de réponse (Auto-thread, gratuit), les rappels à heure fixe (Déclencheurs, offre Plus) et les sprints CTF du week-end (Événements, gratuit)',
      sections: [
        {
          h2: 'Pourquoi un défi quotidien retient',
          body: 'Contrairement aux salons d’entraide où seuls les membres bloqués écrivent, un petit exercice de dix minutes fait participer aussi bien les juniors que les développeurs confirmés',
          points: [
            'Chaque participant compare son approche (boucle, récursion, table de hachage) dans un autre langage',
            'Les débutants osent poster leur première solution quand l’énoncé reste court',
            'L’activité du serveur devient régulière sans dépendre d’une actualité externe',
          ],
        },
        {
          h2: 'Monter le format avec Discord seul',
          body: 'Discord ne propose pas de système natif de défis de code ni de correction automatique, mais ses outils intégrés évitent déjà le désordre dans le tchat',
          steps: [
            {
              title: 'Ouvre un salon forum dédié',
              body: 'Active le mode Communauté, crée #defis-code en vue Liste et poste un nouveau sujet par jour avec la date dans le titre, par exemple [04/04] Somme de deux nombres',
            },
            {
              title: 'Ajoute des tags de niveau',
              body: 'Crée quatre tags simples : Facile, Moyen, Difficile et Solution publiée, en gardant les consignes courtes en en-tête du salon',
            },
            {
              title: 'Impose les spoilers sur le code',
              body: 'Demande aux participants d’entourer leur réponse de barres ||spoiler|| ou de poster dans le fil du jour pour ne pas révéler la solution au premier coup d’œil',
            },
            {
              title: 'Indique le langage dans les blocs',
              body: 'Rappelle la syntaxe ```py ou ```js sur une nouvelle ligne après les trois accents graves pour garder la coloration syntaxique sur ordinateur et mobile',
            },
          ],
          links: [
            { href: '/blog/salon-forum-discord', label: 'Régler les tags et directives d’un salon forum Discord' },
            { href: '/blog/mise-en-forme-texte-discord', label: 'Toutes les syntaxes Markdown, spoilers et blocs Discord' },
          ],
        },
        {
          h2: 'Modèle d’énoncé prêt à copier',
          body: 'Garde toujours la même structure pour que les membres lisent la consigne en quinze secondes entre deux cours ou deux commits',
          table: {
            caption: 'Structure type d’un défi quotidien à copier dans #defis-code',
            headers: ['Bloc du message', 'Contenu à copier', 'Pourquoi l’inclure'],
            rows: [
              ['Titre du post', '[Défi #14] Premier caractère unique (Facile)', 'Facilite la recherche par numéro ou niveau'],
              ['Énoncé court', 'Écris une fonction qui renvoie l’index du premier caractère non répété, ou -1 sinon', 'Se lit sans défiler sur téléphone'],
              ['Exemples E/S', 'Entrée : "kotbo" -> 0 | Entrée : "aabb" -> -1', 'Évite les ambiguïtés sur les cas limites'],
              ['Contrainte', 'Complexité visée : O(n), sans trier la chaîne', 'Lance une vraie discussion sur l’algorithme'],
              ['Format réponse', 'Poste ton code en || ```lang ... ``` || et précise ton langage', 'Préserve la surprise pour les arrivants du soir'],
            ],
          },
        },
        {
          h2: 'Planifier et isoler les réponses',
          body: 'Kotbo n’embarque pas de banque automatique d’exercices ni de juge d’exécution de code, donc tes énoncés viennent de ton équipe ou d’une liste préparée (katas maison, Advent of Code). En revanche, plusieurs modules Kotbo suppriment la gestion manuelle autour du salon',
          items: [
            {
              title: 'Fils automatiques sur un salon texte (gratuit)',
              body: 'Si tu préfères un salon texte #defi-du-jour au lieu d’un forum, le module Auto-thread & salons ouvre un fil sous chaque énoncé publié et range les discussions dedans',
            },
            {
              title: 'Rappels et annonces planifiés (Plus)',
              body: 'Le module Déclencheurs (Workflows) propose un déclencheur Planification par expression cron, par exemple 0 9 * * 1-5 dans le fuseau du serveur, relié à une action Envoyer un message ou Ouvrir un fil',
            },
            {
              title: 'Correction de syntaxe hors fils (Plus)',
              body: 'Dans les salons texte classiques d’entraide, Code Police repère le code collé sans balises, le remet en bloc formaté et signale les boucles infinies ou motifs risqués. Il ne touche pas aux fils de discussion',
            },
          ],
          commands: [
            {
              name: '/fil renommer nom:<nouveau nom>',
              body: 'Renomme le fil ouvert par Auto-thread, par exemple pour ajouter [Corrigé] en fin de journée. Pour clore les échanges ensuite, utilise le verrouillage natif du fil Discord',
            },
          ],
          links: [
            { href: '/blog/creer-embed-discord', label: 'Composer des annonces de défis propres en embed' },
          ],
        },
        {
          h2: 'Aller plus loin avec quiz et CTF',
          body: 'Une fois par semaine ou par mois, complète le rituel quotidien par une épreuve notée avec classement. Le module Événements & quiz de Kotbo est gratuit et gère deux formats adaptés aux serveurs techniques',
          items: [
            {
              title: 'Quiz techniques à choix multiples',
              body: 'Prépare des questions sur la complexité, les pièges d’un langage ou des sorties de code, importe-les en CSV et suis le classement en direct',
            },
            {
              title: 'Mini CTF algorithmiques',
              body: 'Publie un défi dont le résultat sur une grande entrée est un flag (par exemple FLAG-481516) à valider directement dans Discord, avec score, XP ou rôle en récompense',
            },
          ],
          commands: [
            {
              name: '/ctf claim flag:<flag>',
              body: 'Envoie et valide le résultat calculé par un script lors d’un CTF actif',
            },
            {
              name: '/event resultat',
              body: 'Affiche le score personnel obtenu à un quiz, en réponse visible uniquement par le membre',
            },
          ],
        },
        {
          h2: 'Garder le rythme sans lasser',
          body: 'La plupart des serveurs arrêtent leurs défis quotidiens au bout de trois semaines parce que les énoncés deviennent trop durs ou demandent trop de temps à préparer',
          points: [
            'Alterne trois jours accessibles, un jour intermédiaire et un défi du vendredi plus ouvert au lieu de monter en difficulté chaque matin',
            'Passe en rythme lundi-vendredi avec une expression cron 0 9 * * 1-5 si ton équipe prépare les sujets à la main',
            'Demande aux habitués qui proposent un bon énoncé de le soumettre dans #suggestions pour constituer une réserve d’avance',
          ],
        },
      ],
      faq: [
        {
          q: 'Comment organiser un défi de code quotidien sur Discord sans triche ni spoil ?',
          a: 'Ouvre un salon forum dédié avec un post par jour, ou active le module gratuit Auto-thread de Kotbo sur un salon texte pour isoler les réponses dans un fil. Demande aux membres d’envelopper leur code avec des balises ||spoiler||',
        },
        {
          q: 'Kotbo génère-t-il ou corrige-t-il automatiquement des exercices de code ?',
          a: 'Non. Kotbo ne fournit pas de banque de problèmes ni de bac à sable d’exécution. Il gère l’ouverture automatique des fils, les rappels planifiés par cron dans Déclencheurs, le formatage du code brut hors fils avec Code Police, et les quiz ou CTF notés via Événements',
        },
        {
          q: 'Comment publier un rappel de défi chaque matin à la même heure sur Discord ?',
          a: 'Discord ne planifie pas les messages récurrents d’un salon. Avec Kotbo Plus, crée un workflow Déclencheurs avec le nœud Planification réglé en cron (par exemple 0 9 * * * dans le fuseau horaire du serveur) et une action Envoyer un message ou Envoyer un embed',
        },
        {
          q: 'Comment noter et classer un challenge de programmation hebdomadaire sur Discord ?',
          a: 'Crée un événement de type CTF dans la page Événements de Kotbo (gratuit) : donne une entrée volumineuse dont la sortie calculée sert de flag. Les participants valident leur réponse avec /ctf claim et le classement se met à jour en direct',
        },
      ],
    },
    en: {
      title: 'Daily Coding Challenge on Discord: Setup & Automation',
      h1: 'How to run a daily coding challenge on a developer Discord server',
      description:
        'Set up a daily coding challenge on Discord: forum tags, spoiler solutions, cron-scheduled prompts, automatic threads and weekend CTF events.',
      lead: 'A developer or computer-science Discord server stays active when members have a quick ritual worth checking every morning. Posting a daily coding prompt builds that habit, as long as early answers do not spoil the puzzle for everyone logging in after work. Here is how to structure it with native Discord tools and automate the surrounding workflow with Kotbo',
      tldr: 'A Discord Forum channel with difficulty tags, syntax-highlighted code blocks and ||spoiler|| tags gives you a clean daily challenge setup for free. Kotbo adds automatic thread creation in text channels (Auto-thread, free), cron-scheduled reminders (Triggers, Plus plan) and scored weekend CTFs or quizzes (Events, free)',
      sections: [
        {
          h2: 'Why daily coding prompts work',
          body: 'Unlike troubleshooting channels where only stuck members post, a ten-minute algorithm prompt brings beginners and senior engineers into the same thread',
          points: [
            'Members compare idiomatic solutions across Python, TypeScript, Rust, Go or C++',
            'Beginners participate more often when prompts stay short and approachable',
            'Daily engagement does not depend on waiting for a framework release or drama',
          ],
        },
        {
          h2: 'Native Discord setup in five minutes',
          body: 'Discord has no built-in code runner or challenge bank, yet native Community features already keep solutions organized if you configure them upfront',
          steps: [
            {
              title: 'Create a dedicated Forum channel',
              body: 'Enable Community mode, create #daily-challenge in List view and publish one post per puzzle with the date in the title, such as [Apr 04] Two Sum Variant',
            },
            {
              title: 'Set difficulty and status tags',
              body: 'Add four clear tags: Easy, Medium, Hard and Editorial Posted, with short posting guidelines pinned above the composer',
            },
            {
              title: 'Require spoilers around answers',
              body: 'Ask members to wrap code in ||spoiler|| tags or keep solutions inside the daily thread so newcomers do not see answers while browsing',
            },
            {
              title: 'Enforce language tags on code blocks',
              body: 'Remind solvers to put ```py or ```js on its own line above their snippet so syntax colors render cleanly',
            },
          ],
          links: [
            { href: '/en/blog/discord-forum-channel', label: 'How to configure Discord forum tags and guidelines' },
            { href: '/en/blog/discord-text-formatting', label: 'Discord Markdown, spoilers and code block syntax' },
          ],
        },
        {
          h2: 'Copyable daily prompt template',
          body: 'Using the exact same five-part layout every morning lets members read the problem in fifteen seconds on desktop or phone',
          table: {
            caption: 'Daily coding challenge post structure ready to copy',
            headers: ['Section', 'Template text', 'Why it helps'],
            rows: [
              ['Post title', '[Challenge #14] First Unique Character (Easy)', 'Makes old puzzles easy to search by number or level'],
              ['Short prompt', 'Return the index of the first non-repeating character, or -1 if none exists', 'Fits on one mobile screen without scrolling'],
              ['Sample I/O', 'Input: "kotbo" -> 0 | Input: "aabb" -> -1', 'Clarifies edge cases right away'],
              ['Target constraint', 'Aim for O(n) time without sorting the string', 'Sparks algorithm discussion instead of brute force only'],
              ['Submission rule', 'Reply with || ```lang ... ``` || and name your language', 'Keeps the puzzle unspoiled for later visitors'],
            ],
          },
        },
        {
          h2: 'Automate threads and cron posts',
          body: 'Kotbo does not ship a built-in bank of coding puzzles or execute untrusted user code, so your prompts come from your team or curated problem lists. Around those prompts, Kotbo handles the repetitive server plumbing',
          items: [
            {
              title: 'Auto-threads on a text channel (free)',
              body: 'If you prefer posting prompts in a standard #daily-challenge text channel rather than a forum, Kotbo’s free Auto-thread & channels module opens a dedicated reply thread under every prompt automatically',
            },
            {
              title: 'Scheduled cron reminders (Plus)',
              body: 'In Kotbo’s Triggers (Workflows) editor, use the Schedule trigger with a cron expression such as 0 9 * * 1-5 in your server timezone paired with Send message or Create thread',
            },
            {
              title: 'Code formatting outside threads (Plus)',
              body: 'In regular help channels, Kotbo’s Code Police catches raw unformatted code pasted into chat, wraps it in a syntax block and warns on unbounded loops or risky commands. Note that Code Police skips threads',
            },
          ],
          commands: [
            {
              name: '/thread rename name:<new name>',
              body: 'Renames an auto-opened challenge thread, for example to append [Solved] at the end of the day. When you want to freeze replies afterward, use Discord’s native Lock Thread menu',
            },
          ],
          links: [
            { href: '/en/blog/discord-embed-builder', label: 'Format clean challenge embeds with Kotbo' },
          ],
        },
        {
          h2: 'Weekend quizzes and CTF sprints',
          body: 'Pair daily forum prompts with a scored weekend event once a week or month. Kotbo’s free Events & quizzes module supports two formats that fit programming servers well',
          items: [
            {
              title: 'Code-output and complexity quizzes',
              body: 'Import multiple-choice questions via CSV covering Big-O complexity, language quirks or debugging snippets, and track a live leaderboard',
            },
            {
              title: 'Algorithmic CTF challenges',
              body: 'Post a puzzle whose computed answer on a large input file is a flag string such as FLAG-481516, with live scoring plus optional XP or role rewards per solved challenge',
            },
          ],
          commands: [
            {
              name: '/ctf claim flag:<flag>',
              body: 'Submits a computed flag during an active CTF event and updates the leaderboard',
            },
            {
              name: '/event resultat',
              body: 'Shows a member’s own quiz score in an ephemeral reply only they can read',
            },
          ],
        },
        {
          h2: 'Rules that keep beginners posting',
          body: 'Most daily challenge channels stall after three weeks because problems get too obscure or maintainers burn out writing them',
          points: [
            'Run three approachable prompts, one medium prompt and one open-ended Friday problem instead of escalating difficulty every day',
            'Switch your cron schedule to weekdays only (0 9 * * 1-5) so maintainers keep a buffer of ready prompts',
            'Let regulars pitch new problems in a Suggestions channel so the team always has next week queued up',
          ],
        },
      ],
      faq: [
        {
          q: 'How do you run a daily coding challenge on Discord without spoilers?',
          a: 'Use a dedicated Forum channel with one post per day, or turn on Kotbo’s free Auto-thread module in a text channel so every reply stays inside its day’s thread. Ask participants to wrap snippets in ||spoiler|| tags',
        },
        {
          q: 'Does Kotbo generate or grade coding challenges automatically?',
          a: 'No. Kotbo does not include a built-in problem bank or code execution sandbox. It handles automatic threads, cron-scheduled posts in Triggers, raw code formatting in text channels via Code Police, and scored quizzes or CTFs in Events',
        },
        {
          q: 'How do I schedule a recurring daily coding prompt on Discord?',
          a: 'Discord has no native recurring channel scheduler. With Kotbo Plus, build a Triggers workflow using the Schedule node with a cron expression such as 0 9 * * 1-5 in your server timezone connected to Send message or Send embed',
        },
        {
          q: 'How can members earn points on a weekly programming challenge?',
          a: 'Create a CTF event in Kotbo’s free Events page where solving the puzzle on a large dataset produces a flag string. Members submit their answer with /ctf claim and track scores on the event leaderboard',
        },
      ],
    },
  },
};
