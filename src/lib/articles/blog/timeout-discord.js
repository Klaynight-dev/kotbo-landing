/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'timeout-discord', en: 'discord-timeout' },
  date: '2027-01-25',
  author: 'Kotbo',
  modules: ['sanctions'],
  series: 'discord',
  text: {
    fr: {
      title: 'Timeout Discord : limites et différence avec un rôle mute',
      h1: 'Timeout Discord : comment l’utiliser, ses limites et quand préférer un rôle mute',
      description:
        'Comprendre le timeout Discord (exclusion temporaire) : ce qu’il bloque, le plafond de 28 jours, la différence avec un rôle mute et les outils de Kotbo.',
      lead: 'Avant l’arrivée du timeout natif, rendre un membre muet sur Discord demandait de créer un rôle Mute et de bloquer ses permissions dans chaque salon, avec le risque qu’il quitte et revienne pour contourner la sanction. Le timeout règle ça d’un clic, mais il impose ses propres limites. Voici comment choisir entre timeout, rôle mute et mise en quarantaine',
      tldr: 'Le timeout Discord (exclusion temporaire) empêche un membre d’écrire, de réagir et de parler en vocal jusqu’à 28 jours maximum, même s’il quitte puis revient. Pour dépasser 28 jours ou isoler quelqu’un dans un salon précis tout en lui laissant un accès support, il faut soit le renouvellement automatique de /sanction to, soit une quarantaine par rôle (/sanction jail).',
      sections: [
        {
          h2: 'Comment fonctionne le timeout Discord',
          body: 'Sur Discord, le timeout s’appelle Exclusion temporaire. Tout membre qui possède la permission Modérer des membres (et un rôle placé au-dessus de la cible) peut l’appliquer d’un clic droit',
          items: [
            { title: 'Ce qui est bloqué', body: 'Le membre ne peut plus envoyer de messages dans les salons ni dans les fils, ajouter de réactions, rejoindre ou parler en vocal, ni utiliser les boutons et commandes d’applications' },
            { title: 'Ce qui reste visible', body: 'Il continue de lire tous les salons auxquels ses rôles lui donnent accès et voit un compte à rebours affiché en bas de son écran' },
            { title: 'Durées natives', body: 'L’interface Discord propose 60 secondes, 5 minutes, 10 minutes, 1 heure, 1 jour et 1 semaine. Via un bot, l’API Discord accepte jusqu’à 28 jours maximum' },
            { title: 'Résistance aux départs', body: 'L’exclusion est attachée au compte sur le serveur : si le membre quitte puis revient avec une nouvelle invitation, le timeout reste actif jusqu’à sa fin' },
          ],
        },
        {
          h2: 'Limites du timeout face au rôle mute',
          body: 'Le timeout remplace le rôle mute classique dans la majorité des cas quotidiens, mais quatre contraintes techniques obligent encore certains serveurs à garder un rôle dédié',
          points: [
            'Plafond de 28 jours : Discord refuse toute exclusion plus longue en une seule fois',
            'Tout ou rien sur le serveur : impossible de couper la parole dans le général tout en laissant le membre répondre dans un salon de tickets ou d’appel',
            'Aucun effet sur les administrateurs : Discord interdit d’exclure temporairement un membre qui possède la permission Administrateur, ni un membre dont le rôle le plus haut dépasse celui du modérateur ou du bot',
            'Impossible sur un membre déjà parti : un timeout ne s’applique qu’à un compte actuellement présent sur le serveur',
          ],
          links: [
            { href: '/outils/permissions-discord', label: 'Calculer les permissions d’un rôle ou d’un bot Discord' },
          ],
        },
        {
          h2: 'Tableau comparatif des trois options',
          body: 'Choisis le mécanisme adapté au besoin réel de ton staff plutôt que d’empiler un rôle mute partout par habitude',
          table: {
            caption: 'Comparaison entre timeout Discord natif, timeout prolongé Kotbo et quarantaine par rôle',
            headers: ['Critère', 'Timeout Discord natif', 'Kotbo /sanction to', 'Rôle mute / Kotbo Jail'],
            rows: [
              ['Durée maximale', '1 semaine (client) / 28 jours (API)', 'Illimitée (renouvelé auto par tranches)', 'Illimitée ou avec échéance'],
              ['Contournable en quittant', 'Non, persiste au retour', 'Non, persiste au retour', 'Non si réappliqué au retour (Jail Kotbo)'],
              ['Accès à un salon support', 'Bloqué partout', 'Bloqué partout', 'Possible (salon dédié uniquement)'],
              ['Réglage des salons', 'Aucun', 'Aucun', 'Refus sur tous les salons sauf quarantaine'],
              ['Levée automatique', 'Oui', 'Oui', 'Oui avec /sanction jail et une durée'],
            ],
          },
        },
        {
          h2: 'Gérer les timeouts sans limite avec Kotbo',
          body: 'Quand un serveur utilise une vraie échelle de sanctions, le timeout natif suffit rarement seul parce qu’il ne laisse aucune trace claire au-delà des 45 jours du journal d’audit et bloque à 28 jours',
          commands: [
            { name: '/sanction to', body: 'Applique une exclusion temporaire avec membre, duree et raison obligatoire. Si la durée dépasse 28 jours (par exemple 2 mois), Kotbo découpe par tranches de 27 jours et renouvelle l’exclusion automatiquement jusqu’au terme' },
            { name: '/sanction tableau', body: 'Enchaîne les paliers d’un barème (les tableaux par défaut Spam et Insultes appliquent des timeouts de 1 h, 12 h, 24 h ou 3 jours avant l’expulsion)' },
            { name: '/casier voir', body: 'Montre les timeouts actifs et passés d’un membre ; le bouton Révoquer dans l’onglet Sanctions lève l’exclusion avant la fin et marque la sanction résolue' },
          ],
        },
        {
          h2: 'Quand utiliser la quarantaine par rôle',
          body: 'Si tu veux isoler un membre pour discuter avec lui dans un salon privé avant de trancher, ou le couper de tout le serveur sauf d’un canal d’explication, le timeout bloque aussi ses réponses. C’est le cas où la quarantaine par rôle prend le relais',
          steps: [
            { title: 'Crée le rôle et le salon de quarantaine', body: 'Lance /protection jail setup (ou active-le dans le dashboard) : Kotbo crée le rôle Jail, masque tous les salons pour ce rôle et peut créer un salon #quarantaine dédié' },
            { title: 'Place un membre en quarantaine', body: 'Utilise /sanction jail avec membre, raison et une duree optionnelle (ex. 30m, 2h, 7d ; vide pour une quarantaine sans fin). Kotbo retire ses rôles et les mémorise' },
            { title: 'Résiste aux sorties du serveur', body: 'Si le membre quitte puis revient pendant sa quarantaine, Kotbo réapplique le rôle Jail dès son arrivée au lieu de lui rendre ses accès' },
            { title: 'Libère le membre', body: 'À la fin de la durée prévue ou avec /sanction unjail, Kotbo retire la quarantaine et lui rend ses rôles d’origine' },
          ],
          links: [
            { href: '/blog/sanctions-discord-warn-mute-ban', label: 'Construire une échelle warn, timeout, kick et ban' },
          ],
        },
      ],
      faq: [
        { q: 'Quelle est la durée maximale d’un timeout sur Discord ?', a: 'Dans l’application Discord, le menu s’arrête à 1 semaine. Via l’API ou un bot, Discord plafonne le timeout à 28 jours maximum. Avec /sanction to, Kotbo renouvelle l’exclusion automatiquement si tu saisis une durée plus longue' },
        { q: 'Un membre en timeout peut-il lire les salons ou ouvrir un ticket ?', a: 'Il peut toujours lire les salons auxquels il a déjà accès, mais il ne peut plus cliquer sur les boutons ni envoyer de messages nulle part. Pour qu’il puisse répondre dans un salon dédié au staff, utilise une quarantaine par rôle (/sanction jail)' },
        { q: 'Que se passe-t-il si un membre en timeout quitte et rejoint le serveur ?', a: 'Le timeout reste actif. Discord conserve l’horodatage de fin sur le serveur et le membre reste muet en revenant' },
        { q: 'Pourquoi je ne peux pas timeout quelqu’un sur Discord ?', a: 'Trois causes reviennent : la cible a un rôle égal ou supérieur au tien (ou à celui du bot), elle possède la permission Administrateur, ou tu n’as pas la permission Modérer des membres' },
        { q: 'Comment enlever un timeout avant la fin ?', a: 'Fais clic droit sur le membre dans Discord puis Retirer l’exclusion temporaire, ou clique sur Révoquer depuis son /casier voir dans Kotbo' },
      ],
    },
    en: {
      title: 'Discord Timeout Explained: Limits vs a Mute Role',
      h1: 'Discord timeout: how it works, its 28-day limit, and when a mute role still wins',
      description:
        'How Discord timeouts work, what they block, the 28-day cap, when you still need a mute or quarantine role, and how Kotbo extends timeouts automatically.',
      lead: 'Before Discord added native timeouts, muting a disruptive user meant maintaining a Muted role with channel overwrites everywhere and watching people dodge it by leaving and rejoining. Timeouts fix that in one click, yet they come with strict limits. Here is when a native timeout is enough, and when a role-based quarantine works better',
      tldr: 'Discord’s native timeout blocks a member from messaging, reacting, or joining voice for up to 28 days and stays active if they leave and rejoin. When you need longer durations or want someone isolated to a single support channel instead of silenced everywhere, use Kotbo’s auto-renewing /sanction to or /sanction jail.',
      sections: [
        {
          h2: 'How Discord’s native timeout works',
          body: 'Any moderator with the Timeout Members (Moderate Members) permission and a higher role than the target can time someone out right from the member list',
          items: [
            { title: 'What it blocks', body: 'Timed-out members cannot send messages in channels or threads, add reactions, speak or join voice and stage channels, or trigger buttons and app commands' },
            { title: 'What stays open', body: 'They can still read channels they already have access to, and Discord shows a countdown banner at the bottom of their screen' },
            { title: 'Built-in duration limits', body: 'The desktop and mobile menus stop at 60 seconds, 5 minutes, 10 minutes, 1 hour, 1 day, and 1 week. Bots using Discord’s API can set up to 28 days' },
            { title: 'Leave-and-rejoin protection', body: 'Timeouts attach to the member’s ID on that server: leaving and rejoining through a fresh invite does not clear the timer' },
          ],
        },
        {
          h2: 'Where timeout stops and mute roles help',
          body: 'Native timeouts handle most everyday cooldowns, but four technical limits explain why servers still keep role-based mutes or quarantines around',
          points: [
            'Hard 28-day cap: Discord rejects any single timeout longer than 28 days',
            'Server-wide only: you cannot silence someone in general chat while letting them reply in a ticket or appeal channel',
            'Cannot target admins or higher roles: Discord blocks timeouts on anyone with the Administrator permission or a role at or above the moderator’s or bot’s highest role',
            'Requires the member to be in the server: you cannot apply a native timeout to an ID that already left',
          ],
          links: [
            { href: '/en/tools/discord-permissions-calculator', label: 'Calculate Discord role and bot permissions' },
          ],
        },
        {
          h2: 'Comparing timeout, mute and quarantine',
          body: 'Pick the tool based on whether the user needs a short cooldown, a long exclusion, or a private channel to talk to staff',
          table: {
            caption: 'Comparison between Discord timeout, Kotbo extended timeout, and role quarantine',
            headers: ['Feature', 'Native Discord Timeout', 'Kotbo /sanction to', 'Mute role / Kotbo Jail'],
            rows: [
              ['Maximum length', '1 week (UI) / 28 days (API)', 'Unlimited (auto-renewed in chunks)', 'Unlimited or timed'],
              ['Survives leave and rejoin', 'Yes', 'Yes', 'Yes with Kotbo Jail persistence'],
              ['Can talk in a support channel', 'No (blocked everywhere)', 'No (blocked everywhere)', 'Yes (quarantine channel only)'],
              ['Channel overwrites required', 'None', 'None', 'Hide channels except quarantine'],
              ['Expires automatically', 'Yes', 'Yes', 'Yes when a duration is set'],
            ],
          },
        },
        {
          h2: 'Extending and logging timeouts with Kotbo',
          body: 'Discord’s Audit Log drops entries after 45 days and never builds a member history. Kotbo keeps every timeout in the member’s case file and removes the 28-day ceiling',
          commands: [
            { name: '/sanction to', body: 'Times out a present member with a duration and required reason. For durations past 28 days, Kotbo applies 27-day chunks and renews the timeout automatically until the full duration ends' },
            { name: '/sanction tableau', body: 'Steps through progressive sanction tables (the default Spam and Insults tables move through 1-hour, 12-hour, 24-hour, and 3-day timeouts before kicking)' },
            { name: '/casier voir', body: 'Shows all active and past timeouts for a member; clicking Revoke in the Sanctions tab clears the Discord timeout early and marks the sanction resolved' },
          ],
        },
        {
          h2: 'When a role quarantine is the better fit',
          body: 'If your staff wants to pull a member out of public chat while still letting them answer questions in one private channel, a native timeout will block them from clicking buttons or replying too. Kotbo’s Jail system covers that case',
          steps: [
            { title: 'Provision the Jail role and channel', body: 'Run /protection jail setup: it creates the Jail role, hides every channel from it, and can create a dedicated quarantine channel' },
            { title: 'Quarantine the member', body: 'Use /sanction jail with a reason and optional duration (for example 30m, 2h, or 7d). Kotbo strips and saves their existing roles until release' },
            { title: 'Prevent leave-rejoin dodging', body: 'If a quarantined member leaves and rejoins, Kotbo immediately reapplies the Jail role instead of letting welcome roles restore access' },
            { title: 'Release automatically or by hand', body: 'When the duration ends or staff runs /sanction unjail, Kotbo removes Jail and restores the member’s saved roles' },
          ],
          links: [
            { href: '/en/blog/how-to-warn-someone-on-discord', label: 'Build a warn, timeout, kick and ban ladder' },
          ],
        },
      ],
      faq: [
        { q: 'What is the maximum Discord timeout length?', a: 'Discord’s client menu caps at 1 week, and bots using Discord’s API cap at 28 days. Kotbo’s /sanction to gets around this by automatically renewing the timeout in 27-day chunks until your full duration expires' },
        { q: 'Can a timed-out member still read channels or open a ticket?', a: 'They can read channels they already have permission to view, but they cannot send messages or click ticket buttons anywhere. Use /sanction jail if you want them to reply in a private channel' },
        { q: 'Does leaving and rejoining remove a Discord timeout?', a: 'No. Discord stores the timeout expiry on the server, so if they rejoin before it ends, the timeout stays active' },
        { q: 'Why does Discord say I cannot time someone out?', a: 'Either the user has the Administrator permission, their highest role is equal to or above yours (or the bot’s), or your role lacks Moderate Members' },
        { q: 'How do I remove a timeout early on Discord?', a: 'Right-click the user and choose Remove Timeout, or open their /casier voir in Kotbo and click Revoke on the active timeout' },
      ],
    },
  },
};
