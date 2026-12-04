/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'message-depart-discord', en: 'discord-goodbye-message' },
  date: '2027-03-15',
  author: 'Kotbo',
  modules: ['welcome_goodbye'],
  series: 'community',
  text: {
    fr: {
      title: 'Message de départ Discord : public ou en salon logs ?',
      h1: 'Message d’au revoir sur Discord : quand l’afficher en public ou le garder en logs',
      description:
        'Configurer un message de départ Discord avec Kotbo : quand publier un au revoir public, quand le limiter aux logs staff et quelles variables utiliser.',
      lead: 'Beaucoup de fondateurs activent un salon #départs en même temps que #bienvenue par symétrie, puis réalisent un mois plus tard qu’il décourage les nouveaux arrivants. Discord n’envoie aucun message d’au revoir natif : il faut donc choisir volontairement entre une annonce publique et une trace discrète réservée à ton équipe',
      tldr: 'Discord n’a aucun message de départ intégré. Avec Kotbo, tu peux soit publier un message texte personnalisé via Bienvenue et départs (onglet Départs), soit enregistrer chaque sortie uniquement dans ton salon de logs modération avec l’invitation d’origine et la durée de présence',
      sections: [
        {
          h2: 'Discord envoie-t-il un message de départ ?',
          body: 'Non. Dans Paramètres du serveur > Vue d’ensemble, le salon des messages système ne publie que des messages d’arrivée aléatoires et des annonces de boost. Quand un membre quitte le serveur, Discord n’écrit rien dans aucun salon public. Seuls les expulsions et bannissements laissent une entrée temporaire dans le Journal d’audit',
          points: [
            'Un départ volontaire passe totalement inaperçu sans bot ou sans salon de logs',
            'Les membres qui partent juste après un tirage ou une sanction ne laissent aucune trace sans journalisation',
            'Pour avertir le staff ou la communauté, un bot écoute l’événement de sortie et écrit le message à l’endroit choisi',
          ],
        },
        {
          h2: 'Salon public ou salon de logs staff ?',
          body: 'Avant de configurer un texte, demande-toi qui a vraiment besoin de voir les départs. Sur un gros serveur, afficher chaque départ en public produit souvent l’effet inverse de l’effet recherché',
          table: {
            caption: 'Public ou logs privés : choisir selon la taille et le style du serveur',
            headers: ['Situation du serveur', 'Choix conseillé', 'Pourquoi ce choix fonctionne'],
            rows: [
              ['Petit groupe (moins de 80 habitués)', 'Message public dans #général ou #départs', 'Tout le monde se connaît, savoir qu’un proche quitte évite les quiproquos'],
              ['Serveur communautaire ou gaming (150+)', 'Logs privés staff uniquement', 'Un fil rempli de « X a quitté » donne une image de désertion aux nouveaux'],
              ['Serveur avec concours ou vérif d’entrée', 'Logs privés staff uniquement', 'Les comptes jetables qui repartent après un giveaway ne polluent pas le chat'],
              ['Serveur avec tensions ou drama fréquent', 'Logs privés staff uniquement', 'Évite les départs théâtraux et les commentaires en public sur un membre parti'],
            ],
          },
          links: [
            { href: '/blog/message-bienvenue-discord', label: 'Régler le message de bienvenue, la carte et le fil d’accueil' },
          ],
        },
        {
          h2: 'Activer le message de départ dans Kotbo',
          body: 'Si tu veux un au revoir visible dans un salon dédié ou général, tout se règle sur dash.kotbo.fr, page Bienvenue et départs, onglet Départs',
          steps: [
            { title: 'Active l’interrupteur Départs', body: 'Tu peux allumer les départs indépendamment du message de bienvenue ou de l’auto-rôle' },
            { title: 'Choisis le salon cible', body: 'Sélectionne un salon dédié comme #départs, ou ton salon staff si tu veux un simple texte sans embed de log' },
            { title: 'Rédige un texte court sans image', body: 'Contrairement à l’accueil et aux boosts, le message de départ envoie uniquement du texte. Cinq modèles prêts à l’emploi sont proposés dans le formulaire' },
            { title: 'Préfère {username} à {user}', body: 'Une mention {user} d’un compte déjà parti s’affiche parfois en @utilisateur-inconnu sur mobile après vidage du cache. Utilise plutôt {username} ou {displayName}' },
          ],
        },
        {
          h2: 'Variables utiles et modèles discrets',
          body: 'Kotbo remplace automatiquement les balises au moment du départ et neutralise les mentions @everyone ou @here qui auraient été glissées dans un pseudo',
          items: [
            { title: '{username} / {pseudo}', body: 'Le nom d’utilisateur Discord du compte parti, lisible même après son départ' },
            { title: '{displayName} / {nom}', body: 'Le pseudo qu’il portait sur ton serveur avant de partir' },
            { title: '{memberCount} / {membres}', body: 'Le nombre de membres restant après le départ' },
            { title: 'Exemple sobre à copier', body: '« {displayName} ({username}) a quitté {server}. Nous sommes maintenant {memberCount} membres »' },
          ],
        },
        {
          h2: 'Passer par les Logs Discord pour le staff',
          body: 'Pour la majorité des serveurs ouverts au public, le module Logs Discord (gratuit dans Kotbo) remplace avantageusement le salon #départs. À chaque sortie, l’événement member_leave poste un embed complet dans ton salon privé de modération',
          points: [
            'Affiche l’invitation utilisée à l’arrivée et le créateur de cette invitation (utile pour repérer les vagues de faux comptes)',
            'Calcule la durée de présence exacte sur le serveur avant le départ',
            'Ajoute un bouton direct vers la fiche du membre pour vérifier s’il avait un mute ou un ticket en cours',
          ],
          links: [
            { href: '/blog/salon-logs-discord', label: 'Organiser les salons de logs Discord par catégorie' },
            { href: '/blog/contournement-ban-discord', label: 'Repérer les retours après sanction ou départ suspect' },
          ],
        },
      ],
      faq: [
        {
          q: 'Est-ce que Discord envoie un message quand quelqu’un quitte un serveur ?',
          a: 'Non. Discord propose un message système uniquement pour les arrivées et les boosts. Il faut un bot pour annoncer un départ en salon ou le consigner dans un salon de logs',
        },
        {
          q: 'Comment activer un message d’au revoir avec Kotbo ?',
          a: 'Ouvre dash.kotbo.fr, va dans Bienvenue et départs > onglet Départs, active la fonction, choisis le salon et écris ton message avec des variables comme {username} ou {displayName}',
        },
        {
          q: 'Faut-il afficher les départs dans un salon public sur Discord ?',
          a: 'Sur un petit serveur privé où tout le monde se connaît, oui. Sur un serveur communautaire de plus d’une centaine de membres, garde plutôt les départs dans un salon de logs réservé au staff',
        },
        {
          q: 'Pourquoi le message affiche parfois un identifiant ou @inconnu avec {user} ?',
          a: 'Une fois que le membre a quitté le serveur, Discord ne garde pas toujours son profil en cache chez tous les utilisateurs qui lisent le salon. Utiliser {username} ou {displayName} évite cet affichage',
        },
        {
          q: 'Quelle information donne le log de départ de Kotbo en plus d’un simple texte ?',
          a: 'L’événement member_leave du module Logs Discord indique le code d’invitation utilisé à l’origine, la personne qui l’a créé, la durée de présence du membre et un accès direct à sa fiche modération',
        },
      ],
    },
    en: {
      title: 'Discord Goodbye Message: Public Channel or Mod Logs?',
      h1: 'Discord goodbye messages: when to announce leaves publicly vs log them privately',
      description:
        'Set up a Discord goodbye message with Kotbo: when a public leave channel works, when staff-only member_leave logs are better, and which variables to use.',
      lead: 'Many server owners set up a #goodbyes channel next to #welcome out of habit, only to notice a month later that it looks like a wall of people leaving. Discord has no built-in goodbye message at all, so choosing between a public farewell and a private staff log is a deliberate community design call',
      tldr: 'Discord never posts native leave messages. With Kotbo, you can either post a custom text farewell under Welcome & goodbyes (Goodbyes tab) or keep departures inside your private mod logs with invite source and time-on-server details',
      sections: [
        {
          h2: 'Does Discord send goodbye messages?',
          body: 'No. In Server Settings > Overview, Discord’s system messages channel only covers random join lines and boost notifications. When a member leaves voluntarily, Discord posts nothing in public channels, and only kicks or bans show up temporarily in the Audit Log',
          points: [
            'Voluntary leaves leave zero trace in chat unless a bot listens for member removals',
            'Giveaway hoppers or muted members who leave and rejoin go unnoticed without logging',
            'A bot lets you decide whether departures belong in public chat, a dedicated channel or staff logs',
          ],
        },
        {
          h2: 'Public goodbye vs private staff logs',
          body: 'Before writing a farewell template, decide who actually benefits from seeing every departure. On growing servers, public leave feeds tend to hurt morale more than they help',
          table: {
            caption: 'When to post public goodbyes vs private staff logs',
            headers: ['Server type', 'Recommended setup', 'Why it works better'],
            rows: [
              ['Small close-knit group (under 80 regulars)', 'Public message in #general or #goodbyes', 'Everyone knows each other, so seeing someone leave avoids confusion'],
              ['Public community or gaming hub (150+)', 'Staff-only log channel', 'A steady stream of “X left” lines makes active servers look shrinking'],
              ['Servers running giveaways or invite drives', 'Staff-only log channel', 'Drive-by alt accounts leaving after a draw stay out of public view'],
              ['Servers dealing with drama or ban evasion', 'Staff-only log channel', 'Removes the stage for dramatic exits and keeps attention on moderation'],
            ],
          },
          links: [
            { href: '/en/blog/discord-welcome-message', label: 'Configure welcome messages, avatar cards and welcome threads' },
          ],
        },
        {
          h2: 'Set up a goodbye message in Kotbo',
          body: 'When a public farewell fits your community, everything lives on dash.kotbo.fr inside Welcome and goodbyes under the Goodbyes tab',
          steps: [
            { title: 'Turn on the Goodbyes toggle', body: 'Leave announcements run independently from welcome messages and auto roles' },
            { title: 'Pick the target channel', body: 'Choose a public channel like #goodbyes, or a quiet staff channel if you prefer plain one-line text over a log embed' },
            { title: 'Write a short text message', body: 'Unlike welcome and boost announcements, goodbye messages are text-only with no generated banner card. Five starter presets are built into the tab' },
            { title: 'Use {username} instead of {user}', body: 'Pinging a member who already left with {user} can render as @unknown-user on clients without cached data. {username} or {displayName} stays readable' },
          ],
        },
        {
          h2: 'Safe variables and clean templates',
          body: 'Kotbo swaps placeholders when the member leaves and strips mass mentions such as @everyone or @here from user-controlled nicknames before posting',
          items: [
            { title: '{username}', body: 'The departing account’s Discord username, readable even after they leave' },
            { title: '{displayName}', body: 'The display name the member used on your server' },
            { title: '{memberCount}', body: 'Updated server member count after the departure' },
            { title: 'Clean template to copy', body: '“{displayName} ({username}) left {server}. We are now at {memberCount} members”' },
          ],
        },
        {
          h2: 'Track leaves silently in Discord Logs',
          body: 'For most public communities, Kotbo’s free Discord logs module is a better home for departures than a public channel. Every leave triggers a member_leave embed in your private mod log channel',
          points: [
            'Shows which invite code the member joined with and who created that invite',
            'Calculates exact stay duration on the server before leaving',
            'Includes a button straight to the member’s moderation dossier so staff spot mute evasion or repeat leavers fast',
          ],
          links: [
            { href: '/en/blog/discord-logs-bot', label: 'Structure your Discord log channels by event type' },
            { href: '/en/blog/discord-ban-evasion', label: 'Spot members leaving and rejoining to dodge sanctions' },
          ],
        },
      ],
      faq: [
        {
          q: 'Does Discord send a message when someone leaves a server?',
          a: 'No. Discord only sends native system messages for joins and server boosts. You need a bot to post a goodbye message or log member departures',
        },
        {
          q: 'How do I set up a Discord goodbye message with Kotbo?',
          a: 'Open dash.kotbo.fr, go to Welcome and goodbyes > Goodbyes, turn the toggle on, select your channel and enter text using variables such as {username} or {displayName}',
        },
        {
          q: 'Should I put a goodbye channel in public view?',
          a: 'Only on smaller servers where regulars know one another. On larger public servers, leave announcements belong in private staff logs so newcomers do not see a constant exit stream',
        },
        {
          q: 'Why does {user} sometimes show @unknown-user in leave messages?',
          a: 'Once an account leaves the server, Discord clients that have not cached that profile fall back to a raw mention or unknown label. Using {username} or {displayName} avoids that issue',
        },
        {
          q: 'What extra context does Kotbo’s leave log show?',
          a: 'The member_leave log event includes the original invite code, invite creator, total time spent on the server and a shortcut button to the member’s moderation dossier',
        },
      ],
    },
  },
};
