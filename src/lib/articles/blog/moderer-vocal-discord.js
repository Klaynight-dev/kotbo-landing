/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'moderer-vocal-discord', en: 'discord-voice-moderation' },
  date: '2027-03-08',
  author: 'Kotbo',
  modules: ['sanctions'],
  series: 'security',
  text: {
    fr: {
      title: 'Modérer un salon vocal Discord : mute, soundboard et logs',
      h1: 'Comment modérer les salons vocaux sur Discord : mute serveur, soundboard, droits et logs',
      description:
        'Modérer les salons vocaux Discord : mute et sourdine serveur, blocage du soundboard, salons de conférence, timeouts et logs vocaux détaillés avec Kotbo.',
      lead: 'Contrairement aux salons textuels, l’AutoMod de Discord n’écoute pas l’audio : aucun bot ne filtre automatiquement un cri ou une soundboard en direct. Modérer un salon vocal repose sur des permissions propres, des actions rapides en cas de débordement et des journaux vocaux capables de montrer qui est entré, qui a coupé un micro et qui a déplacé un membre',
      tldr: 'La modération vocale sur Discord passe d’abord par les permissions du salon (couper la soundboard, exiger le Push-to-Talk, séparer écoute et parole ou utiliser un salon de conférence), puis par le mute serveur ou le timeout en cas d’abus. Kotbo complète ces réglages avec des timeouts prolongés (/sanction to), des salons vocaux temporaires gérés par panneau et cinq journaux vocaux dédiés',
      sections: [
        {
          h2: 'Permissions vocales à régler d’avance',
          body: 'La plupart des incidents en vocal viennent de droits laissés ouverts sur @everyone dans des salons qui n’en ont pas besoin. Quelques réglages dans Paramètres du serveur > Rôles ou dans les permissions d’un salon vocal évitent 80 % des interventions',
          items: [
            {
              title: 'Utiliser la soundboard et les sons externes',
              body: 'Désactive Utiliser la soundboard (et Utiliser des sons externes) sur @everyone dans les salons sérieux, d’aide ou d’événement pour éviter le spam sonore en plein échange',
            },
            {
              title: 'Détection de la voix vs Push-to-Talk',
              body: 'Décocher Utiliser la détection de la voix sur un salon force l’Appuyer-pour-parler (Push-to-Talk), utile dans les grands vocaux où les micros ouverts saturent',
            },
            {
              title: 'Orateur prioritaire',
              body: 'Accorde Orateur prioritaire aux animateurs et modérateurs pour baisser automatiquement le volume des autres participants quand ils prennent la parole',
            },
            {
              title: 'Salons de conférence (Stage)',
              body: 'Pour une FAQ, une réunion publique ou un tournoi, crée un salon de conférence : le public entre muet et lève la main pour recevoir la parole',
            },
          ],
        },
        {
          h2: 'Mute serveur, sourdine et timeout',
          body: 'Quand un membre perturbe un vocal, quatre actions natives existent au clic droit sur son pseudo, selon la gravité et les permissions accordées à ton staff',
          table: {
            caption: 'Actions de modération vocale sur Discord',
            headers: ['Action', 'Permission requise', 'Effet réel'],
            rows: [
              ['Mute serveur (Couper le micro)', 'Couper le micro des membres', 'Empêche le membre de parler dans tous les vocaux du serveur'],
              ['Sourdine serveur', 'Mettre en sourdine des membres', 'Empêche aussi d’entendre les autres dans tous les vocaux'],
              ['Déplacer / Déconnecter', 'Déplacer des membres', 'Envoie vers un autre vocal (ex. AFK) ou coupe la connexion'],
              ['Exclusion temporaire (Timeout)', 'Modérer des membres', 'Déconnecte et bloque tout retour en vocal jusqu’à 28 jours'],
            ],
          },
          points: [
            'La hiérarchie des rôles s’applique : un modérateur ne peut pas mute ni déplacer un membre ayant un rôle égal ou supérieur au sien, ni un administrateur',
            'Un mute serveur reste collé au compte même si le membre change de salon : pense à le retirer ou à privilégier un timeout daté pour éviter les oublis',
          ],
          links: [
            { href: '/blog/timeout-discord', label: 'Voir comment le timeout coupe aussi l’accès vocal' },
          ],
        },
        {
          h2: 'Le trou noir du journal d’audit vocal',
          body: 'Quand un incident éclate en vocal après le départ du perturbateur, le journal d’audit natif de Discord montre vite ses limites',
          points: [
            'Discord n’enregistre ni les connexions, ni les déconnexions volontaires, ni les changements de salon dans son journal d’audit',
            'Les entrées Déplacer un membre et Déconnecter un membre du journal d’audit n’indiquent jamais quel membre a été visé : Discord regroupe seulement un compteur par modérateur',
            'Un mute serveur laisse une trace dans le journal d’audit, mais aucun historique regroupé sur la fiche du membre avec ses avertissements précédents',
          ],
          links: [
            { href: '/blog/salon-logs-discord', label: 'Configurer un salon de logs par type d’événement' },
          ],
        },
        {
          h2: 'Suivre le vocal avec les logs Kotbo',
          body: 'Dans Kotbo, la page Journaux du dashboard propose cinq événements vocaux à activer ou router vers un salon staff séparé (avec la possibilité d’ignorer les salons AFK ou trop bruyants)',
          items: [
            {
              title: 'Connexion et déconnexion vocale',
              body: 'Enregistre chaque entrée et chaque sortie avec le salon et la durée exacte de la session vocale',
            },
            {
              title: 'Déplacements et déconnexions forcées',
              body: 'Quand Kotbo déclenche l’action, l’auteur exact est affiché. Si l’action vient d’un clic droit dans Discord, Kotbo croise la hausse du compteur d’audit et n’affiche un modérateur que si le lot est sans ambiguïté, pour ne jamais accuser à tort',
            },
            {
              title: 'Modération vocale (mute et sourdine serveur)',
              body: 'Dès qu’un modérateur coupe le micro ou met en sourdine serveur un membre par clic droit, Kotbo publie l’événement avec le modérateur, la cible et la raison',
            },
            {
              title: 'Actions de panneau vocal temporaire',
              body: 'Chaque verrouillage, expulsion ou bannissement effectué depuis un salon vocal temporaire peut partir dans tes journaux',
            },
          ],
        },
        {
          h2: 'Sanctions et salons vocaux à la demande',
          body: 'Pour les récidives en vocal ou les grands serveurs gaming, deux modules Kotbo évitent aux modérateurs de passer leur soirée à surveiller dix canaux ouverts',
          commands: [
            {
              name: '/sanction to',
              body: 'Exclut temporairement un perturbateur vocal (il est bloqué en vocal et à l’écrit), avec renouvellement automatique au-delà de 28 jours si besoin',
            },
            {
              name: '/casier voir',
              body: 'Affiche les sanctions passées, les notes modérateurs et l’historique d’un membre avant de décider entre un simple rappel et une exclusion',
            },
            {
              name: '/note',
              body: 'Ajoute une note staff sur un comportement vocal limite (micro saturé, soundboard répétée) sans poser de sanction formelle',
            },
          ],
          points: [
            'Les salons vocaux temporaires (module Salons, onglet Vocaux à la demande) donnent au créateur d’un groupe un panneau à boutons pour limiter les places, verrouiller sa salle ou expulser un intrus de son propre vocal',
            'Les réglages staff restent sous contrôle : tu choisis action par action ce que les modérateurs peuvent faire sur les salons temporaires actifs',
          ],
          links: [
            { href: '/blog/salon-vocal-temporaire-discord', label: 'Mettre en place les salons vocaux temporaires avec panneau' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment désactiver la soundboard dans un salon vocal Discord ?',
          a: 'Fais clic droit sur le salon vocal > Modifier le salon > Permissions, sélectionne @everyone et coche la croix rouge sur Utiliser la soundboard et Utiliser des sons externes',
        },
        {
          q: 'Un bot peut-il détecter automatiquement les insultes en vocal sur Discord ?',
          a: 'Non. L’AutoMod de Discord et les bots classiques comme Kotbo ne surveillent pas le flux audio en direct. La modération vocale passe par les permissions du salon, le mute serveur, le timeout et les signalements',
        },
        {
          q: 'Quelle différence entre mute serveur et timeout en vocal ?',
          a: 'Le mute serveur coupe uniquement le micro du membre tant qu’un modérateur ne le rétablit pas. Le timeout le déconnecte, l’empêche de rejoindre tout salon vocal et bloque aussi ses messages écrits pour une durée définie',
        },
        {
          q: 'Comment voir qui a mute ou déplacé quelqu’un en vocal sur Discord ?',
          a: 'Les mutes serveur apparaissent dans Paramètres du serveur > Journal d’audit. Pour les déplacements et déconnexions, Discord n’enregistre qu’un compteur sans nom de cible ; les logs vocaux de Kotbo suivent les sessions, les mutes serveur et attribuent les déplacements quand l’audit est sans ambiguïté',
        },
        {
          q: 'Comment empêcher un membre de spammer les entrées et sorties vocales ?',
          a: 'Applique un timeout court (/sanction to) pour bloquer toute reconnexion vocale, ou utilise la quarantaine par rôle (/sanction jail) pour couper l’accès à tous les salons',
        },
      ],
    },
    en: {
      title: 'Discord Voice Moderation: Mute, Soundboard & Voice Logs',
      h1: 'How to moderate Discord voice channels: server mute, soundboard, speaking rights and logs',
      description:
        'Moderate Discord voice channels: server mute and deafen, disabling soundboard, Stage channels, timeouts, temp voice panels and Kotbo voice logs.',
      lead: 'Unlike text chat, Discord AutoMod never listens to voice audio, so no bot automatically catches screaming or soundboard spam mid-call. Keeping voice channels calm relies on three layers: clean role and channel permissions before trouble starts, quick live actions when someone disrupts a room, and voice logs that record joins, server mutes, and disconnects',
      tldr: 'Start voice moderation by locking down Use Soundboard, forcing Push-to-Talk where needed, or using Stage channels for large talks, then rely on Server Mute or native timeouts when someone crosses the line. Kotbo backs this up with extended timeouts (/sanction to), self-moderated temporary voice panels, and five dedicated voice log events',
      sections: [
        {
          h2: 'Voice permissions to lock down first',
          body: 'Most voice disruptions happen because noisy features stay enabled for @everyone in every channel. Adjust these four permissions in Server Settings > Roles or per voice channel before trouble starts',
          items: [
            {
              title: 'Use Soundboard and External Sounds',
              body: 'Deny Use Soundboard and Use External Sounds on @everyone in help desks, study rooms, or serious voice channels so sound clips cannot interrupt conversations',
            },
            {
              title: 'Voice Activity vs Push-to-Talk',
              body: 'Denying Use Voice Activity on a specific channel forces members onto Push-to-Talk, which cuts background noise in crowded gaming rooms',
            },
            {
              title: 'Priority Speaker',
              body: 'Grant Priority Speaker to moderators or event hosts so everyone else’s audio automatically lowers whenever they hold their push-to-talk key',
            },
            {
              title: 'Stage channels for large events',
              body: 'Run town halls, AMAs, or community podcasts in Stage channels: listeners join muted and raise their hand before a moderator brings them up as speakers',
            },
          ],
        },
        {
          h2: 'Server mute, deafen, move and timeout',
          body: 'Right-clicking a user inside a voice channel gives moderators four live controls, depending on their role permissions and role hierarchy',
          table: {
            caption: 'Live Discord voice moderation tools',
            headers: ['Action', 'Permission needed', 'What it does'],
            rows: [
              ['Server Mute', 'Mute Members', 'Silences their microphone across every voice channel on the server'],
              ['Server Deafen', 'Deafen Members', 'Blocks them from both speaking and hearing anyone in voice'],
              ['Move / Disconnect', 'Move Members', 'Drags them to another channel (such as AFK) or kicks them from voice'],
              ['Timeout', 'Moderate Members', 'Disconnects them and blocks all voice and text chat for up to 28 days'],
            ],
          },
          points: [
            'Role hierarchy applies to voice actions: moderators cannot server-mute or move members holding an equal or higher role, or anyone with Administrator',
            'A Server Mute stays active indefinitely even if the member switches rooms: prefer a timed timeout when you do not want staff to forget to unmute someone later',
          ],
          links: [
            { href: '/en/blog/discord-timeout', label: 'How Discord timeouts block voice channels too' },
          ],
        },
        {
          h2: 'What Discord’s audit log misses in voice',
          body: 'When someone leaves a voice call after causing trouble, Discord’s built-in Audit Log leaves moderators guessing',
          points: [
            'Normal voice joins, self-disconnects, and channel switches are not logged anywhere in Discord’s Audit Log',
            'Member Move and Member Disconnect audit entries never record a target user ID, only an incremented action count per moderator',
            'Server mutes appear in the Audit Log for up to 45 days, yet never attach to a member’s broader moderation history alongside text warnings',
          ],
          links: [
            { href: '/en/blog/discord-logs-bot', label: 'Set up separate Discord log channels by event type' },
          ],
        },
        {
          h2: 'Tracking voice activity with Kotbo logs',
          body: 'In Kotbo’s Logs page on the dashboard, five dedicated voice log events can route to a private mod channel while ignoring noisy AFK or lounge rooms',
          items: [
            {
              title: 'Voice join and leave',
              body: 'Logs every connection and disconnect along with the channel name and exact time spent in the voice session',
            },
            {
              title: 'Voice moves and forced disconnects',
              body: 'When Kotbo performs the move or disconnect, it logs the exact actor. For right-click actions in Discord, Kotbo matches audit-log counter bumps and only names a moderator when the batch is unambiguous',
            },
            {
              title: 'Voice moderation (Server Mute and Deafen)',
              body: 'Whenever a moderator right-clicks someone to toggle Server Mute or Server Deafen, Kotbo logs the target, moderator, and audit reason',
            },
            {
              title: 'Temporary voice panel actions',
              body: 'Every lock, kick, or room ban clicked inside a temporary voice channel’s control panel can flow straight into your logs',
            },
          ],
        },
        {
          h2: 'Voice sanctions and temp voice panels',
          body: 'For repeat voice troublemakers or active gaming servers, two Kotbo tools reduce manual babysitting across ten open voice rooms',
          commands: [
            {
              name: '/sanction to',
              body: 'Applies a timed exclusion that removes the member from voice and blocks rejoining, auto-renewed beyond Discord’s 28-day cap when needed',
            },
            {
              name: '/casier voir',
              body: 'Opens the member’s moderation file and past notes so staff see repeat voice incidents before escalating to a kick or ban',
            },
            {
              name: '/note',
              body: 'Records a staff-only note for borderline voice behavior (hot mic, repeated soundboard warnings) without issuing a formal sanction',
            },
          ],
          points: [
            'Temporary voice channels (Channels module, On-demand voice tab) hand each room creator a button panel to cap slots, lock the room, or kick and ban disruptive guests themselves',
            'Staff keep override control per action, so moderators can step in on active temporary channels whenever needed',
          ],
          links: [
            { href: '/en/blog/discord-temp-voice-channels', label: 'Set up join-to-create temporary voice channels in Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I disable the soundboard in a Discord voice channel?',
          a: 'Right-click the voice channel, click Edit Channel > Permissions, select @everyone, and set Use Soundboard and Use External Sounds to the red X',
        },
        {
          q: 'Can a Discord bot automatically mute people for swearing in voice?',
          a: 'No. Discord AutoMod and standard bots like Kotbo do not listen to or transcribe live voice audio. Voice moderation relies on channel permissions, Server Mute, timeouts, and user reports',
        },
        {
          q: 'What is the difference between Server Mute and Timeout in voice?',
          a: 'Server Mute only disables their microphone until a moderator unmutes them. A Timeout disconnects them from voice, stops them rejoining any voice channel, and blocks text chat for a set duration',
        },
        {
          q: 'How can I see who muted or disconnected someone in voice?',
          a: 'Server mutes appear in Server Settings > Audit Log. Moves and disconnects only increment a counter without naming the target natively, while Kotbo’s voice logs track joins, leaves, server mutes, and unambiguous moderator moves',
        },
        {
          q: 'How do I stop someone from join-leave spamming a voice channel?',
          a: 'Issue a short timeout with /sanction to so they cannot reconnect to voice, or use role quarantine (/sanction jail) to remove access across channels',
        },
      ],
    },
  },
};
