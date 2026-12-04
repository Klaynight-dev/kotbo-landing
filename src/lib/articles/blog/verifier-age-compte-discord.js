/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'verifier-age-compte-discord', en: 'check-discord-account-age' },
  date: '2027-01-08',
  author: 'Kotbo',
  modules: ['security_verification', 'double_accounts'],
  series: 'alts',
  text: {
    fr: {
      title: 'Vérifier l’âge d’un compte Discord : ID, timestamp et bot',
      h1: 'Comment vérifier l’âge d’un compte Discord avec son ID et filtrer les comptes récents',
      description:
        'Comment connaître la date de création d’un compte Discord depuis son ID (snowflake), afficher son âge en timestamp et filtrer les arrivées trop récentes.',
      lead: 'Savoir depuis quand un compte Discord existe aide vite lors d’un raid, d’un giveaway ou d’un retour après ban. Tu peux lire cette date en deux clics sur un profil, la calculer depuis l’identifiant snowflake du membre, ou laisser un bot repérer les comptes créés la veille',
      tldr: 'Chaque ID Discord (snowflake) contient la date exacte de création du compte en millisecondes depuis le 1er janvier 2015. Tu peux lire l’ancienneté directement sur le profil, convertir l’ID en timestamp Discord, ou filtrer automatiquement les comptes récents dans tes réglages et giveaways',
      sections: [
        {
          h2: 'Lire la date sur le profil Discord',
          body: 'La méthode la plus simple ne demande aucun outil externe. Clique sur le pseudo d’un membre pour ouvrir sa fiche : la section « Membre depuis » affiche côte à côte la date de création du compte Discord et la date d’arrivée sur ton serveur. Si un membre vient de rejoindre aujourd’hui avec un compte créé la même semaine, les deux dates se suivent de près',
        },
        {
          h2: 'Calculer la date depuis l’ID (snowflake)',
          body: 'Un identifiant Discord est un nombre appelé snowflake. Ses premiers bits encodent le nombre de millisecondes écoulées depuis l’époque Discord (1er janvier 2015 à 00:00:00 UTC, soit 1420070400000 ms). Même quand un membre a déjà quitté le serveur et que son profil n’est plus accessible, son ID suffit pour retrouver la seconde exacte de création',
          steps: [
            { title: 'Active le mode développeur', body: 'Ouvre Paramètres utilisateur > Avancés et active « Mode développeur »' },
            { title: 'Copie l’ID du compte', body: 'Fais un clic droit sur le membre ou sur son nom dans un message, puis clique sur « Copier l’identifiant de l’utilisateur »' },
            { title: 'Décale de 22 bits vers la droite', body: 'En JavaScript (console du navigateur avec F12), tape (BigInt("ID_ICI") >> 22n) + 1420070400000n pour obtenir les millisecondes Unix' },
            { title: 'Convertis en date lisible', body: 'Divise par 1000 pour avoir le timestamp Unix en secondes, puis colle-le dans un générateur de timestamp Discord ou dans /epoch' },
          ],
          links: [
            { href: '/outils/timestamp-discord', label: 'Ouvrir l’outil Timestamp Discord gratuit' },
          ],
        },
        {
          h2: 'Mettre l’âge du compte en timestamp',
          body: 'Une fois les secondes Unix calculées, tu peux coller la balise <t:SECONDES:FORMAT> dans un salon staff ou une note de modération : Discord l’affiche automatiquement dans le fuseau horaire de chaque modérateur',
          table: {
            caption: 'Formats de timestamp Discord utiles pour noter l’âge d’un compte',
            headers: ['Syntaxe Discord', 'Rendu affiché', 'Usage modération'],
            rows: [
              ['<t:1735689600:R>', 'il y a X jours / mois', 'Voir d’un coup d’œil si le compte est récent'],
              ['<t:1735689600:F>', 'mercredi 1 janvier 2025 00:00', 'Noter l’heure exacte de création dans un rapport'],
              ['<t:1735689600:D>', '1 janvier 2025', 'Résumer la date sur une fiche ou un ticket'],
            ],
          },
        },
        {
          h2: 'Exiger une ancienneté minimale',
          body: 'Discord propose déjà un premier filtre natif dans Paramètres du serveur > Configuration de sécurité > Niveau de vérification. Le niveau Moyen impose un compte créé depuis plus de 5 minutes (en plus d’un e-mail vérifié), et le niveau Élevé ajoute 10 minutes de présence sur le serveur avant de pouvoir écrire. Pour filtrer sur plusieurs jours ou semaines, il faut passer par un bot',
          items: [
            {
              title: 'Scan des comptes récents (/rescan dc scan)',
              body: 'Dans Kotbo, /rescan dc scan et /dc scan listent les membres du serveur dont le compte a été créé dans un délai configurable (option seuil_jours de 1 à 30 jours, 3 jours par défaut)',
            },
            {
              title: 'Conditions de giveaway',
              body: 'Avec /giveaway lancer, l’option anciennete_compte et les réglages du dashboard imposent un âge minimum du compte Discord et du membre sur le serveur pour participer au tirage',
            },
            {
              title: 'Détection à l’arrivée',
              body: 'Le module Doubles comptes (gratuit) note l’écart entre création et arrivée, et repère les IDs créés à quelques secondes d’intervalle (comptes créés en série lors d’un raid)',
            },
          ],
          links: [
            { href: '/blog/giveaway-discord-sans-triche', label: 'Configurer des conditions d’ancienneté sur un giveaway Discord' },
          ],
        },
        {
          h2: 'Pourquoi l’âge du compte ne suffit pas',
          body: 'Un compte âgé de cinq jours peut appartenir à un vrai débutant qui découvre Discord pour rejoindre ta communauté. À l’inverse, un compte créé en 2019 peut être un compte dormant gardé en réserve ou racheté après un bannissement. Sers-toi de l’ancienneté comme d’un repère pour trier les arrivées ou cadrer un concours, jamais comme d’une preuve unique pour bannir',
          commands: [
            { name: '/epoch value:<timestamp ou YYYY-MM-DD>', body: 'Convertit un timestamp Unix ou une date au format YYYY-MM-DD en balise <t:...:F> prête à copier' },
            { name: '/rescan dc scan seuil_jours:7', body: 'Repère les membres actuels dont le compte avait moins de 7 jours au moment de rejoindre' },
            { name: '/casier voir id:<ID>', body: 'Consulte la fiche d’un utilisateur à partir de son ID, même s’il a quitté le serveur' },
          ],
          links: [
            { href: '/blog/comment-reconnaitre-double-compte-discord', label: 'Tous les signes pour reconnaître un double compte Discord' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment voir la date de création d’un compte Discord ?',
          a: 'Clique sur le profil du membre pour lire « Membre depuis ». Si tu n’as que son ID, active le mode développeur, copie son identifiant snowflake et convertis-le en timestamp Unix avec (BigInt("ID") >> 22n) + 1420070400000n',
        },
        {
          q: 'C’est quoi un snowflake Discord ?',
          a: 'C’est l’identifiant numérique unique de chaque utilisateur, message, salon ou serveur sur Discord. Ses premiers bits contiennent l’horodatage exact de création en millisecondes depuis le 1er janvier 2015 UTC',
        },
        {
          q: 'Peut-on bloquer les comptes Discord de moins de 7 jours sans bot ?',
          a: 'Non. Le niveau de vérification natif de Discord ne bloque que les comptes créés depuis moins de 5 minutes (et 10 minutes sur le serveur au niveau Élevé). Pour un seuil de plusieurs jours, utilise un bot comme Kotbo',
        },
        {
          q: 'Un vieux compte Discord garantit-il que ce n’est pas un alt ?',
          a: 'Non. Beaucoup de doubles comptes ont plusieurs mois ou plusieurs années, soit parce qu’ils ont été créés tôt, soit parce qu’ils dormaient en réserve. L’âge aide à trier, pas à innocenter',
        },
      ],
    },
    en: {
      title: 'How to Check Discord Account Age: Snowflake ID & Bot Filters',
      h1: 'How to check Discord account age from a user ID and filter brand-new accounts',
      description:
        'Check any Discord account’s creation date from its profile or snowflake ID, convert it into a Discord timestamp and set minimum account age checks.',
      lead: 'Knowing how old a Discord account is helps fast during a raid, a prize draw or a suspected ban evasion. You can read the creation date straight off a profile, decode it from a snowflake user ID, or let a bot flag accounts made yesterday',
      tldr: 'Every Discord user ID is a snowflake encoding the account’s exact creation time in milliseconds since January 1, 2015 UTC. Check it on the profile card, decode the ID into a Discord timestamp, or scan and gate new accounts automatically with Kotbo',
      sections: [
        {
          h2: 'Check account age on the Discord profile',
          body: 'The quickest check needs no extra tool. Click any member to open their profile card: the Member Since block shows both when their Discord account was created and when they joined your server. When both dates sit within the same day or week, you see it immediately',
        },
        {
          h2: 'Decode a Discord snowflake user ID',
          body: 'A Discord ID is a 64-bit snowflake number. Its upper bits store the milliseconds elapsed since the Discord Epoch (January 1, 2015 at 00:00:00 UTC, or 1420070400000 ms). Even after someone leaves your server and their profile disappears, their ID still reveals the exact second the account was registered',
          steps: [
            { title: 'Turn on Developer Mode', body: 'Open User Settings > Advanced and enable Developer Mode' },
            { title: 'Copy the user ID', body: 'Right-click the member or their name on a message and select Copy User ID' },
            { title: 'Bit-shift right by 22', body: 'In a browser console (F12), run (BigInt("USER_ID") >> 22n) + 1420070400000n to get the Unix timestamp in milliseconds' },
            { title: 'Format as a readable date', body: 'Divide by 1000 for Unix seconds, then paste it into a Discord timestamp generator or /epoch' },
          ],
          links: [
            { href: '/en/tools/discord-timestamp-generator', label: 'Open the free Discord Timestamp Generator' },
          ],
        },
        {
          h2: 'Format account age as a Discord timestamp',
          body: 'Once you have the Unix seconds, wrap them in <t:SECONDS:FORMAT> in a staff channel or mod note so Discord renders the creation date in each moderator’s local timezone',
          table: {
            caption: 'Useful Discord timestamp formats for logging account age',
            headers: ['Discord syntax', 'Displayed output', 'Moderation use'],
            rows: [
              ['<t:1735689600:R>', 'X days / months ago', 'Spot at a glance how fresh the account is'],
              ['<t:1735689600:F>', 'Wednesday, January 1, 2025 12:00 AM', 'Record exact creation time in a staff report'],
              ['<t:1735689600:D>', 'January 1, 2025', 'Compact date in a ticket or case summary'],
            ],
          },
        },
        {
          h2: 'Set minimum account age checks',
          body: 'Discord’s built-in Server Settings > Safety Setup > Verification Level includes a basic age gate: Medium requires an account older than 5 minutes (plus a verified email), and High adds 10 minutes on the server before posting. Multi-day checks require a bot',
          items: [
            {
              title: 'Scan recent accounts (/dc scan)',
              body: 'Kotbo’s /dc scan and /rescan dc scan list current members whose account was created shortly before joining (configurable from 1 to 30 days, 3 days by default)',
            },
            {
              title: 'Giveaway age requirements',
              body: 'In Kotbo’s Giveaways module, set minimum Discord account age and minimum days on the server before anyone can enter a draw',
            },
            {
              title: 'Sequential ID & join alerts',
              body: 'Kotbo’s free alt detection checks the gap between creation and join time, and flags sequential IDs created seconds apart during raids',
            },
          ],
          links: [
            { href: '/en/blog/cheat-proof-discord-giveaway', label: 'How to add account age rules to Discord giveaways' },
          ],
        },
        {
          h2: 'Why account age alone is never proof',
          body: 'A two-day-old account can belong to someone who downloaded Discord just to join your community. Meanwhile, an account created in 2019 can be a sleeper or purchased alt kept around for ban evasion. Use account age to prioritize checks and protect giveaways, never as a lone reason to ban',
          commands: [
            { name: '/epoch value:<timestamp or YYYY-MM-DD>', body: 'Converts a Unix timestamp or date into a copyable <t:...:F> Discord tag' },
            { name: '/dc scan max_days:7', body: 'Flags current members whose Discord account was under 7 days old when they joined' },
            { name: '/casier voir', body: 'Opens a user’s moderation file from a member selection or Discord ID, even if they already left the server' },
          ],
          links: [
            { href: '/en/blog/how-to-tell-if-someone-is-an-alt-discord', label: 'All the signs of an alt account on Discord' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I check when a Discord account was created?',
          a: 'Click the user’s profile and read the Member Since date. If you only have their user ID, turn on Developer Mode, copy the ID and run (BigInt("ID") >> 22n) + 1420070400000n to decode its creation timestamp',
        },
        {
          q: 'What is a Discord snowflake ID?',
          a: 'It is the unique numeric ID assigned to every Discord user, message, channel and server. Its leading bits encode the exact creation millisecond since January 1, 2015 UTC',
        },
        {
          q: 'Can Discord natively block accounts younger than 7 days?',
          a: 'No. Discord’s built-in Verification Level only checks for accounts older than 5 minutes (at Medium) and 10 minutes on the server (at High). Multi-day filters require a bot',
        },
        {
          q: 'Does an old Discord account guarantee it is not an alt?',
          a: 'No. Many alt accounts are months or years old, either created as backups long ago or kept dormant. Account age helps triage joins, not clear someone',
        },
      ],
    },
  },
};
