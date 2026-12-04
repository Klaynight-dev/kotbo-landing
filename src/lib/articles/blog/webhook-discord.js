/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'webhook-discord', en: 'discord-webhook-guide' },
  date: '2027-03-13',
  author: 'Kotbo',
  modules: ['logs'],
  series: 'discord',
  text: {
    fr: {
      title: 'Webhook Discord : créer, utiliser et sécuriser l’URL',
      h1: 'Webhook Discord : comment le créer, l’utiliser et réagir si l’URL fuite',
      description:
        'Créer un webhook Discord en quelques clics, limites par salon, risques si l’URL fuite (contournement AutoMod, spam) et bonnes pratiques avec l’audit Kotbo.',
      lead: 'Un webhook Discord sert à envoyer des messages automatiques dans un salon précis depuis un service externe, un dépôt GitHub ou un script, sans créer de bot complet. Comme son URL contient directement le jeton d’accès secret, la moindre fuite suffit à faire parler quelqu’un dans ton serveur à ta place. Voici comment en créer un proprement, ses limites exactes et comment le sécuriser',
      tldr: 'Un webhook Discord s’ajoute dans les paramètres d’un salon (Intégrations, jusqu’à 15 webhooks par salon). Son URL fait office de mot de passe : quiconque la récupère peut poster des messages ou @everyone sans passer par l’AutoMod, et Discord ne propose pas de bouton pour régénérer le jeton sans supprimer le webhook. Audite régulièrement tes salons avec /audit sur Kotbo',
      sections: [
        {
          h2: 'Qu’est-ce qu’un webhook Discord',
          body: 'Un webhook entrant est une adresse HTTPS liée à un salon précis. Quand une application lui envoie une requête POST en JSON, Discord affiche le message avec le nom et l’avatar choisis pour ce webhook',
          points: [
            'Discord accepte jusqu’à 15 webhooks par salon et 1 000 webhooks au total sur un serveur',
            'Chaque message suit les plafonds classiques de Discord : 2 000 caractères de texte et jusqu’à 10 embeds par envoi',
            'À l’inverse d’un bot, un webhook ne lit jamais le chat, ne réagit pas aux commandes slash et n’apparaît pas dans la liste des membres',
          ],
          links: [
            { href: '/blog/creer-embed-discord', label: 'Construire des embeds Discord sans coder' },
          ],
        },
        {
          h2: 'Créer un webhook pas à pas',
          body: 'Tu peux créer et copier l’adresse d’un webhook directement depuis l’interface de Discord en moins d’une minute',
          steps: [
            { title: 'Ouvre les intégrations du salon', body: 'Clique sur la roue crantée à côté du salon cible, puis ouvre l’onglet Intégrations et clique sur Webhooks' },
            { title: 'Crée le webhook', body: 'Clique sur Nouveau webhook, donne-lui un nom clair qui indique son origine (ex. GitHub-Prod) et choisis un avatar' },
            { title: 'Copie l’URL secrète', body: 'Clique sur Copier l’URL du webhook. L’adresse prend la forme https://discord.com/api/webhooks/ID/TOKEN' },
            { title: 'Colle l’URL dans un secret serveur', body: 'Range-la dans une variable d’environnement ou les secrets de ton outil, jamais dans du code JavaScript public côté navigateur ni dans un dépôt Git ouvert' },
          ],
        },
        {
          h2: 'Pourquoi une URL fuitée est risquée',
          body: 'Le jeton contenu à la fin de l’URL donne les mêmes droits d’écriture que le webhook lui-même, sans connexion utilisateur ni vérification par mot de passe',
          table: {
            caption: 'Ce qu’un attaquant peut faire avec une URL de webhook récupérée',
            headers: ['Action possible avec l’URL', 'Explication technique', 'Conséquence sur le serveur'],
            rows: [
              ['Poster sans compte sur le serveur', 'Une simple requête POST suffit depuis n’importe quelle IP', 'Spam continu même si l’attaquant est banni du serveur'],
              ['Contourner les filtres AutoMod', 'Les webhooks ne passent pas par une session membre classique', 'Liens de phishing ou mots interdits publiés en clair'],
              ['Mentionner @everyone ou @here', 'Par défaut les mentions sont actives sauf champ allowed_mentions vide', 'Notification de masse à toute heure sur le salon'],
              ['Supprimer le webhook lui-même', 'Une requête HTTP DELETE sur l’URL détruit le webhook', 'Coupure brutale de tes alertes ou journaux'],
            ],
          },
        },
        {
          h2: 'Sécuriser un webhook existant',
          body: 'Contrairement aux jetons de bot dans le Portail Développeur, Discord ne propose pas de bouton pour réinitialiser le token d’un webhook en gardant la même adresse. Si une URL apparaît dans une capture d’écran ou un commit public, agis aussitôt',
          points: [
            'Supprime immédiatement le webhook compromis dans Paramètres du serveur puis Intégrations, ce qui rend l’ancienne URL invalide instantanément',
            'Recrée un nouveau webhook dédié, copie sa nouvelle URL et mets à jour les secrets de ton application',
            'Limite la permission Gérer les webhooks aux seuls administrateurs de confiance : un compte qui possède ce droit peut poser un webhook discret pour contourner l’AutoMod',
            'Dans tes scripts, ajoute "allowed_mentions": { "parse": [] } au payload JSON si le webhook ne doit jamais déclencher de mention',
          ],
          links: [
            { href: '/blog/ajouter-bot-discord-serveur', label: 'Limiter les permissions sensibles à l’ajout d’un bot' },
          ],
        },
        {
          h2: 'Auditer les webhooks avec Kotbo',
          body: 'Sur un serveur ancien, les vieux webhooks s’accumulent dans des salons oubliés. Kotbo t’aide à repérer ceux qui traînent et à séparer ce qui entre de ce qui sort',
          items: [
            { title: 'Détection dans /audit', body: 'La commande /audit inspecte les webhooks du serveur : elle signale quand il y en a plus de 10, liste ceux qui publient dans des salons visibles par @everyone, et alerte sur les bots qui détiennent Gérer les webhooks' },
            { title: 'Embeds sans exposer d’URL', body: 'Pour envoyer des annonces ou messages structurés depuis le staff sans distribuer d’URL secrète, passe par le créateur d’embeds du dashboard plutôt que par un webhook partagé' },
            { title: 'Webhooks sortants dans Kotbo', body: 'À l’inverse des webhooks Discord qui reçoivent des messages, la page Webhooks sortants (en bêta) du dashboard Kotbo envoie les événements du serveur vers ton propre backend ou n8n (jusqu’à 10 cibles), avec signature cryptographique, rotation du secret et journal des envois sur 30 jours' },
          ],
          links: [
            { href: '/blog/salon-logs-discord', label: 'Configurer les logs Discord sur Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment trouver ou retrouver l’URL d’un webhook Discord ?',
          a: 'Ouvre les paramètres du salon concerné ou les Paramètres du serveur, va dans Intégrations puis Webhooks, déplie le webhook voulu et clique sur Copier l’URL du webhook. Il faut la permission Gérer les webhooks',
        },
        {
          q: 'Peut-on réinitialiser le lien d’un webhook Discord sans le supprimer ?',
          a: 'Non. Discord ne propose pas de bouton de régénération de token sur les webhooks de salon. Pour invalider une URL qui a fuité, supprime le webhook et crées-en un nouveau',
        },
        {
          q: 'Un webhook Discord peut-il ping @everyone ?',
          a: 'Oui par défaut, si le contenu contient @everyone ou @here et que le script n’a pas restreint allowed_mentions dans son JSON. Pense à bloquer les mentions côté script et côté permissions du salon quand c’est possible',
        },
        {
          q: 'Combien de webhooks peut-on créer sur un salon Discord ?',
          a: 'Discord limite chaque salon à 15 webhooks maximum (et 1 000 webhooks pour l’ensemble du serveur). Au-delà de 15 dans un même salon, l’API renvoie une erreur',
        },
        {
          q: 'Pourquoi un bot ou un membre avec Gérer les webhooks est-il risqué ?',
          a: 'Parce qu’un webhook publie sans passer par un compte membre et contourne l’AutoMod natif. Un compte compromis qui possède Gérer les webhooks peut créer un point d’entrée pour spammer ou publier des arnaques',
        },
      ],
    },
    en: {
      title: 'Discord Webhooks: Setup, Limits and Security Risks',
      h1: 'Discord webhooks: how to create one, secure the URL, and react to a leak',
      description:
        'How to create and use a Discord webhook, channel limits, why leaked webhook URLs bypass AutoMod, how to rotate a compromised URL, and auditing with Kotbo.',
      lead: 'A Discord webhook gives external tools, CI pipelines, or monitoring scripts a direct way to post into a channel without building a full bot. Because the URL itself carries the secret token, leaking that single link lets anyone post into your server from outside. Here is how webhooks work, their hard limits, and how to lock them down',
      tldr: 'Create an incoming Discord webhook under Channel Settings, Integrations, Webhooks (up to 15 per channel). Treat the URL like a password: anyone with it can post messages or @everyone pings while bypassing AutoMod, and rotating a leaked URL requires deleting the webhook and creating a new one. Use Kotbo /audit to catch stale or exposed webhooks',
      sections: [
        {
          h2: 'How a Discord webhook works',
          body: 'An incoming webhook is an HTTPS endpoint bound to one channel. Any application that sends a JSON POST request to that URL posts a message under the webhook’s custom name and avatar',
          points: [
            'Discord caps webhooks at 15 per channel and 1,000 per server',
            'Messages follow standard payload limits: 2,000 characters for content and up to 10 embeds per request',
            'Unlike a bot, an incoming webhook cannot read chat, listen for slash commands, or appear in the member list',
          ],
          links: [
            { href: '/en/blog/discord-embed-builder', label: 'Build Discord embeds without writing code' },
          ],
        },
        {
          h2: 'Create a Discord webhook step by step',
          body: 'Anyone with the Manage Webhooks permission can set one up from the Discord client in under a minute',
          steps: [
            { title: 'Open channel integrations', body: 'Click the gear icon next to the target channel, select Integrations, then open Webhooks' },
            { title: 'Create the webhook', body: 'Click New Webhook, give it a clear name tied to the tool (for example Deploy-Alerts), and pick an avatar' },
            { title: 'Copy the secret URL', body: 'Click Copy Webhook URL. It follows the format https://discord.com/api/webhooks/ID/TOKEN' },
            { title: 'Store it as a server secret', body: 'Put the URL in environment variables or a secret manager, never in frontend JavaScript, mobile builds, or public repositories' },
          ],
        },
        {
          h2: 'What happens if a webhook URL leaks',
          body: 'Discord validates only the token inside the URL. No Discord login, server membership, or two-factor code is checked when a request hits it',
          table: {
            caption: 'Impact of an exposed Discord webhook URL',
            headers: ['Action available with the URL', 'Why it works', 'Effect on your server'],
            rows: [
              ['Post without joining the server', 'Direct HTTP POST from any IP', 'Banned attackers can keep spamming the channel'],
              ['Bypass AutoMod filters', 'Webhooks do not send through a normal member gateway session', 'Blocked links and scam phrases appear in chat'],
              ['Trigger @everyone or @here', 'Mentions parse automatically unless allowed_mentions is restricted', 'Mass pings wake members at any hour'],
              ['Delete the webhook', 'An HTTP DELETE request on the URL removes it', 'Your legitimate alerts stop silently'],
            ],
          },
        },
        {
          h2: 'Locking down webhook mentions and access',
          body: 'Discord does not offer an in-place Rotate Token button on channel webhooks. If a link shows up in a screenshot, log file, or Git commit, replace the webhook right away',
          points: [
            'Delete the leaked webhook immediately under Server Settings, Integrations so the old URL stops working on the spot',
            'Create a fresh webhook in the same channel and update the environment secret in your external service',
            'Restrict Manage Webhooks to trusted admins: any compromised account or bot with that permission can plant a hidden webhook to bypass AutoMod',
            'Set "allowed_mentions": { "parse": [] } in automated alert payloads so bug stack traces or user strings never trigger accidental @everyone pings',
          ],
          links: [
            { href: '/en/blog/how-to-add-a-bot-to-discord-server', label: 'Limit sensitive permissions when adding a bot' },
          ],
        },
        {
          h2: 'Auditing webhooks and outgoing hooks',
          body: 'Long-running servers often collect forgotten webhooks across public channels. Kotbo helps audit those endpoints and covers outgoing integrations safely',
          items: [
            { title: 'Spot exposed hooks with /audit', body: 'Running /audit inspects every server webhook, warns when there are more than 10, highlights webhooks sitting in channels visible to @everyone, and flags third-party bots holding Manage Webhooks' },
            { title: 'Post embeds without sharing URLs', body: 'When staff just need formatted announcements, use Kotbo’s dashboard embed builder instead of passing raw webhook URLs around' },
            { title: 'Signed outgoing webhooks in Kotbo', body: 'If you want Discord server events sent out to your own backend instead, Kotbo’s Outgoing webhooks page (in beta) supports up to 10 outgoing targets with signed payloads, secret rotation, and a 30-day delivery log' },
          ],
          links: [
            { href: '/en/blog/discord-logs-bot', label: 'Set up Discord event logs with Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I rotate or reset a Discord webhook URL?',
          a: 'You cannot regenerate a channel webhook’s token in place. Open Server Settings, Integrations, Webhooks, delete the compromised webhook immediately, then create a new one and update your app with the new URL',
        },
        {
          q: 'Can a Discord webhook bypass AutoMod?',
          a: 'Yes. Because webhook requests do not pass through a regular member message session, standard keyword and link AutoMod rules can miss them, which is why protecting Manage Webhooks and webhook URLs matters',
        },
        {
          q: 'How many webhooks can one Discord channel have?',
          a: 'Discord caps each channel at 15 webhooks and each server at 1,000 webhooks total. Creating a 16th webhook in the same channel returns API error 30007',
        },
        {
          q: 'How do I stop a Discord webhook from pinging @everyone?',
          a: 'Include "allowed_mentions": { "parse": [] } in your JSON payload when sending alerts, and disable Mention @everyone in the channel permissions where the webhook posts',
        },
        {
          q: 'Should I put a Discord webhook URL in a GitHub repo or frontend app?',
          a: 'Never. Automated scrapers scan public repositories and client bundles for discord.com/api/webhooks links within minutes and abuse them for spam',
        },
      ],
    },
  },
};
