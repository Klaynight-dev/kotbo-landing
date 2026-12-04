/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'niveau-verification-discord', en: 'discord-verification-level' },
  date: '2027-03-05',
  author: 'Kotbo',
  modules: ['security_verification'],
  series: 'discord',
  text: {
    fr: {
      title: 'Niveau de vérification Discord : quel réglage choisir',
      h1: 'Niveau de vérification Discord : choisir entre Aucun, Faible, Moyen, Élevé et Maximum',
      description:
        'Choisir le bon niveau de vérification Discord (Aucun, Faible, Moyen, Élevé ou Maximum) selon la taille du serveur, éviter les contournements et lier avec Kotbo.',
      lead: 'Chaque serveur Discord possède un réglage natif qui bloque les nouveaux arrivants tant que leur compte ne remplit pas une condition précise. Entre Aucun qui laisse entrer tout le monde et Maximum qui exige un numéro de téléphone, le mauvais choix fait fuir tes vrais membres ou laisse passer les raids. Voici comment lire les cinq niveaux, quand chacun s’impose et comment Kotbo complète ce premier filtre',
      tldr: 'Pour la majorité des serveurs ouverts par invitation publique, le niveau Moyen (e-mail vérifié et compte créé depuis plus de 5 minutes) suffit au quotidien. Passe en Élevé pendant une vague de comptes jetables, garde en tête qu’un rôle attribué dès l’arrivée contourne cette barrière, et couple le réglage natif avec Shield ou un captcha quand les attaques utilisent des comptes anciens',
      sections: [
        {
          h2: 'Les cinq niveaux de vérification Discord',
          body: 'Le réglage vit dans Paramètres du serveur, puis Configuration de sécurité, sous Niveau de vérification. Discord propose cinq paliers cumulatifs, du plus ouvert au plus strict',
          items: [
            { title: 'Aucun', body: 'Aucune barrière. Tout compte qui rejoint peut envoyer des messages, ajouter des réactions et écrire aux membres immédiatement' },
            { title: 'Faible', body: 'Le compte Discord doit avoir une adresse e-mail vérifiée. C’est le minimum imposé par Discord dès que tu actives le mode Communauté' },
            { title: 'Moyen', body: 'E-mail vérifié et compte Discord créé depuis plus de 5 minutes. Ce délai bloque déjà la grande majorité des scripts qui créent des comptes à la volée' },
            { title: 'Élevé', body: 'E-mail vérifié, compte âgé de plus de 5 minutes et présence sur le serveur depuis au moins 10 minutes avant le premier message' },
            { title: 'Maximum', body: 'Numéro de téléphone vérifié sur le compte Discord. C’est la barrière la plus haute, mais elle exclut les personnes qui refusent de lier leur téléphone' },
          ],
          links: [
            { href: '/blog/serveur-communautaire-discord', label: 'Activer et régler le mode Communauté sur Discord' },
          ],
        },
        {
          h2: 'Quel niveau choisir selon ton serveur',
          body: 'Plus ton serveur est visible sur internet, plus les créations automatisées de comptes arrivent vite. Adapte le niveau à la manière dont les membres te trouvent plutôt qu’à un chiffre théorique',
          table: {
            caption: 'Correspondance entre type de serveur Discord et niveau de vérification conseillé',
            headers: ['Profil du serveur', 'Niveau conseillé', 'Condition imposée', 'Effet sur les vrais membres'],
            rows: [
              ['Serveur privé (amis, équipe, classe)', 'Aucun ou Faible', 'Aucune ou e-mail vérifié', 'Zéro attente à l’arrivée'],
              ['Petite communauté (moins de 300 membres)', 'Moyen', 'E-mail + compte > 5 min', 'Invisible pour tout compte déjà actif'],
              ['Serveur public, annuaire Disboard ou créateur', 'Moyen ou Élevé', '+ 10 min sur le serveur en Élevé', 'Laisse le temps de lire le règlement avant de parler'],
              ['Serveur ciblé par des raids ou arnaques Crypto/NFT', 'Élevé + captcha', 'Attente 10 min + défi visuel', 'Ralentit les vagues sans bloquer ceux sans téléphone'],
              ['Crise active ou serveur à très haut risque', 'Maximum (temporaire)', 'Téléphone vérifié sur Discord', 'Bloque une part des comptes légitimes sur PC'],
            ],
          },
        },
        {
          h2: 'Deux pièges qui annulent ce filtre',
          body: 'Beaucoup d’administrateurs montent le niveau sur Élevé en pensant être tranquilles, puis s’étonnent qu’un raid parle dès la première seconde. Deux mécanismes natifs de Discord expliquent pourquoi',
          points: [
            'Un rôle donné à l’arrivée saute toute attente : dès qu’un membre reçoit n’importe quel rôle (par autorole, rôle par réaction, onboarding ou bot de bienvenue), Discord lève immédiatement la vérification temporelle et téléphonique',
            'Un numéro de téléphone vérifié prime sur les autres délais : un compte qui a validé un téléphone contourne les attentes de 5 minutes et de 10 minutes, même en niveau Élevé',
            'Les comptes anciens ou volés passent tous les paliers : un niveau Moyen ou Élevé ne filtre jamais un compte créé il y a six mois ni un compte compromis par phishing',
          ],
          links: [
            { href: '/blog/autorole-discord', label: 'Configurer un autorole sans casser la sécurité' },
          ],
        },
        {
          h2: 'Combiner réglage natif et bot captcha',
          body: 'Le niveau de vérification contrôle uniquement l’ancienneté et les coordonnées du compte auprès de Discord. Pour demander une action humaine sans imposer de numéro de téléphone, ajoute un second filtre avec Kotbo',
          steps: [
            { title: 'Garde le niveau sur Moyen en temps normal', body: 'Les comptes jetables sans e-mail ou tout neufs sont arrêtés avant même qu’un bot intervienne' },
            { title: 'Retarde l’autorole après vérification', body: 'Si tu utilises un autorole, lie-le à la réussite du captcha plutôt qu’à l’arrivée brute pour ne pas annuler les délais de Discord' },
            { title: 'Active le captcha Kotbo en renfort', body: 'Lance /protection captcha activer avec un salon dédié et un rôle non vérifié : chaque arrivant doit recopier le code de l’image (ou passer en mode vocal) pour voir le serveur' },
            { title: 'Surveille les doubles comptes', body: 'Le module Comptes suspects compare l’âge du compte, l’invitation et le profil des arrivants pour repérer les bannis qui reviennent' },
          ],
        },
        {
          h2: 'Ajuster le niveau avec Shield et /audit',
          body: 'Changer le niveau à la main pendant une attaque demande d’ouvrir les paramètres du serveur et de ne pas oublier de le redescendre ensuite. Deux outils de Kotbo gèrent ce réglage directement',
          commands: [
            { name: '/audit', body: 'Analyse la configuration du serveur et signale en critique si le niveau est sur Aucun ou Faible. Sur la page Audit de sécurité du dashboard, un clic passe le serveur en niveau Moyen' },
            { name: '/shield niveau', body: 'Passe ton serveur du niveau 5 (tout va bien, vérification Moyenne) au niveau 1 (catastrophe). Shield 4 monte la vérification en Élevé si aucun captcha n’est réglé, et Shield 3 à 1 passent en Maximum. Revenir à 5 restaure le niveau d’avant la crise' },
            { name: '/shield panneau', body: 'Publie les boutons de Shield dans un salon réservé au staff pour ajuster la défense en un clic' },
          ],
          links: [
            { href: '/blog/verification-captcha-discord', label: 'Installer une vérification par captcha pas à pas' },
          ],
        },
      ],
      faq: [
        {
          q: 'Quel niveau de vérification Discord choisir ?',
          a: 'Pour un serveur ouvert par lien public, choisis Moyen : il exige un e-mail vérifié et un compte âgé de plus de 5 minutes sans gêner les vrais utilisateurs. Garde Élevé pour les serveurs souvent spammés et réserve Maximum aux situations de crise',
        },
        {
          q: 'Pourquoi un nouveau membre peut-il parler malgré le niveau Élevé ?',
          a: 'Soit le compte possède déjà un numéro de téléphone vérifié sur Discord (ce qui annule les attentes de 5 et 10 minutes), soit un bot ou l’onboarding lui a attribué un rôle dès son arrivée. Tout membre qui a au moins un rôle contourne le niveau de vérification',
        },
        {
          q: 'Est-ce que le niveau Maximum bloque beaucoup de vrais membres ?',
          a: 'Oui. Certains joueurs sur ordinateur ou des membres soucieux de leur vie privée ne lient pas leur numéro à Discord. Laisser Maximum en permanence fait chuter les premières participations',
        },
        {
          q: 'Le niveau de vérification protège-t-il contre les raids ?',
          a: 'Il bloque les vagues de comptes jetables créés à la minute, mais pas les raids menés avec des comptes anciens ou piratés. Un anti-raid avec seuil d’arrivées et verrouillage reste indispensable sur un serveur public',
        },
        {
          q: 'Peut-on mettre le niveau Aucun sur un serveur Communauté ?',
          a: 'Non. Discord impose au minimum le niveau Faible (adresse e-mail vérifiée) sur tous les serveurs où le mode Communauté est activé',
        },
      ],
    },
    en: {
      title: 'Discord Verification Levels: Which One to Choose',
      h1: 'Discord verification levels: choosing between None, Low, Medium, High and Highest',
      description:
        'How Discord verification levels work (None, Low, Medium, High, Highest), which one fits your server size, common bypasses, and how Kotbo layers protection.',
      lead: 'Every Discord server includes a built-in gate that holds new joins back until their account clears a basic check. Pick None and throwaway spam bots post on arrival; pick Highest and genuine users without a linked phone walk away. Here is what each of the five levels actually enforces, the two hidden quirks that bypass them, and how Kotbo builds on top',
      tldr: 'For most public Discord servers, Medium (verified email and account older than 5 minutes) is the right everyday baseline. Move to High when throwaway spam picks up, avoid auto-assigning a role on join because any role bypasses the wait timers, and pair native settings with Kotbo Shield or captcha when raids use aged accounts',
      sections: [
        {
          h2: 'The five Discord verification levels',
          body: 'You will find the setting under Server Settings, Safety Setup, Verification Level. Each tier adds stricter conditions before a roleless newcomer can send messages or react',
          items: [
            { title: 'None', body: 'No check at all. Any account that joins can type, react, and message server members right away' },
            { title: 'Low', body: 'Requires a verified email address on the Discord account. Discord enforces at least Low on every Community server' },
            { title: 'Medium', body: 'Verified email plus a Discord account older than 5 minutes. Stops burst scripts that spin up fresh accounts on the spot' },
            { title: 'High', body: 'Verified email, account older than 5 minutes, plus 10 minutes spent as a member of your server before chatting' },
            { title: 'Highest', body: 'Requires a verified phone number on the Discord account. Effective against mass botnets, though it locks out phone-free users' },
          ],
          links: [
            { href: '/en/blog/discord-community-server', label: 'How Discord Community server settings work' },
          ],
        },
        {
          h2: 'Which level fits your server size',
          body: 'Server size matters less than invite exposure. A 200-member server listed on public directories faces more automated joins than a 2,000-member private guild',
          table: {
            caption: 'Recommended Discord verification level by server exposure',
            headers: ['Server profile', 'Recommended level', 'Requirement', 'Impact on real newcomers'],
            rows: [
              ['Private friends or team server', 'None or Low', 'Open or verified email', 'Zero friction on join'],
              ['Small community (under 300 members)', 'Medium', 'Email + account > 5 min', 'Unnoticed by existing Discord users'],
              ['Public server, Disboard listing or creator hub', 'Medium or High', '+ 10 min on server for High', 'Gives newcomers time to read rules first'],
              ['Frequent raid or scam target', 'High + captcha', '10 min wait + human challenge', 'Slows floods without demanding a phone'],
              ['Active raid lockdown', 'Highest (temporary)', 'Verified phone number', 'Blocks legitimate members without a phone'],
            ],
          },
        },
        {
          h2: 'Two settings that bypass the gate',
          body: 'Admins often turn verification up to High and still get hit in the first second of a raid. Discord has two built-in overrides that catch people off guard',
          points: [
            'Any role bypasses verification: as soon as a bot autorole, onboarding rule, or moderator gives a newcomer even one basic role, Discord skips the 5-minute, 10-minute, and phone checks',
            'A verified phone skips lower timers: accounts with a verified phone number can message right away even when your server is set to High',
            'Aged and stolen accounts pass every tier: sleeper accounts created months ago and phished user accounts clear Medium and High immediately',
          ],
          links: [
            { href: '/en/blog/discord-autorole', label: 'Set up autoroles without weakening security' },
          ],
        },
        {
          h2: 'Pairing native checks with a captcha',
          body: 'Native verification inspects account metadata, not whether a human is behind the keyboard. Layering Kotbo adds an active check without forcing members to hand Discord a phone number',
          steps: [
            { title: 'Keep Medium as your baseline', body: 'Stop unverified email accounts and brand-new throwaways before a bot even triggers' },
            { title: 'Grant member roles after verification', body: 'Move your autorole behind the rules button or captcha pass instead of giving it on raw join' },
            { title: 'Turn on Kotbo captcha', body: 'Run /protection captcha enable with a verification channel and an unverified role so newcomers copy a distorted code (or use voice fallback) to access chat' },
            { title: 'Watch for returning banned users', body: 'Kotbo’s Suspicious accounts page compares account age, invite usage, and profile signals on arrival' },
          ],
        },
        {
          h2: 'Dynamic levels with Shield and /audit',
          body: 'Raising verification by hand during a raid takes extra clicks, and admins often forget to lower it afterward. Kotbo ties Discord’s verification setting to two built-in tools',
          commands: [
            { name: '/audit', body: 'Scans server settings and flags None or Low verification as critical. In the dashboard Security audit page, one click upgrades the server to Medium' },
            { name: '/shield set', body: 'Moves the server from level 5 (All good, Medium verification) down to level 1 (Disaster). Level 4 raises verification to High if no captcha is configured, and levels 3 to 1 raise it to Highest. Returning to 5 restores whatever level you had before the alert' },
            { name: '/shield panel', body: 'Posts an interactive Shield button panel in a staff-only channel so moderators can tighten or relax defenses in one click' },
          ],
          links: [
            { href: '/en/blog/discord-verification-captcha-bot', label: 'Set up captcha verification on Discord' },
          ],
        },
      ],
      faq: [
        {
          q: 'What verification level should I use on Discord?',
          a: 'Medium works best for most public servers because it requires a verified email and an account older than 5 minutes without bothering genuine users. Switch to High during spam waves and keep Highest for active attacks',
        },
        {
          q: 'Why can new members talk before 10 minutes on High verification?',
          a: 'Two reasons: either their Discord account already has a verified phone number (which overrides wait timers), or an autorole or Onboarding step gave them a role on join. Any role exempts a member from verification levels',
        },
        {
          q: 'Should I keep Discord verification on Highest all the time?',
          a: 'Usually no. Many desktop users and privacy-conscious members do not attach a phone number to Discord, so permanent Highest verification sharply reduces newcomer chat',
        },
        {
          q: 'Does Discord verification stop raids?',
          a: 'It stops freshly generated throwaway accounts, not raids carried out with older sleeper accounts or compromised user tokens. You still need join-rate anti-raid protection on public servers',
        },
        {
          q: 'Can a Community server use None verification?',
          a: 'No. Once you enable Discord Community mode, Discord requires at least Low verification (a verified email address)',
        },
      ],
    },
  },
};
