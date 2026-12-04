/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'faux-staff-discord-arnaque', en: 'fake-discord-staff-scam' },
  date: '2027-01-29',
  author: 'Kotbo',
  modules: ['automod', 'raid_protection'],
  series: 'security',
  text: {
    fr: {
      title: 'Faux modérateur Discord : déjouer l’arnaque au signalement',
      h1: 'Arnaque au faux staff Discord (« je t’ai signalé par erreur ») : signes et prévention',
      description:
        'Reconnaître l’arnaque au faux modérateur Discord (« je t’ai signalé par erreur »), vérifier le vrai badge Discord Staff et protéger ton serveur.',
      lead: 'Un contact t’écrit en panique : il t’aurait signalé à Discord par erreur pour fraude ou achats illégaux, et ton compte va être supprimé si tu ne contactes pas tout de suite un modérateur en MP. Ce scénario est une arnaque bien rodée pour voler ton adresse e-mail, ton compte ou ton argent',
      tldr: 'Discord n’envoie jamais un employé en message privé pour gérer un faux signalement, et ne demande jamais de contacter un modérateur en MP pour annuler un ban. Vérifie toujours Paramètres › Mon compte › État du compte. Sur ton serveur, active les signalements /report, bloque les MP en cas de vague avec /protection dmlock et épingle un rappel clair pour tes membres',
      sections: [
        {
          h2: 'Comment se déroule cette arnaque',
          body: 'Le piège mise sur la peur de perdre un compte ancien et sur l’urgence. Le premier message arrive très souvent depuis le compte déjà piraté d’un vrai ami ou d’un membre d’un serveur commun',
          steps: [
            {
              title: 'L’alerte de faux signalement',
              body: 'L’interlocuteur affirme avoir signalé ton compte à la place d’un autre, puis envoie une fausse capture d’écran d’un ticket ou d’un mail Discord annonçant un ban imminent',
            },
            {
              title: 'Le renvoi vers un « membre du staff »',
              body: 'Il te donne le pseudo d’un prétendu modérateur officiel Discord (souvent avec des mots comme Support, Trust & Safety ou Moderator) à ajouter en ami et à contacter vite',
            },
            {
              title: 'La fausse procédure de vérification',
              body: 'Le faux staff demande de changer ton adresse e-mail vers une adresse temporaire qu’il fournit, de scanner un QR code, ou parfois de payer une caution remboursable pour « débloquer » le dossier',
            },
            {
              title: 'La prise de contrôle du compte',
              body: 'Dès que l’e-mail est changé ou le QR code scanné, le vrai propriétaire perd l’accès et son compte sert à relancer le même script auprès de ses contacts',
            },
          ],
          links: [
            { href: '/blog/arnaque-qr-code-discord', label: 'Comprendre l’arnaque au QR code Discord' },
          ],
        },
        {
          h2: 'Vrai staff Discord vs faux modérateur',
          body: 'Il est facile de trancher en dix secondes si tu connais les règles officielles de communication de Discord',
          table: {
            caption: 'Comparaison entre une vraie notification Discord et un faux modérateur',
            headers: ['Indice', 'Vrai Discord', 'Faux modérateur (arnaque)'],
            rows: [
              ['Canal utilisé', 'Message système officiel (badge SYSTEM) non cliquable pour répondre, ou e-mail officiel', 'MP classique après une demande d’ami'],
              ['Profil', 'Badge officiel Discord Staff intégré au profil (impossible à copier)', 'Badge de serveur ou texte « Staff » dans la bio ou le pseudo'],
              ['Action demandée', 'Consultation de Paramètres › Mon compte › État du compte', 'Changer d’e-mail, scanner un QR code, partager l’écran ou payer'],
              ['Délai', 'L’état du compte reste visible dans tes réglages sans menace minute par minute', 'Urgence artificielle : « ton compte sera supprimé dans 30 minutes »'],
            ],
          },
        },
        {
          h2: 'Comment réagir si tu reçois ce message',
          body: 'Ne te laisse pas impressionner par la fausse capture d’écran ni par le pseudo du soi-disant ami',
          points: [
            'Ouvre Paramètres utilisateur › Mon compte › État du compte : si Discord a vraiment relevé une infraction, elle s’affiche ici',
            'Ne modifie jamais l’adresse e-mail de ton compte, ne scanne aucun QR code et n’ajoute pas le pseudo indiqué',
            'Signale le message directement à Discord (clic droit › Signaler un message) et bloque le faux compte staff',
            'Si le message venait d’un vrai ami, préviens-le par un autre moyen (SMS, téléphone, autre réseau) : son compte Discord a probablement été volé',
          ],
          links: [
            { href: '/blog/token-grabber-discord', label: 'Que faire dans les 5 premières minutes après un vol de compte' },
          ],
        },
        {
          h2: 'Prévenir la vague sur ton serveur',
          body: 'Comme ces escrocs recrutent leurs cibles dans la liste des membres de serveurs publics, un admin peut couper l’herbe sous le pied à la campagne. Commence par les outils natifs de Discord : encourage les membres à décocher Messages privés dans les paramètres de confidentialité du serveur et active la pause des MP en cas d’incident. Kotbo complète ces réglages',
          commands: [
            {
              name: '/protection reports activer',
              body: 'Ouvre la commande /report et le clic droit « Signaler ce message » pour que tes membres remontent tout MP suspect reçu depuis le serveur vers un salon staff',
            },
            {
              name: '/protection dmlock on',
              body: 'Bloque les MP entre membres issus du serveur au-delà de la limite native de 24 heures de Discord pendant une vague d’usurpation',
            },
            {
              name: '/protection scam activer',
              body: 'Détecte les faux domaines de support et active Kotbo Vision (avec l’option Lecture du texte des images dans Protection › Anti-raid › Arnaques) si les fausses captures de tickets sont postées en salon',
            },
          ],
          links: [
            { href: '/blog/bloquer-arnaques-nitro-phishing-discord', label: 'Configurer le filtre anti-arnaque et Kotbo Vision' },
          ],
        },
        {
          h2: 'Message type à épingler dans le règlement',
          body: 'Beaucoup de membres tombent dans le panneau simplement parce qu’ils n’ont jamais vu ce scénario. Copie cet encart dans ton salon d’annonces ou d’accueil',
          points: [
            'Alerte arnaque « signalement par erreur » : si un ami ou un inconnu te dit qu’il t’a signalé à Discord par erreur et te demande d’écrire à un modérateur Discord en MP, c’est une arnaque',
            'Un vrai employé Discord ne gère jamais un signalement par MP après ajout en ami, et ne demande jamais de changer d’e-mail, de scanner un QR code ou d’envoyer de l’argent',
            'Vérifie toujours ton État du compte dans tes paramètres Discord, puis signale le compte concerné à l’équipe avec /report',
          ],
        },
      ],
      faq: [
        {
          q: 'Est-ce que le staff Discord contacte les utilisateurs en MP ?',
          a: 'Non. Les avertissements et sanctions officiels passent par un message système officiel (avec le badge SYSTEM, sans possibilité de réponse) et restent visibles dans Paramètres › Mon compte › État du compte',
        },
        {
          q: 'Comment savoir si un compte est vraiment membre du staff Discord ?',
          a: 'Clique sur son profil : un vrai employé porte le badge officiel Discord Staff attribué par la plateforme. Une image dans la bio, un tag de serveur ou un pseudo « Discord Support » n’a aucune valeur',
        },
        {
          q: 'Que faire si j’ai changé mon adresse e-mail pour le faux modérateur ?',
          a: 'Ouvre tout de suite un ticket officiel auprès du support Discord depuis le centre d’aide en fournissant l’adresse e-mail d’origine du compte, et sécurise ta boîte mail ainsi que tes paiements liés',
        },
        {
          q: 'Un ami proche m’a envoyé ce message, est-il complice ?',
          a: 'Presque jamais. Les escrocs utilisent les comptes volés des victimes précédentes pour gagner la confiance de leurs amis. Préviens-le sur un autre canal qu’il s’est fait pirater',
        },
      ],
    },
    en: {
      title: 'Fake Discord staff scam: spot the accidental report trap',
      h1: 'Fake Discord staff scam (“I accidentally reported you”): warning signs and prevention',
      description:
        'How the fake Discord moderator “I accidentally reported you” scam works, how to verify real Discord Staff badges and how to protect your server.',
      lead: 'Someone on your friends list messages you in a panic: they accidentally reported your Discord account for fraud or illegal purchases, and your account will be banned unless you message a specific Discord moderator right away. That entire story is a social-engineering trap built to steal your account or money',
      tldr: 'Real Discord staff never handle reports through normal DMs or ask you to add an employee as a friend. Always verify real warnings inside User Settings › My Account › Account Standing. On your server, turn on /report with /protection reports enable, pause server DMs during active waves with /protection dmlock on and pin a short warning for members',
      sections: [
        {
          h2: 'How the accidental report scam works',
          body: 'The script relies on panic and time pressure. Most victims receive the opening message from a real friend whose account was already compromised',
          steps: [
            {
              title: 'The fake report confession',
              body: 'The sender claims they reported your account by mistake instead of a scammer, attaching a doctored screenshot of a Discord ticket or email warning of an impending ban',
            },
            {
              title: 'The referral to “Discord Support”',
              body: 'They urge you to add and DM a specific username posing as an official Discord moderator or Trust & Safety agent to clear your name',
            },
            {
              title: 'The account takeover ask',
              body: 'The fake moderator demands that you temporarily swap your account email to a “verification” address they give you, scan a QR code or pay a refundable validation fee',
            },
            {
              title: 'Lockout and repeat',
              body: 'Once the email is changed or the QR code is scanned, the scammer locks the owner out and runs the same script on every friend and server in reach',
            },
          ],
          links: [
            { href: '/en/blog/discord-qr-code-scam', label: 'How the Discord QR code login scam works' },
          ],
        },
        {
          h2: 'Real Discord Staff vs fake moderators',
          body: 'Ten seconds of checking defeats the impersonation every time once you know how Discord actually sends moderation notices',
          table: {
            caption: 'Differences between official Discord notices and fake moderator scams',
            headers: ['Signal', 'Official Discord', 'Fake moderator scam'],
            rows: [
              ['Delivery channel', 'Official System Message (SYSTEM badge, cannot be replied to) or official email', 'Regular DM after a friend request'],
              ['Profile badge', 'Genuine Discord Staff badge granted by the platform', 'Custom bio text, server tag or display name saying Support / Admin'],
              ['Where to check', 'User Settings › My Account › Account Standing', 'Doctored screenshots sent in chat'],
              ['What they ask', 'Never asks for password, email swap, QR scan or payment', 'Asks to change email, scan a QR code, share screen or send money'],
            ],
          },
        },
        {
          h2: 'What to do if you receive this DM',
          body: 'Ignore the screenshot and check your account status directly inside Discord’s own settings',
          points: [
            'Open User Settings › My Account › Account Standing: any real violation or warning against your account appears there',
            'Never change your account email, never scan a QR code and do not add the fake moderator account',
            'Right-click the scam messages to report them to Discord, then block the impersonator',
            'If a real friend sent the opening message, contact them outside Discord (text, call or another app) because their account was likely hijacked',
          ],
          links: [
            { href: '/en/blog/discord-token-grabber', label: 'First 5 minutes after a Discord account compromise' },
          ],
        },
        {
          h2: 'Stop the wave on your Discord server',
          body: 'Scammers often harvest targets from public server member lists. Start with Discord’s native tools: remind members they can toggle off Direct Messages under server Privacy Settings, and use Discord’s Incident Actions DM pause if a wave starts. Kotbo gives your team extra control',
          commands: [
            {
              name: '/protection reports enable',
              body: 'Enables /report and the right-click Report this message option so members can flag suspicious DMs or accounts into a staff channel',
            },
            {
              name: '/protection dmlock on',
              body: 'Blocks server-originating DMs past Discord’s native 24-hour cap during an active impersonation wave',
            },
            {
              name: '/protection scam enable',
              body: 'Filters lookalike support domains and turns on Kotbo Vision (plus optional Read text in images under Protection › Anti-raid › Scams) when fake ticket screenshots are posted in channels',
            },
          ],
          links: [
            { href: '/en/blog/block-discord-fake-nitro-scams', label: 'Block phishing links and scam screenshots with Kotbo' },
          ],
        },
        {
          h2: 'Copy-paste server warning template',
          body: 'Members who have never heard of this script are the ones most likely to panic. Post this short notice in your rules or announcements channel',
          points: [
            'Scam alert (“I accidentally reported you”): if someone DMs you claiming they reported your account by mistake and tells you to message a Discord moderator, it is a scam',
            'Real Discord staff never handle appeals through normal DMs and never ask you to change your email, scan a QR code or pay money',
            'Check User Settings › My Account › Account Standing yourself, and flag suspicious accounts to server staff with /report',
          ],
        },
      ],
      faq: [
        {
          q: 'Will real Discord staff ever DM me about a report?',
          a: 'No. Real account notices arrive as official System Messages marked with the SYSTEM badge (which you cannot reply to) and show up under User Settings › My Account › Account Standing',
        },
        {
          q: 'How can I verify if someone is really Discord Staff?',
          a: 'Open their profile and look for the official Discord Staff badge assigned by Discord. A bio line, custom role, server tag or display name like “Discord Support” can be faked by anyone',
        },
        {
          q: 'What if I already changed my email for a fake Discord moderator?',
          a: 'Submit an account recovery ticket through Discord’s official support portal right away using your original email address, and secure your email inbox and linked payment methods',
        },
        {
          q: 'Why did my real friend send me the accidental report message?',
          a: 'Because their account was almost certainly hacked first. Scammers use hijacked friends’ accounts to lower your guard and reach more people',
        },
      ],
    },
  },
};
