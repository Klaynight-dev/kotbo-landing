/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'arnaque-qr-code-discord', en: 'discord-qr-code-scam' },
  date: '2027-01-13',
  author: 'Kotbo',
  modules: ['automod', 'raid_protection'],
  series: 'security',
  text: {
    fr: {
      title: 'Arnaque QR code Discord : comment la repérer et bloquer',
      h1: 'Arnaque au QR code Discord : comment elle vole un compte et comment protéger ton serveur',
      description:
        'Comment fonctionne l’arnaque au QR code de connexion Discord, comment la reconnaître à coup sûr et comment la filtrer sur ton serveur.',
      lead: 'Un faux cadeau Nitro ou une prétendue vérification t’invite à scanner un QR code avec ton téléphone. Sur Discord, ce geste sert uniquement à ouvrir ta session sur un autre appareil : l’escroc récupère ton jeton de session sans ton mot de passe',
      tldr: 'Le lecteur de QR code Discord sert uniquement à se connecter sur un nouvel écran. Ne scanne jamais un code envoyé par un membre ou dans une image. Côté admin, retire l’envoi de fichiers aux nouveaux, active le filtre de codes QR et Kotbo Vision, puis épingle un rappel dans ton règlement',
      sections: [
        {
          h2: 'Comment fonctionne l’arnaque au QR code',
          body: 'Le piège repose sur la fonction officielle de connexion par QR code de l’application mobile Discord. L’attaquant ouvre une page de connexion Discord sur son propre navigateur, capture le QR code affiché à l’écran, puis le colle dans une image trompeuse avant qu’il n’expire',
          steps: [
            {
              title: 'L’appât visuel',
              body: 'L’image promet un mois de Nitro, un rôle exclusif ou une vérification obligatoire pour accéder aux salons. Le texte est souvent intégré dans l’image pour éviter les filtres de liens',
            },
            {
              title: 'Le scan depuis le téléphone',
              body: 'La victime ouvre Paramètres › Scanner le code QR sur son application Discord mobile. Discord affiche bien un écran demandant de confirmer la connexion, mais beaucoup valident par réflexe',
            },
            {
              title: 'Le vol du jeton actif',
              body: 'Dès que la connexion est validée, l’attaquant obtient une session connectée et le jeton associé, contournant ainsi le mot de passe et la double authentification',
            },
            {
              title: 'La propagation automatique',
              body: 'Un script utilise ensuite le compte volé pour envoyer le même QR code ou des liens de phishing à tous les contacts et serveurs accessibles',
            },
          ],
        },
        {
          h2: 'Les signes d’un QR code piégé',
          body: 'Aucun événement légitime sur Discord ne passe par un QR code à scanner dans l’application mobile. Ces indices reviennent dans presque toutes les vagues',
          points: [
            'Un prétexte de vérification : « Scanne ce QR code pour prouver que tu es humain » ou « Valide ton accès au serveur »',
            'Un cadeau à durée très courte : faux Nitro offert, lot de giveaway ou accès bêta à réclamer tout de suite',
            'Un message envoyé par un compte tout juste arrivé sur le serveur ou par un ami dont le ton change brusquement',
            'L’écran de confirmation Discord qui indique « Tu te connectes sur Discord » avec une ville ou un appareil que tu ne reconnais pas',
          ],
        },
        {
          h2: 'Ce que Discord bloque sans bot',
          body: 'Discord ne lit pas le contenu des QR codes postés en image dans un salon et ses filtres natifs AutoMod portent uniquement sur du texte ou des liens. Sans bot, tu disposes quand même de trois garde-fous utiles',
          items: [
            {
              title: 'L’écran d’alerte mobile',
              body: 'Au moment du scan, Discord affiche la localisation approximative et demande explicitement de ne jamais scanner un QR code reçu d’une autre personne',
            },
            {
              title: 'Retirer Joindre des fichiers aux nouveaux',
              body: 'Dans les salons, retire Joindre des fichiers et Intégrer des liens à @everyone tant que le membre n’a pas de rôle vérifié',
            },
            {
              title: 'Pause des messages privés',
              body: 'Dans Actions en cas d’incident, suspends les MP issus du serveur pendant 24 heures si une vague vise tes membres en privé',
            },
          ],
          links: [
            { href: '/blog/securiser-serveur-discord-checklist', label: 'Checklist en 10 points pour sécuriser un serveur Discord' },
          ],
        },
        {
          h2: 'Filtrer les QR codes avec Kotbo',
          body: 'Un QR code ne contient aucune URL lisible en clair dans le message : un filtre de domaines classique ne voit rien. Dans Kotbo, la protection combine l’analyse d’image et le contrôle de l’historique du membre',
          commands: [
            {
              name: '/protection scam activer',
              body: 'Active le filtre anti-arnaque et Kotbo Vision (option images active par défaut). L’option action choisit la suite (Supprimer + timeout conseillé pour protéger un compte piraté)',
            },
            {
              name: '/protection dmlock on',
              body: 'Coupe les MP entre membres issus du serveur au-delà du plafond de 24 heures de Discord, avec option duree ou en continu',
            },
            {
              name: '/protection reports activer',
              body: 'Ouvre /report et le clic droit « Signaler ce message » vers un salon staff pour remonter vite une image suspecte',
            },
          ],
          table: {
            caption: 'Réglages Kotbo contre les QR codes piégés',
            headers: ['Réglage dans dash.kotbo.fr', 'Où le trouver', 'Effet sur le serveur'],
            rows: [
              ['Kotbo Vision', 'Protection › Anti-raid › Kotbo Vision', 'Compare pièces jointes, embeds, stickers et messages transférés aux images d’arnaque connues'],
              ['Salon de vérification + Supprimer en cas de doute', 'Protection › Anti-raid › Kotbo Vision', 'Retire l’image douteuse sans sanction et demande au staff de Confirmer ou Écarter'],
              ['Filtre de codes QR', 'Protection › Anti-raid › Arnaques', 'Repère toute image contenant un QR code envoyée par un compte sans historique'],
              ['Messages avant d’être installé', 'Protection › Anti-raid › Arnaques', 'Laisse les habitués partager un QR légitime (Wi-Fi, 2FA, billet)'],
            ],
          },
          links: [
            { href: '/blog/bloquer-arnaques-nitro-phishing-discord', label: 'Bloquer les faux Nitro et le phishing sur Discord' },
          ],
        },
        {
          h2: 'Que faire si quelqu’un a scanné',
          body: 'L’attaquant agit souvent en quelques secondes pour verrouiller le compte ou spammer tes serveurs. Coupe la session volée avant tout',
          steps: [
            {
              title: 'Changer le mot de passe Discord',
              body: 'C’est le geste prioritaire : changer de mot de passe révoque aussitôt le jeton de session volé et déconnecte l’intrus',
            },
            {
              title: 'Nettoyer Appareils et Applications',
              body: 'Dans Paramètres utilisateur › Appareils, déconnecte toute session inconnue, puis retire les accès dans Applications autorisées',
            },
            {
              title: 'Vérifier l’e-mail et la 2FA',
              body: 'Vérifie que l’adresse e-mail liée au compte n’a pas changé et active une application d’authentification ou une clé d’accès',
            },
            {
              title: 'Côté serveur : timeout plutôt que ban',
              body: 'Applique un timeout au membre piraté, supprime ses messages et préviens-le hors Discord avant de lever la sanction',
            },
          ],
          links: [
            { href: '/blog/compte-discord-pirate-faux-concours', label: 'Compte Discord piraté : les gestes pour le reprendre' },
          ],
        },
        {
          h2: 'Message d’alerte prêt à épingler',
          body: 'Un court rappel dans le règlement évite la plupart des scans par surprise. Adapte ce modèle',
          points: [
            'Rappel sécurité : ni le staff ni Discord ne te demanderont jamais de scanner un QR code pour vérifier ton compte, recevoir un rôle ou réclamer un lot Nitro',
            'Le scanner QR de Discord sert uniquement à se connecter sur ordinateur : scanner le code d’un inconnu donne accès à ton compte même avec la 2FA',
            'Si tu vois une image avec un QR code suspect dans un salon ou en MP, ne la scanne pas et signale-la tout de suite à l’équipe avec /report',
          ],
        },
      ],
      faq: [
        {
          q: 'À quoi sert vraiment le QR code sur Discord ?',
          a: 'Uniquement à connecter ton compte sur l’application bureau ou le navigateur en scannant l’écran depuis ton téléphone. Il ne sert jamais à vérifier un compte sur un serveur ni à recevoir un cadeau Nitro',
        },
        {
          q: 'La double authentification protège-t-elle contre l’arnaque au QR code ?',
          a: 'Non. Quand tu valides la connexion après le scan, tu approuves toi-même la session. L’attaquant récupère un jeton actif sans avoir à saisir de code 2FA',
        },
        {
          q: 'Comment annuler un scan de QR code fait par erreur sur Discord ?',
          a: 'Change immédiatement ton mot de passe Discord pour invalider la session volée, puis vérifie Paramètres › Appareils et Applications autorisées',
        },
        {
          q: 'Comment bloquer automatiquement les QR codes sur un serveur Discord ?',
          a: 'Retire le droit de joindre des fichiers aux comptes non vérifiés, puis active le filtre de codes QR et Kotbo Vision dans Kotbo (Protection › Anti-raid) avec un salon de vérification',
        },
      ],
    },
    en: {
      title: 'Discord QR code scam: how it works and how to stop it',
      h1: 'Discord QR code scam: how login theft works and how to protect your server',
      description:
        'How the Discord login QR code scam steals accounts, how to spot fake verification prompts and how to filter QR images on your server.',
      lead: 'A fake Nitro gift, a server verification prompt or a giveaway image asks you to scan a QR code with your phone. On Discord, scanning a QR code only logs your account into another device, handing your active session over in one tap without needing your password',
      tldr: 'Discord’s QR scanner only logs you into a new screen. Never scan a QR code sent by a user or posted inside an image. On your server, restrict file uploads for newcomers, turn on Kotbo’s QR code filter and Kotbo Vision with a staff review channel, and pin a short warning in your rules',
      sections: [
        {
          h2: 'How the Discord QR code scam works',
          body: 'Attackers abuse Discord’s built-in mobile QR login feature. They open a fresh Discord login page in their own browser, grab the temporary QR code, and paste it into a deceptive banner before it expires',
          steps: [
            {
              title: 'The visual lure',
              body: 'The image promises free Nitro, an exclusive server role or mandatory human verification. Putting the pitch inside an image hides it from basic text or link filters',
            },
            {
              title: 'The mobile scan',
              body: 'The target opens User Settings › Scan QR Code on the Discord mobile app. Discord shows a confirmation screen, yet hurried users tap Confirm without reading the location warning',
            },
            {
              title: 'Instant session takeover',
              body: 'Once confirmed, the attacker’s browser logs straight into the account and receives a live session token, bypassing both the password and two-factor authentication',
            },
            {
              title: 'Automated spread',
              body: 'A script uses the hijacked account to send the same QR image or phishing links across DMs and every server the account can post in',
            },
          ],
        },
        {
          h2: 'Signs of a malicious QR code',
          body: 'Legitimate Discord server checks and giveaways never require scanning a QR code in the mobile app. The same warning signs show up across nearly every wave',
          points: [
            'Fake verification text: claims like “Scan this QR code to prove you are human” or “Verify to access channels”',
            'Urgency around a prize: expiring Nitro drops, sudden event rewards or beta access links',
            'Sender context: posted by a brand-new member or by an established friend whose messages suddenly feel scripted',
            'Mismatched login prompt: Discord’s confirmation screen displays “You are logging into Discord” from an unfamiliar city or browser',
          ],
        },
        {
          h2: 'What Discord catches on its own',
          body: 'Discord does not scan QR payloads inside posted images, and native AutoMod rules only inspect text and URLs. Even without a bot, three native server settings cut down the risk',
          items: [
            {
              title: 'Mobile login warning screen',
              body: 'Discord shows the approximate login location on mobile and warns users never to scan QR codes sent by strangers, though rushed members still click through',
            },
            {
              title: 'Restrict Attach Files for newcomers',
              body: 'Remove Attach Files and Embed Links from @everyone in public channels until members earn a verified or regular role',
            },
            {
              title: 'Incident Actions DM pause',
              body: 'Under Server Settings › Safety Setup or Incident Actions, pause server DMs for up to 24 hours if scammers are messaging members privately',
            },
          ],
          links: [
            { href: '/en/blog/discord-server-security-checklist', label: '10-point Discord server security checklist' },
          ],
        },
        {
          h2: 'Filter QR code images with Kotbo',
          body: 'Because a login QR image carries no clickable URL in message text, domain blocklists miss it completely. Kotbo pairs image inspection with member history checks',
          commands: [
            {
              name: '/protection scam enable',
              body: 'Turns on the scam filter and Kotbo Vision (images enabled by default). Set the action to Delete + timeout so hacked regulars are silenced rather than permanently banned',
            },
            {
              name: '/protection dmlock on',
              body: 'Blocks server-originating DMs beyond Discord’s 24-hour cap, either for a set duration or until you turn it off',
            },
            {
              name: '/protection reports enable',
              body: 'Enables /report and the right-click Report this message option into a staff channel so members can flag suspicious QR images fast',
            },
          ],
          table: {
            caption: 'Kotbo settings that catch QR code scams',
            headers: ['Dashboard setting', 'Where to find it', 'What it does'],
            rows: [
              ['Kotbo Vision', 'Protection › Anti-raid › Kotbo Vision', 'Matches attachments, embeds, stickers and forwarded messages against known scam images'],
              ['Review channel + Delete when unsure', 'Protection › Anti-raid › Kotbo Vision', 'Removes suspected QR images right away without sanctioning and sends Confirm / Dismiss buttons to staff'],
              ['QR code filter', 'Protection › Anti-raid › Scams', 'Flags any image containing a QR code posted by an account with little or no server history'],
              ['Messages before settled in', 'Protection › Anti-raid › Scams', 'Lets established regulars share normal QR codes (Wi-Fi, tickets, 2FA guides) without friction'],
            ],
          },
          links: [
            { href: '/en/blog/block-discord-fake-nitro-scams', label: 'How to block fake Nitro and phishing links on Discord' },
          ],
        },
        {
          h2: 'What to do after scanning a bad QR',
          body: 'Attackers move within seconds to lock the owner out or spam other servers. Cutting off the active session comes first',
          steps: [
            {
              title: 'Change your Discord password immediately',
              body: 'Updating your password invalidates the stolen session token right away and kicks the attacker out of your account',
            },
            {
              title: 'Check Devices and Authorized Apps',
              body: 'Open User Settings › Devices to log out unrecognized sessions, then remove unfamiliar integrations under Authorized Apps',
            },
            {
              title: 'Confirm email and 2FA settings',
              body: 'Make sure the account email was not changed and keep an authenticator app or passkey turned on',
            },
            {
              title: 'On your server: timeout, not instant ban',
              body: 'Delete the spam images, place the hijacked member in timeout, contact them outside Discord if possible and lift the timeout once they recover access',
            },
          ],
          links: [
            { href: '/en/blog/hacked-discord-account-fake-giveaway', label: 'Recovering a hacked Discord account' },
          ],
        },
        {
          h2: 'Ready-to-pin server warning',
          body: 'A short pinned notice in your rules or info channel stops most members before they open the mobile scanner. Copy and adapt this template',
          points: [
            'Security reminder: Discord staff and server moderators will never ask you to scan a QR code to verify your account, access channels or claim a Nitro gift',
            'Discord’s QR scanner is strictly for logging into your own desktop or browser. Scanning someone else’s QR code gives them full access to your session, even with 2FA enabled',
            'If anyone posts a verification QR image in chat or sends one by DM, do not scan it and flag it with /report right away',
          ],
        },
      ],
      faq: [
        {
          q: 'What is the Discord QR code actually used for?',
          a: 'It only logs your mobile Discord session into a desktop app or web browser. No official Discord feature or legitimate server uses a QR scan inside Discord to verify members or hand out Nitro',
        },
        {
          q: 'Does two-factor authentication stop the Discord QR code scam?',
          a: 'No. Because you confirm the login on your own logged-in phone, Discord treats the new browser session as authorized and skips asking the attacker for a 2FA code',
        },
        {
          q: 'What happens if I accidentally scanned a Discord QR code?',
          a: 'Change your Discord password immediately from User Settings to reset your session token and boot the attacker out, then inspect Devices and Authorized Apps',
        },
        {
          q: 'How can admins block QR code scam images on a Discord server?',
          a: 'Restrict Attach Files for unverified roles in channel permissions, then turn on Kotbo Vision and the QR code filter under Protection › Anti-raid › Scams with a staff review channel',
        },
      ],
    },
  },
};
