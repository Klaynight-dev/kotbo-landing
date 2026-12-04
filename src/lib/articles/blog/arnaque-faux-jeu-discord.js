/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'arnaque-faux-jeu-discord', en: 'discord-try-my-game-scam' },
  date: '2027-02-06',
  author: 'Kotbo',
  modules: ['automod', 'raid_protection'],
  series: 'security',
  text: {
    fr: {
      title: 'Arnaque « teste mon jeu » Discord : vol de session et parade',
      h1: 'Arnaque « teste mon jeu en bêta » sur Discord : comment éviter le vol de session',
      description:
        'Comment fonctionne l’arnaque « teste mon jeu » sur Discord, pourquoi elle vole les sessions et comment bloquer les fichiers piégés sur ton serveur.',
      lead: 'Un ami ou un nouveau membre sur un serveur gaming te demande de tester son jeu indépendant en bêta fermée et t’envoie un fichier .zip avec un mot de passe. Derrière cette approche banale se cache l’une des méthodes les plus courantes pour voler les jetons Discord et les cookies de navigateur',
      tldr: 'L’arnaque « teste mon jeu en bêta » envoie un programme malveillant déguisé en démo de jeu (souvent dans une archive protégée par mot de passe pour contourner l’antivirus). Côté Discord, retire le droit de joindre des fichiers aux rôles non vérifiés ; côté Kotbo, bloque les groupes Exécutables et Archives dans Protection › Filtres › Serveurs & fichiers, qui inspecte aussi les exécutables renommés en image',
      sections: [
        {
          h2: 'Comment se présente le faux jeu bêta',
          body: 'Le scénario revient en boucle sur les serveurs communautaires, les serveurs de création de jeux et les MP d’amis déjà piratés. L’attaquant cherche la complicité plutôt que la peur',
          points: [
            'L’approche amicale : « Je développe un petit jeu indé et j’ai besoin de retours sur le niveau 1, ça prend 5 minutes »',
            'Un faux site vitrine ou une page bien présentée avec captures d’écran volées à de vrais projets indépendants',
            'Un lien vers Discord CDN, Google Drive, MediaFire, Dropbox ou GitHub contenant une archive .zip ou .rar',
            'Un mot de passe donné dans le message pour décompresser l’archive : ce détail empêche les scanners automatiques de lire le fichier avant que tu ne l’ouvres',
          ],
        },
        {
          h2: 'Ce que le fichier fait dès l’ouverture',
          body: 'Quand la victime lance le prétendu installeur ou lanceur du jeu, soit rien ne s’affiche, soit une fausse erreur de DLL apparaît à l’écran. En arrière-plan, le programme exécute un infostealer en quelques secondes',
          steps: [
            {
              title: 'Lecture du jeton Discord local',
              body: 'Le malware fouille les dossiers locaux de Discord pour copier le jeton de session actif, ce qui contourne mot de passe et 2FA',
            },
            {
              title: 'Extraction des cookies et mots de passe',
              body: 'Les navigateurs (Chrome, Edge, Brave, Firefox) sont lus pour récupérer cookies de session, mots de passe enregistrés et accès Steam ou e-mail',
            },
            {
              title: 'Envoi vers le serveur de l’attaquant',
              body: 'Les données partent aussitôt sur un webhook Discord ou un serveur distant contrôlé par l’escroc',
            },
            {
              title: 'Diffusion automatique aux contacts',
              body: 'Le compte fraîchement volé envoie à son tour le message « teste mon jeu » à sa liste d’amis et sur les serveurs où il peut écrire',
            },
          ],
          links: [
            { href: '/blog/token-grabber-discord', label: 'Token grabber Discord : que faire dans les 5 premières minutes' },
          ],
        },
        {
          h2: 'Réglages natifs Discord contre ces envois',
          body: 'Avant d’ajouter un outil externe, deux réglages Discord natifs réduisent déjà fortement la surface d’attaque sur ton serveur',
          items: [
            {
              title: 'Retirer Joindre des fichiers à @everyone',
              body: 'Dans les salons généraux, n’accorde Joindre des fichiers qu’aux membres ayant passé la vérification ou atteint un rôle actif. Un compte neuf ne pourra pas déposer d’archive piégée',
            },
            {
              title: 'Demandes de messages et confidentialité',
              body: 'Invite tes membres à activer le filtre de MP dans Paramètres › Confidentialité et sécurité, et utilise la pause des MP dans Actions en cas d’incident lors d’une vague active',
            },
          ],
        },
        {
          h2: 'Bloquer exécutables et archives avec Kotbo',
          body: 'Sur un serveur gaming ou dev, tu veux souvent garder le droit d’envoyer des captures d’écran sans laisser passer des .exe ou des .zip douteux. La page Filtres de Kotbo inclut un filtre d’extensions de fichiers sous Protection › Filtres › Serveurs & fichiers',
          table: {
            caption: 'Réglages du filtre de fichiers Kotbo contre les faux jeux',
            headers: ['Réglage', 'Choix recommandé', 'Effet concret'],
            rows: [
              ['Mode serveur', 'Liste noire : les extensions listées sont refusées', 'Bloque sur tout le serveur sans gêner les captures et vidéos'],
              ['Groupes bloqués', 'Exécutables + Archives', 'Refuse .exe, .msi, .bat, .cmd, .scr, .ps1, .apk, .zip, .rar, .7z, .iso'],
              ['Règle par salon', 'Liste blanche Images + Vidéos dans les salons généraux', 'Seuls les médias passent dans #general, même si un salon #partage-dev reste plus souple'],
              ['Toujours refuser les fichiers déguisés', 'Activé (détection de signature binaire)', 'Repère un exécutable Windows, Linux ou macOS renommé en .png ou sans extension'],
            ],
          },
          commands: [
            {
              name: '/protection scam activer',
              body: 'Bloque les faux domaines promotionnels et les liens de phishing partagés avec le message d’appât',
            },
            {
              name: '/protection reports activer',
              body: 'Donne à tes membres la commande /report pour signaler un MP « teste mon jeu » reçu depuis ton serveur',
            },
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Configurer les autres filtres AutoMod dans Kotbo' },
          ],
        },
        {
          h2: 'Sensibiliser tes membres et réagir vite',
          body: 'Même avec un filtre parfait dans les salons publics, l’escroc essaie toujours de déplacer la conversation en message privé. Épingle ces trois règles simples dans ton règlement ou ton salon de partage',
          points: [
            'Ne lance jamais un fichier .exe, .bat, .scr ou une archive protégée par mot de passe envoyée en MP sur Discord, même par un ami proche',
            'Pour tester un vrai jeu indépendant, passe par une plateforme reconnue (Steam Playtest, itch.io dans le navigateur, store officiel) ou attends une annonce publique vérifiée du créateur',
            'Si un membre a lancé le fichier par erreur : déconnexion immédiate du PC, changement du mot de passe Discord depuis un téléphone sain, nettoyage antivirus complet et changement des mots de passe enregistrés dans le navigateur',
          ],
          links: [
            { href: '/blog/faux-staff-discord-arnaque', label: 'Reconnaître l’arnaque au faux modérateur Discord' },
          ],
        },
      ],
      faq: [
        {
          q: 'Pourquoi les arnaques « teste mon jeu » mettent-elles un mot de passe sur le .zip ?',
          a: 'Le chiffrement empêche les antivirus et les filtres automatiques d’inspecter les fichiers à l’intérieur de l’archive avant l’extraction sur le PC de la victime',
        },
        {
          q: 'Un ami de longue date m’envoie son jeu à tester, comment vérifier ?',
          a: 'Contacte-le par un autre moyen (appel vocal, SMS, autre réseau) avant de télécharger quoi que ce soit. Beaucoup de campagnes utilisent les comptes volés de vrais amis',
        },
        {
          q: 'Peut-on bloquer les fichiers .exe et .zip sur un serveur Discord ?',
          a: 'Oui. Dans Discord, retire Joindre des fichiers aux rôles non vérifiés. Avec Kotbo (Protection › Filtres › Serveurs & fichiers), tu bloques les groupes Exécutables et Archives et même les exécutables renommés en .png',
        },
        {
          q: 'J’ai juste téléchargé le .zip sans l’ouvrir, suis-je infecté ?',
          a: 'Tant que tu n’as pas extrait ni exécuté le programme qu’il contient, ton compte et ton PC ne sont pas compromis. Supprime simplement l’archive téléchargée',
        },
      ],
    },
    en: {
      title: 'Discord “try my game” scam: how it steals sessions',
      h1: 'Discord “try my game” beta scam: how session theft works and how to protect members',
      description:
        'How the Discord “try my game” beta scam steals session tokens and browser cookies, plus native settings and file filters to block payloads on your server.',
      lead: 'A friend or a newcomer on a gaming server asks you to playtest their indie game beta and sends a password-protected .zip file. That friendly request is one of the longest-running malware delivery tricks on Discord, built to steal active session tokens and browser credentials',
      tldr: 'The “try my game” beta scam delivers an infostealer disguised as a game installer, often inside a password-locked archive so scanners cannot inspect it first. On Discord, restrict Attach Files for unverified roles; with Kotbo, block Executables and Archives in Protection › Filters › Servers & files, which also catches executables disguised as images',
      sections: [
        {
          h2: 'How the “try my game” scam works',
          body: 'Attackers target gaming communities, indie dev servers and friends lists of previously hijacked accounts. Instead of threatening you, the script asks for a small favor',
          points: [
            'The casual pitch: “I’m testing a small indie game beta and need feedback on the first level, takes five minutes”',
            'A polished landing page or trailer using screenshots and clips stolen from real indie developers',
            'A download hosted on Discord CDN, Google Drive, MediaFire, Dropbox or GitHub delivering a .zip, .rar or .exe',
            'An archive password pasted in chat so cloud scanners and email/browser checks cannot inspect the binary before you extract it',
          ],
        },
        {
          h2: 'What happens when someone runs the file',
          body: 'Running the launcher either does nothing or pops up a fake missing-DLL error while an infostealer executes quietly in the background',
          steps: [
            {
              title: 'Grabs the local Discord token',
              body: 'The stealer reads Discord’s local app storage to extract the active session token, bypassing passwords and 2FA prompts',
            },
            {
              title: 'Scrapes browser cookies and logins',
              body: 'Saved sessions, cookies, autofill forms and passwords from Chrome, Edge, Brave or Firefox are harvested in seconds',
            },
            {
              title: 'Exfiltrates to the attacker',
              body: 'Everything is packaged and posted out to an attacker-controlled Discord webhook or remote server',
            },
            {
              title: 'Spreads through the victim’s account',
              body: 'The stolen account is used to DM friends and post in mutual servers with the exact same playtest bait',
            },
          ],
          links: [
            { href: '/en/blog/discord-token-grabber', label: 'Discord token grabber: exact steps for the first 5 minutes' },
          ],
        },
        {
          h2: 'Native Discord controls for test builds',
          body: 'Before adding bot rules, two built-in Discord settings shrink the attack surface inside your server',
          items: [
            {
              title: 'Restrict Attach Files for @everyone',
              body: 'Hold back Attach Files in general channels until members hold a verified or active role so brand-new accounts cannot drop binaries',
            },
            {
              title: 'Message Requests and DM Pause',
              body: 'Tell members to keep Direct Messages from unknown server members filtered, and trigger Incident Actions DM Pause if an active wave hits your member list',
            },
          ],
        },
        {
          h2: 'Block executables and archives with Kotbo',
          body: 'On a gaming or dev community, you still want members to post screenshots without letting random .exe or .zip files sit in chat. Kotbo’s Filters include per-channel and server-wide file rules under Protection › Filters › Servers & files',
          table: {
            caption: 'Kotbo file extension filters against fake game builds',
            headers: ['Setting', 'Recommended choice', 'Effect'],
            rows: [
              ['Server mode', 'Blocklist: listed extensions are refused', 'Blocks risky payloads across the server without stopping screenshots'],
              ['Blocked groups', 'Executables + Archives', 'Refuses .exe, .msi, .bat, .cmd, .scr, .ps1, .apk, .zip, .rar, .7z and .iso'],
              ['Channel override', 'Allowlist Images + Videos in #general', 'Channel rules override the server rule so general chat stays media-only'],
              ['Always refuse disguised files', 'Enabled (binary header inspection)', 'Catches Windows, Linux or macOS executables renamed to .png or stripped of an extension'],
            ],
          },
          commands: [
            {
              name: '/protection scam enable',
              body: 'Blocks lookalike game-site phishing domains and known scam wording posted alongside download links',
            },
            {
              name: '/protection reports enable',
              body: 'Gives members /report so they can forward “try my game” DMs straight into your staff review channel',
            },
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Setting up Kotbo’s AutoMod filters' },
          ],
        },
        {
          h2: 'Warn members and handle compromised runs',
          body: 'Because scammers try to move targets into DMs, member awareness closes the last gap. Pin these rules in your rules or game-dev channel',
          points: [
            'Never run an .exe, .bat, .scr or password-protected .zip sent over Discord DMs, even when the sender is a longtime friend',
            'Only playtest builds through official platforms (Steam Playtest, browser-based itch.io demos or verified studio announcements)',
            'If someone ran the build anyway: disconnect the PC from the network, change the Discord password from a clean phone to reset the token, run a full antivirus scan (or clean OS reinstall) and rotate browser-saved passwords',
          ],
          links: [
            { href: '/en/blog/fake-discord-staff-scam', label: 'How to spot the fake Discord staff scam' },
          ],
        },
      ],
      faq: [
        {
          q: 'Why do “try my game” scammers put a password on the .zip file?',
          a: 'Encrypting the archive prevents cloud antivirus scanners and link filters from inspecting the executable inside before the victim extracts it locally',
        },
        {
          q: 'What if a close friend asks me to test their game on Discord?',
          a: 'Verify with them outside Discord (a phone call, text or another platform) before downloading anything. Most waves spread through compromised friend accounts',
        },
        {
          q: 'Can you block .exe and .zip files on a Discord server?',
          a: 'Yes. Remove Attach Files from unverified roles in Discord, and use Kotbo’s File extensions filter (Protection › Filters › Servers & files) to block Executables, Archives and disguised binaries',
        },
        {
          q: 'I downloaded the .zip file but did not extract or run it. Am I safe?',
          a: 'If you neither extracted nor executed anything inside the archive, the payload did not run. Delete the downloaded file from your downloads folder and empty the trash',
        },
      ],
    },
  },
};
