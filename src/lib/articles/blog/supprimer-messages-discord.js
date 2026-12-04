/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'supprimer-messages-discord', en: 'bulk-delete-discord-messages' },
  date: '2027-03-20',
  author: 'Kotbo',
  modules: ['logs'],
  series: 'discord',
  text: {
    fr: {
      title: 'Supprimer des messages Discord en masse (/clear)',
      h1: 'Supprimer des messages en masse sur Discord : /clear, limite des 14 jours et logs',
      description:
        'Supprimer des messages en masse sur Discord : options natives, limite de 14 jours de l’API Discord, commande /clear de Kotbo, /channel clear et logs du staff.',
      lead: 'Après un raid de spam ou un hors-sujet dans un salon d’annonces, cliquer sur la corbeille message par message prend vite dix minutes. Discord n’intègre pourtant aucune commande native pour effacer les 50 derniers messages d’un salon. Voici ce que Discord sait faire sans bot, pourquoi tous les bots bloquent au bout de 14 jours et comment utiliser /clear, /channel clear et les journaux de Kotbo',
      tldr: 'Discord n’offre pas de commande /clear native : sans bot, tu supprimes à la main ou au moment d’un bannissement (jusqu’à 7 jours pour un membre précis). L’API Discord limite la suppression en masse à 100 messages par appel et interdit d’effacer d’un coup des messages de plus de 14 jours. Kotbo ajoute /clear (avec filtre par membre) et /channel clear pour repartir à zéro sur les vieux salons, tout en journalisant chaque purge',
      sections: [
        {
          h2: 'Les options natives de Discord',
          body: 'Sans bot installé, Discord ne propose que trois méthodes manuelles, chacune avec une portée différente',
          items: [
            { title: 'Suppression un par un (avec Maj)', body: 'Survole un message et maintiens la touche Maj en cliquant sur la corbeille pour supprimer sans fenêtre de confirmation. Pratique pour 5 messages, pénible au-delà' },
            { title: 'Effacer lors d’un bannissement', body: 'Quand tu bannis un compte, Discord propose de supprimer son historique récent sur tout le serveur (de la dernière heure jusqu’aux 7 derniers jours)' },
            { title: 'Dupliquer puis supprimer le salon', body: 'Cloner le salon garde ses permissions et sa place, puis supprimer l’ancien salon vide tout l’historique. En revanche, l’identifiant du salon change : les webhooks, messages épinglés et réglages de bots liés à l’ancien ID cassent' },
          ],
        },
        {
          h2: 'La règle des 14 jours de l’API Discord',
          body: 'Si tu te demandes pourquoi aucun bot Discord sérieux ne supprime 500 messages vieux de six mois en une seconde, la limite vient directement de l’API de Discord, pas du bot',
          table: {
            caption: 'Limites techniques de suppression selon la méthode',
            headers: ['Méthode', 'Messages par action', 'Âge maximal des messages', 'Ce qui est conservé'],
            rows: [
              ['Ban Discord natif', 'Tout l’historique d’un compte', '7 jours maximum', 'Messages des autres membres'],
              ['API bulkDelete (/clear)', '1 à 100 messages par commande', '14 jours stricts', 'Messages > 14 jours et salon intact'],
              ['Suppression unitaire par bot', '1 message par requête (lent)', 'Illimité', 'ID du salon et messages épinglés'],
              ['Clonage du salon (/channel clear)', 'Tout le salon d’un coup', 'Illimité', 'Permissions et position (nouvel ID)'],
            ],
          },
          links: [
            { href: '/blog/permissions-discord-expliquees', label: 'Vérifier les permissions Gérer les messages et salons' },
          ],
        },
        {
          h2: 'Nettoyer un salon avec /clear',
          body: 'Kotbo embarque la commande /clear, réservée aux membres qui ont la permission Gérer les messages dans Discord. Elle s’exécute de façon discrète (réponse visible uniquement par le modérateur)',
          commands: [
            { name: '/clear nombre:<1-100>', body: 'Supprime les derniers messages du salon textuel actuel (entre 1 et 100), en ignorant automatiquement ceux qui dépassent 14 jours' },
            { name: '/clear nombre:<1-100> membre:@pseudo', body: 'Récupère un lot récent dans le salon (jusqu’à deux fois le nombre demandé, plafonné à 100 messages lus) et ne supprime que les messages de ce membre vieux de moins de 14 jours' },
          ],
          points: [
            'Vérifie que le rôle de Kotbo possède la permission Gérer les messages sur le salon ciblé',
            'Si tous les messages visés ont plus de 14 jours, Kotbo répond qu’aucun message éligible n’a été trouvé au lieu d’afficher une erreur brute',
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Bloquer le spam avant d’avoir à nettoyer le salon' },
          ],
        },
        {
          h2: 'Vider un historique de plus de 14 jours',
          body: 'Quand un salon de test, de tickets fermés ou de commandes accumule des milliers de messages depuis des mois, /clear ne peut plus les atteindre. La commande /channel clear de Kotbo automatise le clonage propre du salon',
          steps: [
            { title: 'Vérifie tes dépendances avant de vider', body: 'Note les webhooks du salon, les messages épinglés utiles et vérifie si ce salon sert de salon de logs ou d’accueil dans Kotbo, car son ID Discord va changer' },
            { title: 'Lance /channel clear', body: 'Accessible avec la permission Gérer les salons. Kotbo clone le salon avec sa position exacte et ses permissions, supprime l’ancien salon et poste une confirmation dans le nouveau' },
            { title: 'Mets à jour les liens vers le nouveau salon', body: 'Rebranche éventuellement ton webhook ou tes règles qui pointaient vers l’ancien identifiant' },
          ],
        },
        {
          h2: 'Garder une trace dans les logs',
          body: 'Une suppression en masse efface les preuves d’une dispute ou cache l’erreur d’un modérateur si personne ne la suit. Discord note seulement le volume et l’auteur dans le journal d’audit pendant 45 jours',
          items: [
            { title: 'Événement Suppression en masse dans Kotbo', body: 'Dès qu’un /clear ou toute autre purge a lieu, Kotbo relie l’entrée du journal d’audit au modérateur, liste les auteurs estimés d’après les messages en cache et publie un résumé dans ton salon de logs' },
            { title: 'Consultation sur le dashboard', body: 'Chaque purge remonte aussi dans la page Journaux de dash.kotbo.fr pour garder un historique consultable au-delà de la limite du journal d’audit Discord' },
          ],
          links: [
            { href: '/blog/salon-logs-discord', label: 'Configurer un salon de logs par événement' },
          ],
        },
      ],
      faq: [
        {
          q: 'Pourquoi /clear ne supprime-t-il pas les messages vieux de plus de 14 jours ?',
          a: 'C’est une restriction de l’API Discord : le point d’accès de suppression en masse rejette tout message datant de plus de 14 jours. Pour vider un vieux salon d’un coup, utilise /channel clear qui recrée le salon à l’identique',
        },
        {
          q: 'Combien de messages peut-on supprimer d’un coup sur Discord ?',
          a: 'L’API de suppression en masse de Discord accepte jusqu’à 100 messages par requête. Avec /clear, tu saisis un nombre entre 1 et 100 et peux filtrer sur un membre précis',
        },
        {
          q: 'Y a-t-il une commande Discord native pour supprimer les messages ?',
          a: 'Non. Discord ne propose pas de commande slash intégrée de purge. Sans bot, il faut supprimer message par message (Maj + clic pour aller plus vite), purger via un bannissement (jusqu’à 7 jours) ou cloner le salon',
        },
        {
          q: 'Peut-on supprimer uniquement les messages d’un seul membre ?',
          a: 'Oui. Avec Kotbo, ajoute le filtre membre à /clear pour n’effacer que ses messages récents dans le salon actuel, ou utilise le nettoyage d’historique lors d’un bannissement Discord',
        },
        {
          q: 'Les messages supprimés par /clear apparaissent-ils dans les logs ?',
          a: 'Oui. Si le journal des suppressions en masse est actif dans Kotbo, le salon de logs reçoit le nombre de messages supprimés, le salon concerné, le modérateur et la répartition des auteurs en cache',
        },
      ],
    },
    en: {
      title: 'Bulk Delete Discord Messages: /clear & 14-Day Cap',
      h1: 'How to bulk delete Discord messages: /clear, the 14-day API limit, and audit logs',
      description:
        'How to mass delete Discord messages: native options, the 14-day API bulk delete cap, Kotbo’s /clear and /channel clear commands, and bulk deletion logs.',
      lead: 'After a spam burst or off-topic flood, clicking the trash icon message by message takes forever. Yet Discord ships no built-in command to wipe the last 50 messages in a channel. Here is what Discord handles natively, why every bot hits the 14-day wall, and how Kotbo’s /clear, /channel clear, and bulk delete logs work together',
      tldr: 'Discord has no native /clear command: without a bot you can only Shift-delete messages one by one, wipe up to 7 days of one user’s history on ban, or clone the channel. Discord’s bulk-delete API caps at 100 messages per call and blocks anything older than 14 days. Kotbo provides /clear (with optional member filtering), /channel clear for older histories, and bulk-delete logging',
      sections: [
        {
          h2: 'Built-in cleanup options in Discord',
          body: 'Without adding a bot, Discord gives moderators three manual ways to remove messages, each built for a different situation',
          items: [
            { title: 'Shift-click delete', body: 'Hover over a message and hold Shift while clicking the trash icon to skip the confirmation pop-up. Fine for five messages, exhausting for fifty' },
            { title: 'Delete message history on ban', body: 'Banning a user lets you purge their messages server-wide from the last hour up to the last 7 days' },
            { title: 'Clone and delete the channel', body: 'Cloning keeps permissions and channel order, while deleting the old channel drops the whole chat history. Downside: the channel ID changes, breaking webhooks, pins, and bot references' },
          ],
        },
        {
          h2: 'Why Discord blocks bulk delete at 14 days',
          body: 'Bots do not impose the two-week cutoff on purpose. Discord’s own bulk-delete API endpoint rejects every message older than 14 days',
          table: {
            caption: 'Discord message cleanup limits by method',
            headers: ['Method', 'Messages per action', 'Message age limit', 'What stays intact'],
            rows: [
              ['Native ban history wipe', 'All messages from one user', 'Up to 7 days', 'Everyone else’s messages'],
              ['Bulk delete API (/clear)', '1 to 100 messages per call', '14 days max', 'Older messages and channel ID'],
              ['Single-message bot loop', '1 message per API request (slow)', 'No limit', 'Channel ID and pinned messages'],
              ['Channel clone (/channel clear)', 'Entire channel history', 'No limit', 'Permissions and position (new ID)'],
            ],
          },
          links: [
            { href: '/en/blog/discord-permissions-explained', label: 'Check Manage Messages and Manage Channels permissions' },
          ],
        },
        {
          h2: 'Mass deleting messages with /clear',
          body: 'Kotbo includes /clear for moderators holding the Manage Messages permission. The confirmation reply is ephemeral so only the moderator sees it',
          commands: [
            { name: '/clear', body: 'Pick the number of messages to delete (1 to 100) in the current text channel. Kotbo skips anything older than 14 days automatically' },
            { name: '/clear (with member filter)', body: 'Select a specific member alongside the count (up to 100): Kotbo scans a recent batch (up to twice your count, capped at 100) and deletes only their messages under 14 days old' },
          ],
          points: [
            'Make sure Kotbo’s role has Manage Messages in that channel before running the command',
            'If every fetched message is past the 14-day limit, Kotbo tells you cleanly instead of failing with a raw API error',
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Stop spam automatically with AutoMod' },
          ],
        },
        {
          h2: 'Wiping messages older than 14 days',
          body: 'When an old bot-spam or staging channel holds thousands of messages from months ago, /clear cannot reach them. Kotbo’s /channel clear handles the channel-reset route in one command',
          steps: [
            { title: 'Check pins and webhooks first', body: 'Replacing a channel creates a brand-new channel ID, so note any webhooks, pinned messages, or Kotbo log/welcome channel settings tied to it' },
            { title: 'Run /channel clear', body: 'Requires Manage Channels. Kotbo clones the channel in the same position with its permissions, deletes the old channel, and posts a confirmation in the fresh one' },
            { title: 'Reconnect dependent integrations', body: 'Point any webhooks or module settings to the newly created channel if needed' },
          ],
        },
        {
          h2: 'Logging every bulk deletion',
          body: 'Bulk purges wipe chat context fast, which can hide mistakes or rogue moderator actions if nothing records them. Discord’s audit log stores only the count and actor for around 45 days',
          items: [
            { title: 'Bulk delete log embed', body: 'When a bulk deletion fires, Kotbo reads Discord’s audit log to identify who ran the purge, tallies cached message authors, and posts a summary in your logs channel' },
            { title: 'Searchable dashboard history', body: 'Purge events also appear on the Logs page of dash.kotbo.fr so staff can review past cleanups without digging through Discord settings' },
          ],
          links: [
            { href: '/en/blog/discord-logs-bot', label: 'Set up per-event Discord logs in Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'Why won’t Discord bots bulk delete messages older than 14 days?',
          a: 'Discord’s bulk-delete API endpoint strictly blocks messages older than 14 days. To clear a channel’s older history all at once, use /channel clear to clone and replace the channel',
        },
        {
          q: 'How many messages can you bulk delete on Discord at once?',
          a: 'Discord allows up to 100 messages per bulk-delete API request. With Kotbo’s /clear, pick any count from 1 to 100 and optionally filter to a single member',
        },
        {
          q: 'Is there a built-in /clear command on Discord?',
          a: 'No. Discord does not include a native bulk-delete slash command. Without a bot, you have to Shift-delete individual messages, purge up to 7 days of history when banning a user, or clone the channel',
        },
        {
          q: 'How do I delete all messages from one user in a channel?',
          a: 'Pass the member filter to Kotbo’s /clear to remove their recent messages (under 14 days) in that channel, or use Discord’s ban dialog to wipe up to 7 days of their messages server-wide',
        },
        {
          q: 'Does /clear show up in Discord audit logs and bot logs?',
          a: 'Yes. Discord records bulk deletions in Server Audit Logs, and Kotbo posts the moderator, channel, total count, and cached author breakdown to your logs channel and dashboard',
        },
      ],
    },
  },
};
