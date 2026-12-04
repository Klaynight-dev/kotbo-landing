/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'double-compte-vpn-detection-discord', en: 'alt-detection-vpn-discord' },
  date: '2027-01-18',
  author: 'Kotbo',
  modules: ['double_accounts'],
  series: 'alts',
  text: {
    fr: {
      title: 'Détection d’alts Discord et VPN : ce qu’un bot voit vraiment',
      h1: 'Double compte, VPN et vie privée : ce qu’un bot Discord voit vraiment (et ce qu’il ne voit pas)',
      description:
        'Un bot Discord détecte-t-il un VPN ou une adresse IP ? Ce que Discord partage aux bots, le rôle des liens de vérification, et les réglages de vie privée Kotbo.',
      lead: 'Beaucoup de membres pensent qu’un bot Discord lit leur adresse IP dès qu’ils rejoignent un serveur, et beaucoup d’admins pensent qu’un VPN rend toute détection impossible. Les deux idées sont fausses : tout dépend des données réellement accessibles côté Discord et côté lien de vérification',
      tldr: 'Sur Discord seul, aucun bot ne voit ton adresse IP ni si tu utilises un VPN. Un bot ne peut lire une IP ou une empreinte de navigateur que si le membre ouvre un lien de vérification web externe, et même avec un VPN, les signaux d’invitation, de style d’écriture et de vocal restent actifs ; dans Kotbo, IP, empreinte et journalisation restent désactivables',
      sections: [
        {
          h2: 'Ce qu’un bot voit sans lien externe',
          body: 'Un bot connecté à l’API Discord ne reçoit que les événements du serveur : identifiant du compte, pseudo, avatar, date de création, code d’invitation utilisé, messages envoyés et entrées ou sorties en salon vocal. Discord ne transmet jamais l’adresse IP, le fournisseur d’accès ni l’appareil du membre aux bots. Qu’un utilisateur soit sous VPN, en 4G ou sur sa box ne change donc strictement rien à ces signaux internes',
        },
        {
          h2: 'Ce qui change avec un lien de vérification',
          body: 'Pour comparer des adresses IP ou des appareils, un bot doit passer par une page web hors de Discord (connexion Discord OAuth2). Quand un membre clique sur ce lien de vérification, le navigateur ouvre une page web classique : c’est là que le serveur web reçoit l’adresse IP publique de la requête et les caractéristiques techniques envoyées par le navigateur',
          table: {
            caption: 'Données accessibles à un bot Discord selon le mode de vérification et l’usage d’un VPN',
            headers: ['Donnée ou signal', 'Bot Discord seul', 'Lien OAuth sans VPN', 'Lien OAuth avec VPN'],
            rows: [
              ['Adresse IP exacte et sous-réseau', 'Jamais visible', 'Visible si enregistrement activé', 'IP du serveur VPN (masque l’IP réelle)'],
              ['Empreinte navigateur / appareil', 'Jamais visible', 'Visible (navigateur, fuseau, écran)', 'Toujours visible (sauf navigation privée stricte)'],
              ['Comptes tiers (Steam, Spotify…)', 'Seulement si publics sur le profil', 'Visibles au niveau Haut', 'Toujours visibles'],
              ['Invitations, profil, horaire, vocal', 'Visibles sur le serveur', 'Visibles sur le serveur', 'Visibles sur le serveur'],
              ['Style d’écriture (si logs actifs)', 'Visible sur le serveur', 'Visible sur le serveur', 'Visible sur le serveur'],
            ],
          },
        },
        {
          h2: 'Ce que voit la détection avec un VPN',
          body: 'Un VPN remplace l’adresse IP du foyer par celle d’un serveur tiers, ce qui crée deux effets opposés. D’un côté, l’IP réelle du membre banni n’apparaît plus : un contrôle basé uniquement sur l’IP échoue. De l’autre, deux inconnus qui utilisent le même nœud de sortie d’un VPN populaire peuvent présenter la même adresse IP et déclencher un faux positif. Kotbo ne bloque pas les VPN par liste noire : il croise plusieurs familles de signaux indépendantes pour qu’une IP seule ne fasse jamais condamner quelqu’un',
          points: [
            'L’empreinte d’appareil (type de navigateur, plateforme, fuseau horaire, langue, définition d’écran) reste souvent identique même derrière un VPN',
            'Les connexions Discord liées (Steam, Spotify, Twitch) suivent le compte quand la vérification est réglée sur le niveau Haut',
            'Les signaux internes au serveur restent intacts : alternance vocale sans chevauchement, style d’écriture, horaires de présence et code d’invitation',
            'Si le membre se connecte avec un autre compte Discord sur le lien OAuth, la discordance entre le compte attendu et le compte authentifié alerte immédiatement le staff',
          ],
          links: [
            { href: '/blog/verification-captcha-discord', label: 'Configurer le captcha et la vérification d’identité Kotbo' },
          ],
        },
        {
          h2: 'Les réglages de vie privée dans Kotbo',
          body: 'Collecter moins de données réduit les frictions avec ta communauté tout en gardant une modération efficace. Kotbo sépare clairement la détection sur le serveur et la vérification par lien, et laisse chaque serveur régler le curseur selon ses besoins',
          items: [
            {
              title: 'Couper l’IP et l’empreinte séparément',
              body: 'Dans Comptes suspects > Vérification, l’enregistrement de l’adresse IP et celui de l’empreinte d’appareil ont chacun leur interrupteur',
            },
            {
              title: 'Choisir le niveau de lecture OAuth',
              body: 'Le niveau Bas lit uniquement l’identité Discord ; Moyen ajoute l’e-mail ; Haut ajoute les comptes connectés et la liste des serveurs',
            },
            {
              title: 'Journalisation des messages en option',
              body: 'L’analyse du style d’écriture s’appuie sur la journalisation des messages, activée volontairement avec la durée de rétention que tu choisis',
            },
            {
              title: 'Pas de bannissement automatique',
              body: 'Sur discordance OAuth ou alerte de détection, Kotbo ne lie ni ne bannit automatiquement par défaut : un modérateur vérifie et tranche',
            },
          ],
          links: [
            { href: '/blog/choisir-bot-detection-doubles-comptes-discord', label: 'Les 6 critères pour choisir un détecteur d’alts respectueux' },
          ],
        },
        {
          h2: 'Droits des membres et transparence',
          body: 'Préviens toujours tes membres dans ton règlement des données utilisées pour protéger le serveur. Dans Kotbo, chaque utilisateur dispose aussi de commandes directes pour savoir ce qui est conservé et limiter le suivi de présence',
          commands: [
            { name: '/privacy', body: 'Affiche en message éphémère (même en MP) les données conservées par Kotbo, le lien vers la politique de rétention et l’adresse pour demander leur suppression' },
            { name: '/opt-out presence', body: 'Retire le membre du suivi d’activité de présence sur le serveur, de façon réversible à tout moment' },
            { name: '/request-verification membre:@membre', body: 'Envoie le lien de vérification OAuth à un membre ciblé (et le place en timeout jusqu’à validation) au lieu de l’imposer à tout le serveur' },
          ],
          links: [
            { href: '/blog/comment-reconnaitre-double-compte-discord', label: 'Les signes d’un double compte visibles sans vérification web' },
          ],
        },
      ],
      faq: [
        {
          q: 'Un bot Discord peut-il voir mon IP ou détecter mon VPN ?',
          a: 'Pas depuis Discord lui-même : Discord ne partage jamais ton adresse IP aux bots. Un bot ne peut voir une IP que si tu ouvres un lien web externe (comme une page de vérification OAuth)',
        },
        {
          q: 'Un VPN empêche-t-il un bot de repérer un double compte ?',
          a: 'Un VPN masque ton IP réelle sur une page web, mais il ne cache ni les signaux du serveur (invitations, horaires, alternance vocale, style des messages) ni l’empreinte du navigateur ou les comptes liés comme Steam et Spotify',
        },
        {
          q: 'Deux utilisateurs du même VPN peuvent-ils être pris pour des alts ?',
          a: 'Oui, si un bot se fie uniquement à l’adresse IP. C’est pour éviter ce faux positif que Kotbo combine plusieurs familles de signaux et laisse toujours un modérateur valider avant toute sanction',
        },
        {
          q: 'Peut-on utiliser Kotbo sans enregistrer les adresses IP des membres ?',
          a: 'Oui. L’enregistrement de l’IP et de l’empreinte d’appareil se désactivent séparément dans les réglages de vérification, et la détection par signaux serveur fonctionne sans lien web',
        },
      ],
    },
    en: {
      title: 'Discord Alt Detection & VPNs: What Bots Actually See',
      h1: 'Alt detection, VPNs and privacy on Discord: what a bot can and cannot see',
      description:
        'Can a Discord bot see your IP address or detect a VPN? Learn what Discord exposes to bots, how OAuth verification links work and Kotbo’s privacy controls.',
      lead: 'Many Discord users assume bots see their IP address the second they join a server, while many admins worry a VPN defeats every alt check. Both assumptions miss how Discord and verification links actually work',
      tldr: 'Inside Discord itself, no bot can read your IP address or tell whether you run a VPN. A bot only sees an IP or browser fingerprint if a member opens an external web verification link, and even behind a VPN, invite paths, writing style and voice handoffs still give alts away; Kotbo lets you turn IP logging, device fingerprints and message logging off independently',
      sections: [
        {
          h2: 'What a bot sees without an external link',
          body: 'A bot connected to Discord’s API only receives server events: user ID, username, avatar, account creation date, invite used, messages posted and voice channel joins or leaves. Discord never sends a member’s IP address, internet provider or hardware details to bots. Whether someone uses a VPN, mobile hotspot or home fiber makes zero difference to any signal gathered inside Discord',
        },
        {
          h2: 'What changes with a verification link',
          body: 'To compare IP addresses or browser signatures, a bot has to send the member to an external web page (usually via Discord OAuth2 sign-in). When the member opens that link in a browser, the web server receives the connection’s public IP address and standard browser metadata',
          table: {
            caption: 'Signals available to a Discord bot by verification method and VPN usage',
            headers: ['Signal or data', 'Discord bot alone', 'OAuth link without VPN', 'OAuth link with VPN'],
            rows: [
              ['IP address & subnet', 'Never visible', 'Visible if IP saving is on', 'Shows VPN exit IP instead of home IP'],
              ['Browser / device fingerprint', 'Never visible', 'Visible (user agent, timezone, screen)', 'Still visible unless hardened browser is used'],
              ['Connected accounts (Steam, Spotify)', 'Only if public on profile', 'Visible at High level', 'Still visible'],
              ['Invites, profile, hours, voice', 'Visible on server', 'Visible on server', 'Visible on server'],
              ['Writing style (if logging is on)', 'Visible on server', 'Visible on server', 'Visible on server'],
            ],
          },
        },
        {
          h2: 'How a VPN affects alt detection',
          body: 'A VPN swaps a member’s home IP for a shared relay address, which cuts both ways. On one hand, a banned user’s real IP no longer matches; any detector relying only on IP addresses misses them. On the other hand, two strangers using the same popular VPN exit server share an IP and look identical to a naive check. Kotbo does not block VPNs via blacklists: it weighs multiple independent signal families so an IP match alone never locks anyone out',
          points: [
            'Device signals (browser platform, timezone, language, screen settings) often stay unchanged even behind a VPN',
            'Linked third-party accounts (Steam, Spotify, Twitch) follow the Discord profile when verification is set to High',
            'In-server signals keep working unaffected: non-overlapping voice channel swaps, writing stylometry, active hours and invite origin',
            'If someone signs into the verification link with a different Discord account than expected, staff are alerted right away without auto-linking',
          ],
          links: [
            { href: '/en/blog/discord-verification-captcha-bot', label: 'How to set up captcha and identity verification in Kotbo' },
          ],
        },
        {
          h2: 'Privacy controls built into Kotbo',
          body: 'Collecting less data keeps member trust intact without blinding your moderation team. Kotbo separates server-side detection from web link verification and puts clear toggles on every sensitive signal',
          items: [
            {
              title: 'Toggle IP and device storage separately',
              body: 'In Suspicious accounts > Verification, saving IP addresses and saving device fingerprints each have their own on/off switch',
            },
            {
              title: 'Pick the OAuth verification scope',
              body: 'Low reads only the Discord identity; Medium adds the email address; High adds connected accounts and server list',
            },
            {
              title: 'Opt-in message logging',
              body: 'Behavioral writing analysis relies on message logging, which you turn on deliberately with your own retention window',
            },
            {
              title: 'Human review before banning',
              body: 'Kotbo never auto-bans on an alt score or OAuth mismatch: moderators review the evidence and confirm or reject',
            },
          ],
          links: [
            { href: '/en/blog/discord-alt-detector-bot', label: 'Six criteria to pick a privacy-respecting alt detector' },
          ],
        },
        {
          h2: 'Member rights and transparency',
          body: 'Always state in your server rules which signals your moderation tools inspect. Kotbo also gives every member slash commands to check stored data and opt out of presence tracking',
          commands: [
            { name: '/privacy', body: 'Shows an ephemeral summary (even in DMs) of what Kotbo stores, a link to retention details and how to request deletion' },
            { name: '/opt-out presence', body: 'Opts the member out of server presence tracking, reversible at any time' },
            { name: '/request-verification', body: 'Sends an OAuth link check to one flagged member (putting them in timeout until verified, with an optional reason) instead of gating every newcomer' },
          ],
          links: [
            { href: '/en/blog/how-to-tell-if-someone-is-an-alt-discord', label: 'Signs of an alt account you can spot without web verification' },
          ],
        },
      ],
      faq: [
        {
          q: 'Can a Discord bot see my IP address or know if I use a VPN?',
          a: 'Not through Discord itself: Discord never shares user IP addresses with bots. A bot can only see an IP if you open an external web link such as an OAuth verification page',
        },
        {
          q: 'Does a VPN stop Discord alt detection bots?',
          a: 'A VPN hides your home IP on external verification links, though it does not hide browser fingerprints, linked Steam or Spotify accounts, invite tracking, voice handoffs or writing style',
        },
        {
          q: 'Can two strangers on the same VPN get flagged as alts?',
          a: 'Yes, if a tool trusts IP matches blindly. That is why Kotbo combines multiple independent signal families and requires a human moderator to confirm before sanctioning',
        },
        {
          q: 'Can I run Kotbo without saving member IP addresses?',
          a: 'Yes. IP storage and device fingerprint storage can both be switched off in verification settings, and server-side alt detection works without any external link',
        },
      ],
    },
  },
};
