/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'debannir-quelqu-un-discord', en: 'how-to-unban-someone-on-discord' },
  date: '2027-01-21',
  author: 'Kotbo',
  modules: ['sanctions', 'ban_appeals'],
  series: 'alts',
  text: {
    fr: {
      title: 'Débannir quelqu’un sur Discord : liste et appels',
      h1: 'Comment débannir quelqu’un sur Discord, sans perdre le suivi',
      description:
        'Débannir un membre sur Discord depuis la liste des bans, gérer des bans temporaires automatiques et relier les unbans aux appels de ban.',
      lead: 'Quand un membre s’excuse trois mois plus tard ou que ton staff a sanctionné trop vite, il faut pouvoir lever un bannissement proprement. Discord garde une liste des bans dans les paramètres du serveur, mais il ne prévoit ni durée automatique, ni formulaire de contestation, ni invitation de retour. Voici comment débannir à la main sur Discord, puis comment automatiser les bans temporaires et les appels avec Kotbo',
      tldr: 'Pour débannir quelqu’un sur Discord, ouvre Paramètres du serveur, puis Bannissements, cherche son pseudo ou son ID et clique sur Révoquer le bannissement. Discord n’ayant pas de ban temporaire natif ni de formulaire d’appel, Kotbo ajoute /sanction tempban avec levée automatique et un portail de contestation relié au casier du membre.',
      sections: [
        {
          h2: 'Débannir depuis les paramètres Discord',
          body: 'Pour un débannissement ponctuel, Discord propose un menu intégré. Il te faut la permission Bannir des membres sur le serveur',
          steps: [
            { title: 'Ouvre les paramètres du serveur', body: 'Clique sur le nom du serveur en haut à gauche sur ordinateur (ou sur le menu du serveur sur mobile), puis choisis Paramètres du serveur' },
            { title: 'Va dans Bannissements', body: 'Descends dans la colonne de gauche jusqu’à la section Gestion des utilisateurs et ouvre Bannissements' },
            { title: 'Sélectionne le compte à débannir', body: 'Clique sur la ligne du membre pour afficher le motif enregistré lors du ban, puis clique sur Révoquer le bannissement' },
            { title: 'Préviens la personne si besoin', body: 'Discord n’envoie aucun message ni lien d’invitation lors d’un débannissement : si tu veux que le membre revienne, envoie-lui toi-même une invitation' },
          ],
        },
        {
          h2: 'Retrouver un banni sans son pseudo',
          body: 'Sur un serveur actif, la liste des bans finit par contenir des centaines d’entrées, et certains membres ont changé de pseudo depuis leur sanction',
          points: [
            'La barre de recherche de l’onglet Bannissements accepte aussi un identifiant Discord (l’ID numérique à 17 ou 19 chiffres)',
            'Si le membre est dans un autre serveur avec toi, active le mode développeur dans Paramètres utilisateur › Avancés, fais clic droit sur son profil et copie son identifiant',
            'Tu peux aussi retrouver son ID dans ton salon de logs ou dans un ancien message cité, avant de le coller dans la recherche des bans',
            'Le journal d’audit de Discord efface ses entrées après 45 jours : si le motif n’a pas été noté au moment du ban, Discord ne te dira plus qui a banni ni pourquoi',
          ],
        },
        {
          h2: 'Bans temporaires et levée automatique',
          body: 'Un bannissement Discord natif est toujours permanent. Si tu veux bannir pour 7 jours ou 1 mois, il faut noter une date dans un coin et penser à revenir dans la liste des bans à la main, ou confier le compte à rebours à un bot',
          commands: [
            { name: '/sanction tempban', body: 'Bannit le membre sur Discord pour la durée voulue (options membre, duree et raison, par exemple 7j ou 1 mois), puis Kotbo lève le ban tout seul à l’échéance' },
            { name: '/casier voir', body: 'Affiche le dossier complet du membre même s’il est banni, avec son option id. Dans l’onglet Sanctions, un bouton Révoquer sur une sanction active lève le ban sur Discord et clôt la ligne en base' },
          ],
          points: [
            'Si un autre modérateur pose un ban définitif ou un tempban plus long entre-temps, Kotbo détecte la couverture et ne lève pas le bannissement plus tôt que prévu',
          ],
        },
        {
          h2: 'Relier le débannissement aux appels de ban',
          body: 'Quand des bannis écrivent aux modérateurs en message privé pour demander une seconde chance, tout passe par des discussions dispersées. Le module Appels de bannissement de Kotbo, désactivé par défaut et réglable dans Protection › Sanctions, remplace ces MP par un circuit unique',
          items: [
            { title: 'Page de contestation externe', body: 'Le banni se connecte avec son compte Discord sur une page dédiée de dash.kotbo.fr et explique sa demande' },
            { title: 'Décision par boutons', body: 'Le staff reçoit le dossier dans un salon privé avec Accepter, Refuser, Refus définitif ou Plus d’infos, sans qu’un modérateur ne tranche sa propre sanction par défaut' },
            { title: 'Débannissement et invitation', body: 'Cliquer sur Accepter lève le ban sur Discord et envoie automatiquement une invitation de retour en message privé' },
            { title: 'Vérification à l’acceptation', body: 'En option, le membre passe une vérification d’identité avant le débannissement, pour éviter qu’un double compte banni ne profite d’un appel accepté' },
          ],
          links: [
            { href: '/blog/appel-ban-discord-formulaire-unban', label: 'Configurer un formulaire d’appel de ban' },
            { href: '/blog/contournement-ban-discord', label: 'Éviter qu’un banni revienne avec un double compte' },
          ],
        },
        {
          h2: 'Comparer les quatre façons de débannir',
          body: 'Chaque situation demande un chemin différent pour garder un historique propre',
          table: {
            caption: 'Comparatif des méthodes pour débannir un membre sur Discord',
            headers: ['Situation', 'Action', 'Invitation de retour', 'Trace conservée'],
            rows: [
              ['Erreur immédiate ou accord direct', 'Paramètres › Bannissements › Révoquer', 'Manuelle (à envoyer soi-même)', 'Motif dans le journal d’audit pendant 45 jours'],
              ['Sanction limitée dans le temps', '/sanction tempban (levée auto à échéance)', 'Non envoyée automatiquement', 'Casier Kotbo + statut Résolue'],
              ['Demande acceptée par le staff', 'Bouton Accepter sur un appel de ban Kotbo', 'Envoyée automatiquement en MP', 'Verdict, motif et dossier d’appel archivés'],
              ['Compte supprimé par Discord', 'Nettoyage via Hygiène des bans dans Kotbo', 'Aucune (le compte n’existe plus)', 'Journal d’audit + fiche d’hygiène'],
            ],
          },
        },
        {
          h2: 'Nettoyer la liste et vérifier les alts',
          body: 'Avant ou après un débannissement, deux vérifications évitent les mauvaises surprises',
          points: [
            'L’hygiène des bans de Kotbo analyse chaque jour la liste des bannis et signale les comptes supprimés par Discord (deleted_user) : un bouton nettoie ces entrées inutiles sans risque',
            'Ouvre /casier voir avec l’ID du membre avant de le débannir pour vérifier s’il a des doubles comptes liés encore bannis ou déjà actifs sur le serveur',
            'Si un membre revient avec un autre compte au lieu de faire appel, rappelle-toi que Discord associe en interne l’IP du moment au ban serveur sans te laisser gérer une liste d’IP, et qu’un VPN ou les données mobiles contournent vite ce blocage',
          ],
          links: [
            { href: '/blog/ban-ip-discord', label: 'Comprendre ce que fait vraiment le ban IP sur Discord' },
          ],
        },
      ],
      faq: [
        { q: 'Comment débannir quelqu’un sur Discord sur téléphone ?', a: 'Ouvre le serveur, appuie sur son nom en haut, puis sur Paramètres et Bannissements. Touche la personne concernée et valide Débannir' },
        { q: 'Est-ce qu’un membre reçoit une notification quand il est débanni ?', a: 'Non. Discord n’avertit jamais un utilisateur lorsqu’un ban est levé, sauf si tu lui envoies un message ou si un appel accepté via Kotbo lui transmet son invitation de retour' },
        { q: 'Pourquoi la personne débannie n’arrive-t-elle pas à rejoindre le serveur ?', a: 'Un autre compte lié au même réseau est peut-être encore banni sur le serveur, ou l’invitation utilisée a expiré. Vérifie aussi si le mode raid ou un verrou d’arrivées est actif' },
        { q: 'Comment faire un ban temporaire sur Discord ?', a: 'Discord n’a pas d’option de durée pour les bans. Utilise /sanction tempban avec Kotbo : le bot bannit le compte et le débannit automatiquement à la fin du délai' },
        { q: 'Peut-on débannir quelqu’un sans connaître son pseudo actuel ?', a: 'Oui, à condition d’avoir son identifiant numérique Discord. Colle cet ID dans la barre de recherche de Paramètres du serveur › Bannissements ou dans /casier voir' },
      ],
    },
    en: {
      title: 'How to Unban Someone on Discord: Bans List and Appeals',
      h1: 'How to unban someone on Discord, and keep track of why',
      description:
        'How to unban someone on Discord through server settings, handle automatic tempbans, and connect unbans to a proper ban appeal flow with Kotbo.',
      lead: 'Sometimes a ban was a mistake, a hacked account got recovered, or enough time has passed for a second chance. Discord gives you a Bans list in server settings, but it has no timer for temporary bans, no appeal portal, and no way to notify the user when you lift a ban. Here is how to unban manually on Discord first, then how Kotbo handles timed bans and appeals',
      tldr: 'To unban someone on Discord, open Server Settings, go to Bans, search by username or user ID, and click Revoke Ban. Since Discord has no built-in timed bans or server ban appeals, Kotbo adds automatic /sanction tempban expiry and an appeal portal tied to each member’s case file.',
      sections: [
        {
          h2: 'Unbanning from Discord server settings',
          body: 'For a one-off unban, Discord’s built-in menu takes under a minute. You need the Ban Members permission on the server',
          steps: [
            { title: 'Open Server Settings', body: 'Click your server name in the top-left corner on desktop (or open the server menu on mobile) and pick Server Settings' },
            { title: 'Go to Bans', body: 'Scroll down the left sidebar to User Management and open Bans' },
            { title: 'Find the banned account', body: 'Click the user’s entry to read the ban reason saved at the time, then click Revoke Ban (or Unban on mobile)' },
            { title: 'Send a new invite if needed', body: 'Discord never notifies someone when they are unbanned. If you want them back, send them a fresh invite link yourself' },
          ],
        },
        {
          h2: 'Finding a banned user without their tag',
          body: 'Large servers pile up hundreds of bans over time, and users often change their username or display name after being banned',
          points: [
            'The search bar in Server Settings › Bans also matches a raw Discord user ID (the 17- to 19-digit number)',
            'Turn on Developer Mode under User Settings › Advanced so you can right-click profiles, mentions, or logged messages and choose Copy User ID',
            'Check your moderation log channel if you no longer see the account in mutual servers',
            'Remember that Discord’s Audit Log deletes entries after 45 days: if no ban reason was typed at the time, Discord won’t tell you who banned the user or why',
          ],
        },
        {
          h2: 'Temporary bans that expire on their own',
          body: 'A native Discord ban has no end date. If you want a 7-day or 30-day ban, you either set yourself a calendar reminder or let a bot manage the timer',
          commands: [
            { name: '/sanction tempban', body: 'Bans the user on Discord for the duration you enter (e.g. 7d, 1 month) with a required reason, then unbans them automatically when time runs out' },
            { name: '/casier voir', body: 'Opens the member’s full case file even while they are banned, using their Discord ID. On active timed sanctions in the Sanctions tab, a Revoke button lifts the Discord ban and closes the case' },
          ],
          points: [
            'If a moderator later issues a permanent ban or a longer tempban for the same user, Kotbo detects it and does not lift the ban early',
          ],
        },
        {
          h2: 'Connecting unbans to a ban appeal form',
          body: 'Without an appeal flow, banned users end up DMing random moderators or making alt accounts to ask what happened. Kotbo’s Ban appeals module, off by default under Security › Sanctions, gives them one structured path back',
          items: [
            { title: 'External Discord-authenticated form', body: 'Banned users sign in with Discord on your server’s public appeal page on dash.kotbo.fr and state their case' },
            { title: 'Staff review buttons', body: 'Appeals arrive in a private staff channel with Accept, Deny, Permanent deny, and More info buttons, and by default the issuing moderator can’t rule on their own sanction' },
            { title: 'Automatic unban and return invite', body: 'Accepting an appeal lifts the Discord ban right away and DMs the user a single-use invite back to the server' },
            { title: 'Optional identity check before unbanning', body: 'You can require a verification check on acceptance so an alt account doesn’t slip back in through an approved appeal' },
          ],
          links: [
            { href: '/en/blog/discord-ban-appeal-form', label: 'How to set up a Discord ban appeal form' },
            { href: '/en/blog/discord-ban-evasion', label: 'How to handle ban evasion and alt returns' },
          ],
        },
        {
          h2: 'Choosing the right unban path',
          body: 'Different situations call for different ways to lift a ban while keeping clean records',
          table: {
            caption: 'Comparison of Discord unban methods',
            headers: ['Situation', 'How to unban', 'Return invite', 'Record kept'],
            rows: [
              ['Quick mistake or direct agreement', 'Server Settings › Bans › Revoke Ban', 'Sent manually by staff', 'Audit Log entry kept for 45 days'],
              ['Timed punishment', '/sanction tempban (auto-unbans at expiry)', 'Not sent automatically', 'Saved in Kotbo case file as Resolved'],
              ['Approved user appeal', 'Accept button on a Kotbo ban appeal', 'Sent automatically by DM', 'Appeal form, verdict, and moderator kept'],
              ['Deleted Discord account', 'Clean up via Kotbo Ban hygiene', 'None (account no longer exists)', 'Audit entry and hygiene log'],
            ],
          },
        },
        {
          h2: 'Keeping the ban list clean and checking alts',
          body: 'Before lifting an old ban or letting the list grow unchecked, two quick checks keep moderation tidy',
          points: [
            'Kotbo’s Ban hygiene scans your server ban list daily for deleted Discord accounts (deleted_user_...) and gives staff a one-click button to purge them safely',
            'Run /casier voir with the user’s ID before unbanning to see if they have linked alt accounts that are still banned or active on the server',
            'Keep in mind that a Discord server ban targets an account ID rather than letting admins manage an IP ban list directly',
          ],
          links: [
            { href: '/en/blog/does-discord-ip-ban', label: 'How Discord IP bans actually work' },
          ],
        },
      ],
      faq: [
        { q: 'How do I unban someone on Discord mobile?', a: 'Open the server, tap the server name at the top, go to Settings › Bans, tap the banned user, and choose Unban' },
        { q: 'Does Discord notify someone when you unban them?', a: 'No. Discord sends no alert or invite when a ban is revoked, unless you message them yourself or accept a Kotbo ban appeal that DMs them a return link' },
        { q: 'Why can’t an unbanned user rejoin my Discord server?', a: 'Another account on the same network may still be banned on the server, the invite link may have expired, or a raid lock may currently be active on your server' },
        { q: 'How do I unban someone if they changed their Discord username?', a: 'Copy their numeric user ID from your mod logs or old mentions, then paste the ID into the search box inside Server Settings › Bans' },
        { q: 'Does Discord have temporary bans without a bot?', a: 'No. Native Discord bans stay until a moderator revokes them manually. Use /sanction tempban with Kotbo if you want bans to expire automatically' },
      ],
    },
  },
};
