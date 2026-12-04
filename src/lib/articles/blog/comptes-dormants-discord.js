/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'comptes-dormants-discord', en: 'sleeper-accounts-discord' },
  date: '2027-01-28',
  author: 'Kotbo',
  modules: ['raid_protection', 'double_accounts'],
  series: 'alts',
  text: {
    fr: {
      title: 'Comptes dormants Discord : repérer les raids différés',
      h1: 'Comptes dormants sur Discord : comment repérer et bloquer un raid différé',
      description:
        'Comptes créés des mois avant un raid Discord : pourquoi l’âge du compte ne suffit plus, quels signaux surveiller et comment régler l’anti-raid Kotbo.',
      lead: 'Bloquer les comptes créés depuis moins de sept jours arrête les petits trolls, pas un raid préparé à l’avance. Les comptes dormants sont créés ou achetés par lots des mois avant l’attaque, parfois glissés sur ton serveur des semaines plus tôt sans jamais parler. Quand ils se réveillent ensemble, un simple filtre d’ancienneté ne voit rien. Voici les signaux qui les trahissent et comment configurer ta défense',
      tldr: 'Les comptes dormants contournent les filtres d’âge parce qu’ils ont plusieurs mois d’ancienneté avant de raider. Pour les arrêter, combine une détection de vagues d’arrivées sans condition d’âge, un salon piège et des signaux de création groupée, d’IDs séquentiels et de lignage d’invitations dans Kotbo.',
      sections: [
        {
          h2: 'Pourquoi les comptes dormants passent',
          body: 'Un filtre d’ancienneté classique part du principe qu’un compte vieux de six mois appartient à un humain normal. Les réseaux de raid s’appuient précisément sur cette confiance',
          items: [
            { title: 'Dormants externes', body: 'Des dizaines de comptes créés le même jour mois après mois, laissés au repos, puis envoyés en une seule vague pour passer sous les seuils de 7 ou 30 jours' },
            { title: 'Dormants internes', body: 'Des comptes qui rejoignent discrètement un par un, valident le règlement ou le captcha, restent muets pendant des semaines, puis postent tous le même lien d’arnaque le même soir' },
          ],
        },
        {
          h2: 'Ce que Discord bloque, et ce qu’il rate',
          body: 'Les outils natifs de Discord restent utiles au moment où les messages partent, mais ils n’ont aucune visibilité sur l’âge réel d’un réseau de comptes',
          points: [
            'Le niveau de vérification maximal exige un téléphone vérifié, ce qui freine la création en masse, mais n’empêche pas des comptes âgés et déjà préparés d’entrer sur un niveau Moyen ou Élevé (5 ou 10 minutes)',
            'L’AutoMod natif bloque les mentions en masse et certains mots ou liens une fois le raid commencé, pas avant',
            'La pause des invitations et des MP de Discord s’arrête au bout de 24 heures si personne ne la relance',
            'Discord ne compare pas les dates de création entre membres et ne remonte pas la chaîne de parrainage d’une invitation',
          ],
          links: [
            { href: '/blog/verifier-age-compte-discord', label: 'Comment lire l’âge exact d’un compte Discord' },
            { href: '/blog/proteger-serveur-discord-raid', label: 'Régler l’anti-raid et le mode raid de base' },
          ],
        },
        {
          h2: 'Cinq signaux pour repérer un raid différé',
          body: 'Même vieux de six mois, des comptes dormants sortis du même lot laissent des traces identiques dans les métadonnées et sur les invitations',
          table: {
            caption: 'Signaux qui trahissent les comptes dormants lors d’un raid différé',
            headers: ['Signal', 'Ce que tu vois', 'Ce que Kotbo regarde'],
            rows: [
              ['Création groupée', 'Plusieurs arrivants ont la même date et heure de création à quelques minutes près', 'Signal creation_proximity (±15 min) et IDs séquentiels'],
              ['Vague d’arrivées âgées', '15 comptes de 6 mois arrivent en 45 secondes', '/protection antiraid compte le débit sans exiger un compte jeune'],
              ['Même porte d’entrée', 'Des dormants entrent par la même invitation ou par un membre suspect', 'Lignage des invitations et signaux invite_link / same_inviter_multiple'],
              ['Profils vides et muets', 'Aucun avatar, zéro message pendant des semaines', 'Score alourdi sur les comptes peu actifs (low_activity_pair)'],
              ['Déclenchement coordonné', 'Premier message identique ou posté dans un salon interdit', 'Salon piège (honeypot), filtre anti-scam et Kotbo Vision'],
            ],
          },
        },
        {
          h2: 'Régler l’anti-raid Kotbo sans compter sur l’âge',
          body: 'Le filtre d’ancienneté dans Protection › Anti-raid reste utile contre les comptes jetables créés le jour même, mais ce sont quatre autres réglages qui arrêtent les comptes dormants',
          steps: [
            { title: 'Active la détection de vagues', body: 'Lance /protection antiraid activer (10 arrivées en 60 secondes par défaut) avec l’action LOCK ou CAPTCHA et un salon d’alerte. Des comptes vieux d’un an déclenchent aussi le mode raid s’ils arrivent groupés' },
            { title: 'Pose un salon piège', body: 'Crée un salon piège depuis la page Salons du dashboard : un humain lit l’avertissement de ne pas écrire, tandis qu’un script de spam qui se réveille tire dedans et se fait sanctionner aussitôt avec transcription' },
            { title: 'Garde les niveaux Shield prêts', body: 'Publie le panneau Shield (/shield panneau) dans un salon staff. En cas de réveil coordonné de dormants internes, Shield niveau 2 gèle le captcha (ou passe en mode raid sans captcha) et niveau 1 verrouille l’écriture pour @everyone en un clic' },
            { title: 'Allume le filtre anti-scam', body: 'Avec /protection scam activer, Kotbo supprime les liens de phishing et analyse les images d’arnaque connues dès qu’un compte dormant commence à spammer' },
          ],
        },
        {
          h2: 'Remonter le réseau dans Comptes suspects et le lignage',
          body: 'Quand un raid différé vient de comptes déjà entrés ou arrivés au compte-gouttes, l’urgence est de trouver tous les autres avant qu’ils ne passent à l’action',
          items: [
            { title: 'Création simultanée et IDs proches', body: 'La page Comptes suspects repère automatiquement deux membres dont les comptes ont été créés à moins de 15 minutes d’intervalle, même si ça date de huit mois, ainsi que les IDs Discord séquentiels' },
            { title: 'Lignage des invitations', body: 'Dans Protection › Anti-raid, entre l’ID d’un raideur : Kotbo trace qui l’a invité et tous les comptes entrés par sa branche jusqu’à 8 niveaux de profondeur' },
            { title: 'Mise en quarantaine groupée', body: 'Le lignage affiche d’abord un aperçu du nombre de membres touchés avant de mettre toute la branche en quarantaine ou de laisser le staff trancher' },
          ],
          links: [
            { href: '/blog/detecter-doubles-comptes-discord', label: 'Lire comment fonctionne la détection de doubles comptes' },
          ],
        },
      ],
      faq: [
        { q: 'Qu’est-ce qu’un compte dormant sur Discord ?', a: 'C’est un compte créé des semaines ou des mois à l’avance et laissé inactif, pour éviter les filtres anti-comptes récents avant de servir dans un raid ou une vague de spam' },
        { q: 'Un filtre d’âge minimum de 30 jours bloque-t-il les comptes dormants ?', a: 'Non. Il bloque uniquement les comptes jetables créés récemment. Les comptes dormants dépassent volontairement ce seuil, d’où la nécessité de surveiller le débit d’arrivées, la proximité de création et le lignage d’invitations' },
        { q: 'Comment savoir si plusieurs comptes anciens ont été créés ensemble ?', a: 'Leurs identifiants Discord (ID) sont très proches dans le temps. Kotbo compare automatiquement les dates de création à 15 minutes près et les IDs séquentiels sur la page Comptes suspects' },
        { q: 'Que faire si des comptes dormants sont déjà présents sur mon serveur sans parler ?', a: 'Ne bannis pas à l’aveugle sur la seule inactivité. Vérifie leur lignage d’invitation autour d’un compte déjà sanctionné, garde un salon piège et le filtre anti-scam actifs, et utilise Shield niveau 1 ou 2 dès qu’ils commencent à poster' },
      ],
    },
    en: {
      title: 'Sleeper Accounts on Discord: Spot Delayed Raids',
      h1: 'Sleeper accounts on Discord: how to spot and stop a delayed raid',
      description:
        'Accounts created months before a Discord raid: why account-age filters miss sleeper raids, which clues give them away, and how to set up Kotbo.',
      lead: 'Blocking accounts younger than seven days stops lazy throwaways, not a raid planned ahead of time. Sleeper accounts are registered or bought in batches months before an attack, and some join quietly weeks early and sit silent until the signal drops. When they wake up together, an age gate lets every single one walk right past. Here is how to catch them',
      tldr: 'Sleeper accounts slip past account-age filters because they sit idle for months before raiding. Stop them by pairing velocity-based anti-raid detection (which ignores account age), a honeypot channel, and Kotbo’s batch-creation, sequential-ID, and invite-lineage checks.',
      sections: [
        {
          h2: 'Why sleeper accounts bypass age checks',
          body: 'Standard age filters assume a six-month-old account belongs to a regular user. Organized raiders build their inventory around that assumption',
          items: [
            { title: 'External sleeper batches', body: 'Dozens of accounts created on the same day months ago, left dormant, then sent in a single wave so they pass 7-day or 30-day minimum age rules' },
            { title: 'Silent in-server lurkers', body: 'Accounts that trickle in quietly, pass your captcha or rules button, stay silent for weeks, and wake up at the same minute to spam phishing links or DM members' },
          ],
        },
        {
          h2: 'What Discord stops and what gets through',
          body: 'Discord’s built-in tools help once spam starts flying, but they have no memory of how accounts were created or brought in',
          points: [
            'Discord’s highest verification level requires a verified phone, which raises the cost of farming accounts, yet Medium and High levels only check 5 or 10 minutes',
            'Native AutoMod catches mass mentions, keywords, and blocked links after messages are sent, not before the wave hits',
            'Discord’s manual invite and DM pause expires after 24 hours unless renewed',
            'Discord never flags members whose accounts were created minutes apart months earlier, and does not map invite trees',
          ],
          links: [
            { href: '/en/blog/check-discord-account-age', label: 'How to check a Discord account’s exact age' },
            { href: '/en/blog/discord-anti-raid-bot', label: 'Set up anti-raid and raid mode basics' },
          ],
        },
        {
          h2: 'Five signals of a delayed sleeper raid',
          body: 'Even after sitting idle for months, accounts from the same batch leave matching footprints in their creation timestamps and invite path',
          table: {
            caption: 'Signals that expose sleeper accounts before or during a delayed raid',
            headers: ['Signal', 'What it looks like', 'What Kotbo checks'],
            rows: [
              ['Batch creation', 'Several members share nearly identical creation timestamps', 'Creation proximity (±15 min) and sequential Discord IDs'],
              ['Aged join wave', '15 six-month-old accounts join in 45 seconds', 'Anti-raid join velocity ignores account age completely'],
              ['Shared invite path', 'Sleepers came from the same invite or tainted sponsor', 'Invite lineage tree and invite_link / same_inviter_multiple signals'],
              ['Empty silent profiles', 'Default avatars and zero messages for weeks', 'Higher suspicion weight on low-activity pairs'],
              ['Coordinated wake-up', 'Identical first scam link or posting in a trap channel', 'Honeypot channel, scam link filter, and Kotbo Vision'],
            ],
          },
        },
        {
          h2: 'Tuning Kotbo beyond account age',
          body: 'The minimum account age filter under Security › Anti-raid still clears out brand-new throwaways, while four other controls catch aged sleeper raids',
          steps: [
            { title: 'Enable join-wave detection', body: 'Run /protection antiraid enable (10 joins in 60 seconds by default) with LOCK or CAPTCHA and an alert channel. Year-old accounts still trigger raid mode if they arrive in a burst' },
            { title: 'Set up a honeypot channel', body: 'Enable a honeypot on the dashboard’s Channels page: real humans read the warning not to post, while waking spam scripts hit it first and get logged and sanctioned automatically' },
            { title: 'Keep Shield ready for staff', body: 'Post the Shield panel (/shield panel) in a staff channel. If silent lurkers start spamming together, Shield level 2 freezes captcha joins (or triggers raid mode without captcha) and level 1 locks @everyone writing in one click' },
            { title: 'Turn on the scam filter', body: 'With /protection scam enable, Kotbo deletes known phishing domains and scam images as soon as sleeper accounts activate' },
          ],
        },
        {
          h2: 'Tracing the whole branch with Suspect accounts',
          body: 'When a sleeper raid trickled in over weeks, catching one account should expose the rest of the batch before they act',
          items: [
            { title: 'Same-minute creation and sequential IDs', body: 'Suspicious accounts flags pairs created within 15 minutes of each other even if those accounts are months old, along with sequential Discord snowflake IDs' },
            { title: 'Invite lineage up to 8 hops', body: 'Under Security › Anti-raid, enter a known raider’s user ID to trace who invited them and everyone else who joined through their branch' },
            { title: 'Preview before quarantining', body: 'Kotbo shows how many accounts sit in that branch first, letting staff quarantine the cluster or review each case without blind mass bans' },
          ],
          links: [
            { href: '/en/blog/detect-discord-alt-accounts', label: 'How Kotbo’s alt account detection works' },
          ],
        },
      ],
      faq: [
        { q: 'What is a sleeper account on Discord?', a: 'It is an account created weeks or months ahead of time and kept inactive so it passes new-account filters before being used in a raid, scam wave, or vote manipulation' },
        { q: 'Does a 30-day minimum account age stop sleeper accounts?', a: 'No. Account-age guards only block newly created throwaways. Raiders age sleeper accounts past those thresholds on purpose, so you need join-rate anti-raid, creation-time clustering, and invite lineage' },
        { q: 'How can I tell if old Discord accounts were made in the same batch?', a: 'Their account creation timestamps and numeric Discord IDs sit close together. Kotbo checks both creation proximity within 15 minutes and sequential IDs under Suspicious accounts' },
        { q: 'Should I ban silent members just in case they are sleepers?', a: 'No, plenty of real members lurk and never chat. Instead, trace the invite branch of any raider you catch, keep a honeypot channel and scam filter running, and lock channels quickly with Shield if a wave starts' },
      ],
    },
  },
};
