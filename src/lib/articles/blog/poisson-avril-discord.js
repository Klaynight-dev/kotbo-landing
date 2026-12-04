/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'poisson-avril-discord', en: 'april-fools-discord' },
  date: '2027-03-25',
  author: 'Kotbo',
  modules: ['fun'],
  series: 'community',
  text: {
    fr: {
      title: 'Poisson d’avril Discord : idées drôles et sans risque',
      h1: 'Idées de poisson d’avril sur Discord qui amusent sans casser le serveur',
      description:
        'Idées de poisson d’avril sur Discord : blagues réversibles sur les salons, rôles et embeds, jeux éphémères Kotbo, sans casser les droits ni le staff.',
      lead: 'Chaque 1er avril, des serveurs finissent avec des salons supprimés par erreur, des membres qui paniquent devant un faux piratage ou un staff furieux d’avoir perdu ses rôles. Une bonne blague Discord se prépare en dix minutes, fait sourire la communauté et s’annule d’un clic le soir même',
      tldr: 'Mise sur le cosmétique et les blagues clairement réversibles : renommer le serveur ou des rôles sans toucher aux permissions, poster une fausse note de mise à jour avec /say ou l’éditeur d’embeds, ou ouvrir un salon de jeu temporaire. Sauvegarde la structure avant de modifier quoi que ce soit et évite les fausses alertes de sécurité',
      sections: [
        {
          h2: 'La règle d’or : ne touche pas aux droits',
          body: 'La frontière entre une blague réussie et une crise de modération tient souvent aux permissions. Ce qui affecte l’accès aux salons, les droits du staff ou le sentiment de sécurité laisse de mauvais souvenirs',
          points: [
            'Ne retire jamais les permissions de tes modérateurs et ne donne jamais le droit Administrateur à des membres, même pour cinq minutes',
            'Évite les fausses annonces de piratage, de fermeture définitive du serveur ou de ban massif : tes habitués risquent de quitter ou de signaler le serveur',
            'Ne poste jamais de faux lien « Nitro gratuit » ou de fausse page de connexion : c’est le meilleur moyen de banaliser les vraies arnaques',
            'Préviens ton équipe dans #staff la veille pour qu’un modo ne déclenche pas l’anti-raid ou un rollback en voyant le serveur changer de nom',
          ],
        },
        {
          h2: 'Idées faciles à annuler le soir même',
          body: 'Les meilleurs poissons d’avril reposent sur le décor, les intitulés ou une contrainte ludique dans un salon dédié. Aucun ne casse les habitudes de fond du serveur',
          table: {
            caption: 'Idées de poisson d’avril classées par effort et facilité de retour arrière',
            headers: ['Idée', 'Ce que tu modifies', 'Effet pour les membres', 'Retour à la normale'],
            rows: [
              ['Serveur inversé', 'Nom, icône retournée et noms de salons à l’envers', 'Surprise immédiate dès l’ouverture de Discord', 'Restaurer nom, icône et sauvegarde de structure'],
              ['Rôles absurdes', 'Renommer les rôles cosmétiques (ex. « Modérateur » en « Stagiaire café »)', 'Sourit dans la liste des membres sans changer aucun droit', 'Remettre les intitulés d’origine'],
              ['Fausse note de patch', 'Embed propre publié dans #annonces avec des règles absurdes', 'Réactions et discussions sous l’annonce', 'Éditer le message le soir pour révéler la blague'],
              ['Salon sous contrainte', 'Jeu éphémère (Emoji uniquement ou Ni Oui ni Non) pendant 24 h', 'Les habitués se prennent au jeu et testent la règle', 'Fermer le salon ou couper le jeu le 2 avril'],
            ],
          },
        },
        {
          h2: 'Sauvegarder avant de toucher aux salons',
          body: 'Si tu renommes trente salons ou déplaces des catégories pour une journée, noter les anciens noms à la main dans un bloc-notes tourne vite à la corvée. Fais un instantané de ton serveur avant le 1er avril avec la sauvegarde Kotbo, et note tout de même que Discord limite les renommages de salon à deux par tranche de dix minutes',
          links: [
            { href: '/blog/sauvegarde-serveur-discord', label: 'Créer une sauvegarde de la structure Discord avant de modifier' },
            { href: '/blog/creer-embed-discord', label: 'Préparer une fausse annonce en embed propre' },
          ],
        },
        {
          h2: 'Les outils Kotbo pour animer le 1er avril',
          body: 'Pas besoin d’installer un bot éphémère douteux juste pour une journée. Plusieurs commandes et réglages déjà présents dans Kotbo suffisent pour monter une animation propre',
          commands: [
            { name: '/say message:<texte> titre:<titre> couleur:Jaune', body: 'Publie une fausse annonce ou note de patch en embed dans le salon choisi, sans pinger @everyone tant que tu ne l’écris pas dans le message' },
            { name: '/excuse', body: 'Génère une excuse de développeur aléatoire (classiques, IA, mauvaise foi) à coller sous une fausse panne de serveur ou de bot' },
            { name: 'Salons fun : Emoji uniquement / Ni Oui ni Non', body: 'Active un salon de jeu le 1er avril sur dash.kotbo.fr, page Salons fun, en coupant le mode punitif pour éviter de briser le record de ton vrai salon de comptage' },
          ],
          links: [
            { href: '/blog/jeux-salon-fun-discord', label: 'Découvrir les huit jeux du module Salons fun' },
          ],
        },
        {
          h2: 'Modèle de fausse annonce sans panique',
          body: 'Le secret d’une fausse annonce réussie est de glisser un détail absurde dès la deuxième ligne pour que chacun comprenne vite qu’il s’agit d’une blague. Par exemple : « Mise à jour du règlement : à partir de ce matin, toute phrase contenant la lettre E doit être justifiée par un GIF de chat. Les messages déjà envoyés restent tolérés jusqu’à minuit. » Le soir venu, ajoute simplement une ligne finale pour remercier ceux qui ont joué le jeu et retire les contraintes temporaires',
        },
      ],
      faq: [
        {
          q: 'Quelle blague de poisson d’avril faire sur un serveur Discord ?',
          a: 'Renomme temporairement le serveur et les rôles cosmétiques sur un thème absurde, publie une fausse note de patch inoffensive avec un embed, ou ouvre pendant 24 heures un salon où seuls les emojis sont autorisés',
        },
        {
          q: 'Que faut-il éviter à tout prix le 1er avril sur Discord ?',
          a: 'Évite les fausses annonces de piratage ou de suppression du serveur, les faux liens Nitro, et toute blague qui retire des permissions aux modérateurs ou donne des droits d’administration à des membres',
        },
        {
          q: 'Comment remettre le serveur comme avant après le poisson d’avril ?',
          a: 'Fais une sauvegarde de la structure des rôles et salons avant de commencer, limite les changements à des éléments cosmétiques ou à un salon temporaire, et prévois un créneau le soir même pour tout restaurer',
        },
        {
          q: 'Faut-il prévenir le staff avant un poisson d’avril sur Discord ?',
          a: 'Oui. Si un modérateur voit le nom du serveur changer ou des messages inhabituels sans être au courant, il risque de croire à un compte piraté et de déclencher l’anti-raid ou de supprimer les messages',
        },
      ],
    },
    en: {
      title: 'Discord April Fools Ideas That Won’t Break Your Server',
      h1: 'April Fools ideas for Discord that land without breaking trust',
      description:
        'Safe Discord April Fools ideas: reversible channel themes, harmless role renames, fake patch notes and one-day channel games without touching permissions.',
      lead: 'Every April 1st, a few servers end the day with broken permissions, panicked members over a fake hack, or moderators angry that their roles disappeared. Good Discord pranks take ten minutes to set up, stay clearly harmless, and revert cleanly that night',
      tldr: 'Stick to reversible cosmetics and low-stakes games: rename the server or cosmetic roles without editing permissions, post an absurd patch note via /say or an embed, or open a one-day constrained chat channel. Back up your layout before renaming anything and skip fake security scares',
      sections: [
        {
          h2: 'Rule one: never touch permissions',
          body: 'The line between a fun joke and a moderation headache comes down to permissions and trust. Anything that alters access, fakes a security incident, or mimics a scam creates real fallout',
          points: [
            'Never strip staff permissions or hand out Administrator access as a joke, not even for five minutes',
            'Skip fake hack alerts, fake server deletion notices or fake mass bans: regulars will leave or report the server',
            'Never post fake “free Nitro” links or fake login prompts, which normalizes real phishing tricks',
            'Brief your moderators in #staff-chat the day before so nobody triggers anti-raid locks when the server name changes',
          ],
        },
        {
          h2: 'Reversible prank ideas that actually work',
          body: 'The cleanest April Fools jokes change surface labels or add a playful constraint in one channel for 24 hours. Nothing breaks the server’s normal conversations',
          table: {
            caption: 'April Fools prank ideas sorted by setup effort and cleanup',
            headers: ['Idea', 'What changes', 'Member reaction', 'How to revert'],
            rows: [
              ['Upside-down server', 'Flipped server icon and reversed channel names', 'Instant double-take on login', 'Restore original icon and layout backup'],
              ['Absurd role names', 'Cosmetic role titles renamed for the day (e.g. “Mods” to “Coffee Interns”)', 'Laughs in the member list with zero access lost', 'Rename the roles back'],
              ['Fake patch notes', 'Clean embed in #announcements listing ridiculous new rules', 'Threads and reactions debating the changes', 'Edit the post in the evening with an April Fools note'],
              ['One-day rule channel', '24-hour Emoji Only or Never Say Yes/No channel', 'Regulars test how long they can keep up', 'Lock or delete the pop-up channel on April 2'],
            ],
          },
        },
        {
          h2: 'Back up your layout before renaming',
          body: 'Renaming thirty channels or reordering categories for a single day is painful to undo from memory. Take a server structure snapshot beforehand with Kotbo’s server backups (/backup), and keep Discord’s rate limit in mind: a channel can only be renamed twice every ten minutes',
          links: [
            { href: '/en/blog/discord-server-backup-restore', label: 'Back up your Discord server structure before making changes' },
            { href: '/en/blog/discord-embed-builder', label: 'Build a clean fake announcement embed' },
          ],
        },
        {
          h2: 'Built-in Kotbo tools for April 1st',
          body: 'You do not need to invite a random gimmick bot for one day of jokes. A few built-in Kotbo commands and channel games already cover the job without extra permissions',
          commands: [
            { name: '/say', body: 'Post a fake update or announcement embed as the bot in a target channel, respecting your own mention permissions so nobody pings @everyone by mistake' },
            { name: '/excuse', body: 'Generate a random developer excuse (classic, AI, or pure bad faith) to blame for a fictional server outage or bot bug' },
            { name: 'Fun channels: Emoji Only or Never Say Yes/No', body: 'Assign a temporary channel under Fun channels on dash.kotbo.fr for 24 hours, keeping punitive mode off so existing counting streaks stay safe' },
          ],
          links: [
            { href: '/en/blog/discord-counting-game-bot', label: 'Explore all eight games in Kotbo Fun channels' },
          ],
        },
        {
          h2: 'Writing a fake patch note people enjoy',
          body: 'A good joke announcement gives itself away by the second sentence so nobody gets genuinely stressed. Try something concrete and silly, like announcing a new rule where every ping must include a cat reaction, or claiming voice channels now run on a strict alphabetical queue. Keep normal chat channels working, and edit the post at night to reveal the joke',
        },
      ],
      faq: [
        {
          q: 'What are good April Fools pranks for a Discord server?',
          a: 'Flip the server icon and rename cosmetic roles to joke titles, publish a harmless fake patch-note embed, or open a 24-hour channel game such as Emoji-only chat',
        },
        {
          q: 'What April Fools pranks should Discord admins avoid?',
          a: 'Avoid fake hack or deletion scares, fake Nitro or login links, mass @everyone pings, and any prank that changes actual role permissions or hides core channels',
        },
        {
          q: 'How do I undo Discord April Fools changes quickly?',
          a: 'Take a structure backup before editing channels or roles, keep changes limited to names, icons and temporary channels, and remember Discord caps channel renames at two per ten minutes',
        },
        {
          q: 'Should I warn my Discord moderators before an April Fools prank?',
          a: 'Yes. Unannounced server renames or strange bot announcements look like a compromised admin account, which can push moderators to lock the server or delete the posts',
        },
      ],
    },
  },
};
