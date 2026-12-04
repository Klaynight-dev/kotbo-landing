/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'restaurer-salon-supprime-discord', en: 'restore-deleted-discord-channel' },
  date: '2027-03-21',
  author: 'Kotbo',
  modules: ['logs'],
  series: 'security',
  text: {
    fr: {
      title: 'Restaurer un salon supprimé sur Discord : vérité et backup',
      h1: 'Peut-on restaurer un salon supprimé sur Discord ? Ce qui disparaît et comment l’éviter',
      description:
        'Peut-on récupérer un salon supprimé sur Discord ? Ce que Discord efface pour toujours, ce que garde le journal d’audit et comment restaurer avec /backup Kotbo.',
      lead: 'Un mauvais clic dans les paramètres du salon, ou un modérateur qui s’emporte, et #annonces ou #règlement disparaît d’un coup. Beaucoup d’admins cherchent une corbeille cachée ou écrivent au support Discord en espérant un retour en arrière. La réponse est nette : sans sauvegarde préalable, un salon supprimé sur Discord est perdu définitivement, messages compris. Voici ce qui reste visible malgré tout et comment /backup recrée un salon manquant',
      tldr: 'Discord n’a ni corbeille ni bouton Annuler pour un salon supprimé, et son support ne peut pas le récupérer. Le journal d’audit ne garde que le nom du salon et la personne qui l’a effacé. Sans bot, il faut tout recréer à la main. Avec /backup sur Kotbo, une restauration en mode sélectif recrée les salons disparus avec leur catégorie, sujet, slowmode et permissions, plus les messages récents si l’option était cochée',
      sections: [
        {
          h2: 'Peut-on récupérer un salon supprimé ?',
          body: 'Non, pas du côté de Discord. La suppression d’un salon textuel, vocal, forum ou d’une catégorie efface immédiatement son historique de messages, ses fils et ses permissions sur les serveurs de Discord',
          table: {
            caption: 'Ce qui reste disponible après la suppression d’un salon',
            headers: ['Élément', 'Discord seul', 'Avec /backup Kotbo (si sauvegardé avant)'],
            rows: [
              ['Nom et auteur de la suppression', 'Visible dans le journal d’audit', 'Visible aussi dans le log Salons Kotbo'],
              ['Catégorie, position, sujet, slowmode, NSFW', 'Effacés sans trace', 'Restaurés à l’identique'],
              ['Permissions par rôle et par membre', 'Effacées sans trace', 'Restaurées (si le rôle Kotbo est au-dessus)'],
              ['Historique des messages et fils', 'Perdu définitivement', 'Limité aux messages inclus si l’option était cochée'],
              ['Identifiant Discord du salon et webhooks', 'Détruits (nouvel ID à la recréation)', 'Nouvel ID créé, config Kotbo remappée'],
            ],
          },
        },
        {
          h2: 'Vérifier si le salon a vraiment disparu',
          body: 'Avant de tout reconstruire dans l’urgence, vérifie que le salon a bien été supprimé et pas seulement masqué pour ton compte',
          steps: [
            { title: 'Ouvre le journal d’audit Discord', body: 'Va dans Paramètres du serveur, Journal d’audit et filtre sur Suppression de salon : si aucune ligne n’apparaît, le salon existe encore' },
            { title: 'Déplie la catégorie', body: 'Un clic sur le nom de la catégorie cache les salons muets ou non lus : vérifie si elle n’est pas repliée' },
            { title: 'Contrôle la permission Voir le salon', body: 'Une modification sur @everyone ou un rôle staff peut retirer la visibilité d’un salon à tout le monde sauf au propriétaire' },
            { title: 'Vérifie la limite d’âge (NSFW)', body: 'Un salon marqué 18+ disparaît de la liste pour les comptes classés adolescents ou à l’âge non confirmé' },
          ],
          links: [
            { href: '/blog/salon-logs-discord', label: 'Journaliser chaque suppression de salon dans Kotbo' },
          ],
        },
        {
          h2: 'Reconstruire le salon à la main',
          body: 'Si tu n’avais aucune sauvegarde avant l’incident, la seule sortie est de recréer le salon manuellement en t’appuyant sur le journal d’audit et les éventuelles captures de ton staff',
          points: [
            'Note le nom exact et le type (texte, vocal, forum, annonces) affichés dans le journal d’audit ou dans le salon de logs Kotbo',
            'Recrée le salon dans la bonne catégorie puis repose les exceptions de permission rôle par rôle',
            'Rebranche chaque webhook et chaque réglage de bot qui pointait vers ce salon (logs, accueil, tickets, suggestions), car son ID Discord a changé',
          ],
        },
        {
          h2: 'Restaurer avec /backup sur Kotbo',
          body: 'Si une sauvegarde existait avant la suppression sur dash.kotbo.fr (page Sauvegardes) ou via /backup, tu peux recréer uniquement le salon manquant sans tout écraser sur le serveur',
          commands: [
            { name: '/backup list', body: 'Affiche les sauvegardes disponibles avec leur date, leur ID et le nombre de salons enregistrés' },
            { name: '/backup restore id:<id> mode_complet:false', body: 'Lance une restauration sélective : pour chaque rôle ou salon déjà présent, clique sur Ignorer tout afin que Kotbo recrée seulement le salon supprimé' },
          ],
          points: [
            'Remonte le rôle de Kotbo tout en haut de la liste des rôles avant de restaurer : il ne peut réappliquer que les permissions situées sous son rôle',
            'La restauration remet le nom, le type, la catégorie, la position, le sujet, le statut NSFW, le mode lent, le débit vocal et les surcharges de permissions',
          ],
        },
        {
          h2: 'Sauvegardes automatiques et limites',
          body: 'Kotbo planifie aussi une sauvegarde automatique quotidienne à 2 h du matin (heure de Paris, sans les messages, dans la limite de 3 copies automatiques conservées). Ces copies partagent le quota global du serveur',
          items: [
            { title: 'Quota et archivage JSON', body: 'Le plan Gratuit limite le serveur à 2 sauvegardes actives au total (et /backup plafonne l’ensemble à 3 sur le plan Plus). Exporte tes copies avec /backup export id:<id> (jusqu’à 25 Mo en JSON) puis libère de la place : tu pourras réimporter un fichier de 8 Mo maximum via /backup import fichier:<fichier>' },
            { title: 'Option messages à la création', body: 'Par défaut, inclure_messages est désactivé sur /backup create. Quand tu l’actives, Kotbo garde jusqu’à 50 messages récents par salon textuel (sur 15 jours avec la commande, ou 1 à 90 jours depuis le dashboard)' },
          ],
          links: [
            { href: '/blog/sauvegarde-serveur-discord', label: 'Guide complet de sauvegarde et export JSON avec Kotbo' },
          ],
        },
        {
          h2: 'Éviter la prochaine suppression',
          body: 'Une fois le salon rétabli, réduis le risque qu’une erreur humaine ou un compte compromis recommence',
          points: [
            'Retire la permission Gérer les salons des rôles qui n’en ont pas besoin au quotidien',
            'Active l’exigence 2FA pour la modération dans les paramètres de sécurité Discord',
            'Active l’événement Salons dans la page Journaux de Kotbo pour savoir tout de suite quel compte a supprimé un salon',
            'Active le retrait d’urgence des droits admin (Filtres, Bots et admins) dans Kotbo pour bloquer un compte staff piraté qui enchaîne les suppressions',
          ],
          links: [
            { href: '/blog/anti-nuke-discord-compte-staff-pirate', label: 'Configurer l’anti-nuke Kotbo contre les suppressions en série' },
          ],
        },
      ],
      faq: [
        {
          q: 'Le support Discord peut-il restaurer un salon supprimé ?',
          a: 'Non. Une fois qu’un salon est supprimé sur Discord, il n’existe aucun moyen côté utilisateur ni côté support Discord de le récupérer ou de restaurer ses messages',
        },
        {
          q: 'Où voir qui a supprimé un salon sur Discord ?',
          a: 'Ouvre Paramètres du serveur, Journal d’audit et filtre sur Suppression de salon. Si le module Journaux Discord de Kotbo est actif avec l’événement Salons, l’alerte apparaît aussi directement dans ton salon de logs avec l’auteur',
        },
        {
          q: 'La commande /backup de Kotbo écrase-t-elle mes autres salons ?',
          a: 'Pas en mode sélectif (par défaut). Kotbo demande pour les rôles et salons existants si tu veux Ignorer ou Remplacer : clique sur Ignorer tout pour ne recréer que les salons manquants',
        },
        {
          q: 'Peut-on récupérer les messages d’un salon supprimé ?',
          a: 'Sans sauvegarde incluant les messages faite avant la suppression, non. Avec /backup create inclure_messages:true, Kotbo conserve jusqu’à 50 messages récents par salon textuel, mais les anciens fils et pièces jointes expirées restent hors portée',
        },
        {
          q: 'Pourquoi un bot recrée-t-il un salon avec un nouvel ID ?',
          a: 'L’API Discord génère un nouvel identifiant unique à chaque création de salon. Il faut donc rebrancher les webhooks externes, tandis que Kotbo remappe automatiquement ses propres modules lors d’une restauration sur le même serveur',
        },
      ],
    },
    en: {
      title: 'Restore a Deleted Discord Channel: What’s Possible',
      h1: 'Can you restore a deleted Discord channel? What is lost and how /backup prevents it',
      description:
        'Can you recover a deleted Discord channel? What Discord deletes permanently, what stays in audit logs, and how Kotbo /backup restores channels and permissions.',
      lead: 'One wrong click in channel settings, or a moderator going rogue, and #announcements or #rules vanishes in a second. Many server owners hunt for a hidden trash folder or contact Discord Support hoping for a rollback. Without a prior backup, a deleted Discord channel and its chat history are gone for good. Here is what stays traceable and how Kotbo /backup restores missing channels',
      tldr: 'Discord has no trash bin or undo button for deleted channels, and Discord Support cannot recover them. The Audit Log only keeps the channel name and who deleted it. Without a bot backup, you rebuild everything by hand. With Kotbo’s /backup, selective restore recreates missing channels with their category, topic, slowmode, and permission overrides, plus recent messages if enabled beforehand',
      sections: [
        {
          h2: 'Can you recover a deleted channel?',
          body: 'Not through Discord itself. Deleting a text, voice, forum, or category channel immediately erases its message history, threads, pins, and permission overrides on Discord’s servers',
          table: {
            caption: 'What survives after a Discord channel is deleted',
            headers: ['Item', 'Discord alone', 'With a prior Kotbo /backup'],
            rows: [
              ['Channel name and who deleted it', 'Shown in Server Audit Log', 'Also logged in Kotbo’s Channels log event'],
              ['Category, order, topic, slowmode, NSFW', 'Erased permanently', 'Restored identically'],
              ['Role and member permission overrides', 'Erased permanently', 'Restored (with Kotbo’s role above target roles)'],
              ['Chat history and threads', 'Lost forever', 'Limited to recent messages if saved with messages on'],
              ['Channel ID and webhooks', 'Destroyed (new ID if rebuilt)', 'New ID created, Kotbo settings remapped'],
            ],
          },
        },
        {
          h2: 'Check if the channel was really deleted',
          body: 'Before rebuilding from scratch, verify that the channel is actually gone rather than hidden for your account',
          steps: [
            { title: 'Open the Server Audit Log', body: 'Go to Server Settings, Audit Log, and filter by Channel Delete: if no entry appears, the channel still exists' },
            { title: 'Expand collapsed categories', body: 'Clicking a category header collapses muted or read channels: check whether it is simply folded away' },
            { title: 'Inspect View Channel permissions', body: 'A quick edit on @everyone or a staff role can hide a channel from almost everyone except the server owner' },
            { title: 'Check age restriction gates', body: 'Channels marked Age-Restricted (18+) disappear for accounts classed as teen or unconfirmed' },
          ],
          links: [
            { href: '/en/blog/discord-logs-bot', label: 'Send every channel deletion alert to a Kotbo logs channel' },
          ],
        },
        {
          h2: 'Rebuild a deleted channel by hand',
          body: 'If you had no backup before the deletion, your only option is rebuilding the channel manually using the Audit Log and any staff screenshots',
          points: [
            'Grab the exact channel name and type (text, voice, forum, announcement) from the Audit Log or Kotbo’s channel logs',
            'Create a fresh channel under the right category, then reapply role and member permission overrides',
            'Reconnect external webhooks and update any bot settings tied to the old channel ID (welcome messages, logs, ticket panels, or suggestion channels)',
          ],
        },
        {
          h2: 'Restore missing channels with /backup',
          body: 'If you saved a snapshot beforehand on dash.kotbo.fr (Backups page) or via /backup, Kotbo can recreate only the deleted channel without wiping the rest of your server',
          commands: [
            { name: '/backup list', body: 'Lists available server backups with creation date, backup ID, and channel count' },
            { name: '/backup restore id:<id> mode_complet:false', body: 'Starts a selective restore: when Kotbo prompts on existing roles and channels, click Ignorer tout (Ignore all) so it only recreates what is missing' },
          ],
          points: [
            'Drag Kotbo’s role to the top of your role list before restoring so it can apply every channel permission override below it',
            'Kotbo restores the channel name, type, parent category, position, topic, NSFW flag, slowmode, voice bitrate/user limit, and permission overrides',
          ],
        },
        {
          h2: 'Automatic backups and JSON exports',
          body: 'Kotbo also schedules a daily automatic backup at 02:00 Europe/Paris (without messages, keeping up to three automatic copies). Automatic and manual snapshots share the same server backup slots',
          items: [
            { title: 'Backup slots and JSON archives', body: 'The Free plan allows up to 2 saved backups at once (and /backup caps total slots at 3 on Plus). Run /backup export id:<id> to download a JSON file (up to 25 MB), delete old snapshots, and re-import files up to 8 MB anytime with /backup import fichier:<file>' },
            { title: 'Saving recent messages', body: 'Message snapshots are off by default on /backup create. Turning inclure_messages on saves up to 50 recent messages per text channel (from the last 15 days via the command, or 1 to 90 days when created from the dashboard)' },
          ],
          links: [
            { href: '/en/blog/discord-server-backup-restore', label: 'Full guide to Discord server backups and JSON exports' },
          ],
        },
        {
          h2: 'Prevent accidental or rogue deletions',
          body: 'Once your channel is back up, tighten access so a single misclick or hijacked mod account cannot wipe channels silently',
          points: [
            'Remove Manage Channels from staff roles that do not need to create or delete rooms daily',
            'Require 2FA for moderation in Discord Server Settings so hijacked accounts cannot delete channels',
            'Enable the Channels event in Kotbo’s Logs page so staff see deletions immediately with the executor name',
            'Turn on emergency admin removal (Filters, Bots and admins) in Kotbo to strip Administrator roles during rapid burst deletions',
          ],
          links: [
            { href: '/en/blog/discord-anti-nuke-compromised-staff', label: 'Stop compromised staff deletions with Kotbo anti-nuke' },
          ],
        },
      ],
      faq: [
        {
          q: 'Can Discord Support restore a deleted channel?',
          a: 'No. Once a channel is deleted on Discord, neither server owners nor Discord Support can roll it back or recover its message history',
        },
        {
          q: 'How do I see who deleted a Discord channel?',
          a: 'Open Server Settings, Audit Log, and filter by Channel Delete. If Kotbo’s Discord logs module has the Channels event enabled, the deletion and executor also post straight to your logs channel',
        },
        {
          q: 'Will Kotbo /backup overwrite my existing channels?',
          a: 'Not when you use selective restore (the default). Kotbo prompts you on existing roles and channels to ignore or replace each item: click Ignorer tout (Ignore all) to recreate only the deleted channel',
        },
        {
          q: 'Can I recover messages from a deleted Discord channel?',
          a: 'Without a backup taken before deletion, no. If you created a Kotbo backup with message inclusion turned on, Kotbo saves up to 50 recent messages per text channel, though older threads and expired attachments cannot be restored',
        },
        {
          q: 'Why does a restored Discord channel get a new ID?',
          a: 'Discord assigns a brand-new unique snowflake ID whenever any channel is created. External webhooks need to be pointed to the new channel, while Kotbo remaps its own module settings when restoring on the same server',
        },
      ],
    },
  },
};
