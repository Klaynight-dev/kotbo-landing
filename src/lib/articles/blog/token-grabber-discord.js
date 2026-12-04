/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'token-grabber-discord', en: 'discord-token-grabber' },
  date: '2027-01-20',
  author: 'Kotbo',
  modules: ['raid_protection'],
  series: 'security',
  text: {
    fr: {
      title: 'Token grabber Discord : comprendre et réagir en 5 min',
      h1: 'Token grabber Discord : comment fonctionne le vol de jeton et quoi faire en 5 minutes',
      description:
        'Qu’est-ce qu’un token grabber Discord, comment un compte est volé malgré la 2FA et les gestes exacts à faire dans les 5 premières minutes.',
      lead: 'Ton compte Discord se met à envoyer des liens de faux concours à tes amis tout seul, alors que tu as activé la double authentification. C’est la signature d’un token grabber : un programme ou un piège qui copie ton jeton de session actif pour utiliser ton compte sans mot de passe',
      tldr: 'Un token grabber vole la clé de session stockée sur ton appareil, ce qui contourne mot de passe et 2FA tant que la session reste ouverte. Change vite ton mot de passe depuis un appareil sain pour réinitialiser le jeton, nettoie ton PC et sécurise tes autres comptes. Sur un serveur, pose un timeout au compte piraté et retire les rôles d’un modérateur touché',
      sections: [
        {
          h2: 'Qu’est-ce qu’un token grabber Discord',
          body: 'Quand tu te connectes à Discord, l’application génère un jeton (token) qui prouve aux serveurs que ta session est ouverte. Sans ce jeton, il faudrait retaper ton mot de passe à chaque changement de salon. Quiconque copie ce jeton agit comme ton client connecté',
          points: [
            'Il contourne la double authentification : la 2FA protège la phase de connexion initiale, pas un jeton déjà émis',
            'Il donne accès aux MP, aux serveurs et aux actions autorisées par le compte, tant que le mot de passe n’a pas changé',
            'Les malwares voleurs de jeton aspirent souvent aussi les cookies et mots de passe enregistrés dans le navigateur',
          ],
        },
        {
          h2: 'Comment un jeton est volé',
          body: 'Le vol passe rarement par une faille technique de Discord. Dans la majorité des cas, la victime exécute un fichier piégé ou valide une session sans s’en rendre compte',
          items: [
            {
              title: 'Faux jeu, logiciel cracké ou mod',
              body: 'Un fichier exécutable (.exe, .scr, .msi) ou une archive reçue en MP lit les fichiers locaux de Discord et du navigateur, puis envoie le tout via un webhook Discord vers le serveur de l’attaquant',
            },
            {
              title: 'Client Discord modifié ou plugin douteux',
              body: 'Certains scripts injectent du code directement dans les fichiers locaux de l’application bureau pour intercepter le jeton à chaque reconnexion',
            },
            {
              title: 'QR code de connexion et faux OAuth',
              body: 'Un QR code scanné avec l’application mobile ouvre une session sur le navigateur de l’escroc et lui fournit un jeton tout neuf',
            },
            {
              title: 'Console développeur et copier-coller',
              body: 'Des arnaques demandent de coller du JavaScript dans l’onglet Console de Ctrl+Maj+I pour « obtenir Nitro » ou « voir qui visite ton profil »',
            },
          ],
          links: [
            { href: '/blog/arnaque-qr-code-discord', label: 'Comment fonctionne l’arnaque au QR code Discord' },
          ],
        },
        {
          h2: 'Quoi faire dans les 5 premières minutes',
          body: 'L’ordre compte : changer ton mot de passe depuis une machine encore infectée donne aussitôt le nouveau mot de passe au malware. Suis ces étapes dans l’ordre chronologique',
          table: {
            caption: 'Plan d’urgence en 5 minutes face à un token grabber',
            headers: ['Minute', 'Action', 'Pourquoi c’est critique'],
            rows: [
              ['0 à 1 min', 'Coupe le Wi-Fi ou débranche le câble réseau du PC suspect', 'Stoppe l’exfiltration en cours et empêche le voleur d’exploiter la machine'],
              ['1 à 2 min', 'Depuis ton téléphone (en 4G/5G), change ton mot de passe Discord', 'Changer le mot de passe réinitialise immédiatement le jeton Discord et ferme les sessions ouvertes'],
              ['2 à 3 min', 'Vérifie Appareils, Applications autorisées et ta 2FA sur Discord', 'Éjecte toute session persistante et assure-toi que l’e-mail du compte n’a pas été changé'],
              ['3 à 4 min', 'Change le mot de passe de ta boîte mail, Steam, Google et comptes sensibles depuis le téléphone', 'Un infostealer vole presque toujours les cookies du navigateur en même temps que Discord'],
              ['4 à 5 min', 'Préviens tes contacts et les admins de tes serveurs actifs', 'Empêche tes amis de cliquer sur les liens ou fichiers envoyés par ton compte'],
            ],
          },
          points: [
            'Avant de reconnecter le PC, lance une analyse antivirus complète et réinstalle Discord proprement si des fichiers locaux ont été modifiés ; après un exécutable inconnu, réinstaller le système reste le plus sûr',
          ],
        },
        {
          h2: 'Si un compte staff ou membre est touché',
          body: 'Sur un serveur Discord, le premier réflexe fait la différence entre un simple message supprimé et un serveur vidé en dix secondes',
          steps: [
            {
              title: 'Membre ordinaire : timeout plutôt que ban définitif',
              body: 'Supprime les messages piégés et pose un timeout avec /sanction to pour stopper le spam sans punir définitivement une victime. Lève le timeout dès qu’elle confirme avoir changé son mot de passe',
            },
            {
              title: 'Membre du staff : retire les rôles tout de suite',
              body: 'Enlève immédiatement les rôles qui donnent accès à Administrateur, Gérer les salons, Gérer les rôles, Gérer les webhooks ou Bannir',
            },
            {
              title: 'Inspecte le Journal d’audit et les intégrations',
              body: 'Dans Paramètres du serveur › Journal d’audit, vérifie les webhooks créés, les bots ajoutés et les invitations générées depuis l’heure de l’incident',
            },
            {
              title: 'Préviens la communauté dans un salon public',
              body: 'Annonce qu’un compte a été compromis et rappelle de ne rien télécharger ni ouvrir parmi les messages récents',
            },
          ],
          links: [
            { href: '/blog/anti-nuke-discord-compte-staff-pirate', label: 'Anti-nuke Discord : limiter les dégâts d’un compte staff piraté' },
          ],
        },
        {
          h2: 'Limiter la casse avec Kotbo',
          body: 'Kotbo ne peut pas empêcher un membre d’exécuter un programme sur son propre PC, mais il bloque les vecteurs sur le serveur et freine un compte staff volé avant le saccage complet',
          commands: [
            {
              name: '/shield niveau',
              body: 'Descend le serveur du niveau 5 (Tout va bien) au niveau 1 (Catastrophe) pour couper les MP, activer captcha ou mode raid et verrouiller le serveur, puis remonte sans effacer tes réglages',
            },
            {
              name: '/protection scam activer',
              body: 'Filtre les liens de phishing, les faux giveaways et les captures d’arnaque via Kotbo Vision',
            },
            {
              name: '/audit',
              body: 'Repère les comptes administrateurs dormants (inactifs depuis plus de 90 jours), les bots avec Administrateur, les webhooks suspects et l’absence de 2FA modération',
            },
          ],
          items: [
            {
              title: 'Validation des admins et retrait d’urgence',
              body: 'Dans Protection › Filtres › Bots et admins, Kotbo annule les droits Administrateur non validés et retire les rôles admin d’un compte qui enchaîne suppressions ou bans',
            },
            {
              title: 'Filtre d’extensions de fichiers',
              body: 'Dans Protection › Filtres › Serveurs & fichiers, bloque Exécutables et Archives pour couper .exe, .scr, .bat ou .zip dès l’envoi',
            },
          ],
          links: [
            { href: '/blog/compte-discord-pirate-faux-concours', label: 'Compte Discord piraté : reprendre la main après un faux concours' },
          ],
        },
      ],
      faq: [
        {
          q: 'Est-ce que changer son mot de passe Discord réinitialise le token ?',
          a: 'Oui. Changer le mot de passe invalide immédiatement l’ancien jeton Discord et déconnecte les sessions actives. Fais-le depuis un appareil propre (comme ton téléphone) pour éviter qu’un malware encore actif capture le nouveau mot de passe',
        },
        {
          q: 'Un token grabber peut-il contourner la double authentification (2FA) ?',
          a: 'Oui, tant que la session volée reste valide. La 2FA est demandée à la connexion, mais le jeton volé représente une session déjà authentifiée',
        },
        {
          q: 'Comment savoir si j’ai attrapé un token grabber ?',
          a: 'Des MP ou messages que tu n’as pas écrits partent vers tes contacts et serveurs, des serveurs inconnus apparaissent dans ta liste ou ton client Discord a un comportement anormal après avoir lancé un fichier suspect',
        },
        {
          q: 'Supprimer le fichier téléchargé suffit-il à nettoyer le PC ?',
          a: 'Non. Le programme s’est peut-être copié au démarrage ou injecté dans les fichiers locaux de Discord. Lance une analyse antivirus complète hors ligne puis réinstalle Discord proprement, voire Windows si le fichier était un exécutable inconnu',
        },
      ],
    },
    en: {
      title: 'Discord token grabber: how it works and 5-min recovery',
      h1: 'Discord token grabber: how tokens get stolen and what to do in the first 5 minutes',
      description:
        'What a Discord token grabber is, how attackers bypass passwords and 2FA, and the exact 5-minute steps to reset your token and lock down a server.',
      lead: 'Your Discord account starts sending fake giveaway links to every friend on your list, even though two-factor authentication is turned on. That is the calling card of a token grabber: malware or a login trap that copies your active session token so someone else can operate your account without a password',
      tldr: 'A Discord token grabber steals the live session token stored on your device, bypassing both passwords and 2FA until that session is invalidated. Disconnect the suspect PC, change your Discord password from a clean phone or device to reset the token immediately, clean the machine, and secure email and browser accounts. On a server, time out compromised members and strip staff roles right away',
      sections: [
        {
          h2: 'What a Discord token grabber is',
          body: 'When you sign into Discord, the app stores an authentication token locally so you stay logged in between channels and restarts. Anyone holding that active token can act through Discord’s API as your signed-in session without knowing your password',
          points: [
            'It skips the 2FA prompt: two-factor authentication guards the login step, not an already authenticated token',
            'Access stays open until the token is rotated by a password change or session revocation',
            'Most executable token grabbers are infostealers that also read saved browser cookies, autofill data and passwords',
          ],
        },
        {
          h2: 'How attackers steal your token',
          body: 'Token theft rarely comes from breaking Discord itself. Nearly every case starts with running an untrusted file or handing over a live session',
          items: [
            {
              title: 'Fake game betas, cracks and mods',
              body: 'Running a disguised .exe, .scr or .msi file scrapes Discord’s local storage and browser profiles, then posts the stolen data to an attacker’s Discord webhook',
            },
            {
              title: 'Trojanized Discord client files',
              body: 'Some stealers patch local desktop client scripts so every future login or password change sends the fresh token right back out',
            },
            {
              title: 'QR code login traps',
              body: 'Scanning someone else’s login QR code with your mobile app opens a brand-new desktop session on the scammer’s browser',
            },
            {
              title: 'DevTools console paste scams',
              body: 'Messages telling you to paste code into Ctrl+Shift+I DevTools for “free Nitro” or “hidden badges” read the token straight out of memory',
            },
          ],
          links: [
            { href: '/en/blog/discord-qr-code-scam', label: 'How the Discord QR code login scam works' },
          ],
        },
        {
          h2: 'What to do in the first 5 minutes',
          body: 'Sequence matters here: changing your password on an infected PC just hands the new password and token straight to the stealer. Follow this exact order',
          table: {
            caption: 'Five-minute response plan for a Discord token grabber',
            headers: ['Window', 'Action', 'Why it comes first'],
            rows: [
              ['0 to 1 min', 'Disconnect the suspect PC from Wi-Fi or unplug Ethernet', 'Cuts off active exfiltration and blocks remote control'],
              ['1 to 2 min', 'On a clean phone (mobile data), change your Discord password', 'Changing your password rotates your Discord token and terminates stolen sessions immediately'],
              ['2 to 3 min', 'Check User Settings › Devices, Authorized Apps and 2FA', 'Removes lingering sessions and confirms your account email was not swapped'],
              ['3 to 4 min', 'Reset passwords on your email, Steam, Google and banking from the clean phone', 'Infostealers usually grab browser session cookies alongside Discord tokens'],
              ['4 to 5 min', 'Warn close contacts and server moderators', 'Stops friends from opening links or executables sent from your hijacked account'],
            ],
          },
          points: [
            'Before putting the PC back online normally, run a full Windows Defender or reputable antivirus scan and reinstall Discord cleanly if local client files were altered; after running an unknown executable, a clean OS reinstall is the safest way to remove persistence',
          ],
        },
        {
          h2: 'When a server member or mod is hit',
          body: 'Fast triage on a Discord server stops a hijacked account from infecting more members or wrecking channels',
          steps: [
            {
              title: 'Regular member: timeout instead of instant permaban',
              body: 'Delete the scam messages and apply a timeout with /sanction to so the spam stops without punishing the victim permanently. Lift it once they confirm recovery',
            },
            {
              title: 'Staff member: strip privileged roles first',
              body: 'Remove Administrator, Manage Channels, Manage Roles, Manage Webhooks and Ban permissions right away before anything else',
            },
            {
              title: 'Check Audit Log, bots and webhooks',
              body: 'Review Server Settings › Audit Log for new webhooks, added apps or mass invites created during the window',
            },
            {
              title: 'Post a quick server-wide heads-up',
              body: 'Let members know the account was compromised and tell everyone not to open recent DMs or attachments from it',
            },
          ],
          links: [
            { href: '/en/blog/discord-anti-nuke-compromised-staff', label: 'Discord anti-nuke: limit damage from a compromised staff account' },
          ],
        },
        {
          h2: 'Reduce the blast radius with Kotbo',
          body: 'No bot can stop a member from running malware on their own desktop, yet server controls stop payloads from spreading inside your channels and contain stolen staff accounts',
          commands: [
            {
              name: '/shield set',
              body: 'Steps protection from level 5 down to level 1 in an emergency, locking the server, pausing DMs and enabling raid defenses without overwriting your normal rules',
            },
            {
              name: '/protection scam enable',
              body: 'Catches phishing domains, fake giveaway wording and scam screenshots through Kotbo Vision',
            },
            {
              name: '/audit',
              body: 'Flags dormant administrator accounts (inactive over 90 days), admin bots, risky webhooks and missing 2FA moderation requirements',
            },
          ],
          items: [
            {
              title: 'Admin approval and emergency removal',
              body: 'Under Protection › Filters › Bots and admins, Kotbo reverts unauthorized Administrator grants and can strip admin roles if an account chains deletions or bans',
            },
            {
              title: 'File extensions filter',
              body: 'Under Protection › Filters › Servers & files, block Executables and Archives so .exe, .scr, .bat or .zip payloads never sit in public channels',
            },
          ],
          links: [
            { href: '/en/blog/hacked-discord-account-fake-giveaway', label: 'Hacked Discord account recovery guide' },
          ],
        },
      ],
      faq: [
        {
          q: 'Does changing your Discord password reset your token?',
          a: 'Yes. Changing your Discord password immediately invalidates the previous token and logs out active sessions. Always do it from a clean device so malware on the PC cannot capture the new token',
        },
        {
          q: 'Can a Discord token grabber bypass 2FA?',
          a: 'Yes, while the stolen session remains active. Two-factor authentication checks new logins, whereas a stolen token represents an already signed-in session',
        },
        {
          q: 'How do I know if my Discord token was grabbed?',
          a: 'Messages or DMs you never sent appear across your chats, unfamiliar servers show up in your sidebar or your desktop client behaves strangely after running an untrusted file',
        },
        {
          q: 'Is deleting the downloaded file enough to remove a token grabber?',
          a: 'No. Infostealers often copy themselves into startup folders or patch Discord’s local client files. Scan the machine thoroughly, reinstall Discord cleanly and consider a full OS reinstall if you ran an unknown executable',
        },
      ],
    },
  },
};
