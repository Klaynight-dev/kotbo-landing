/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'mode-lent-discord', en: 'discord-slowmode' },
  date: '2027-03-24',
  author: 'Kotbo',
  modules: ['automod'],
  series: 'discord',
  text: {
    fr: {
      title: 'Mode lent Discord : régler le débit par salon',
      h1: 'Mode lent Discord : calmer le spam par salon sans couper la discussion',
      description:
        'Régler le mode lent sur Discord par salon et par fil : durées natives, contournement pour le staff et mode lent automatique avec Kotbo.',
      lead: 'Un mode lent trop fort dans le général vide la discussion en dix minutes, alors qu’un salon sans frein devient illisible dès qu’une dispute ou un raid éclate. Discord intègre un délai entre deux messages par salon et par fil : reste à choisir la bonne durée sans bouger le curseur à la main toute la soirée',
      tldr: 'Le mode lent Discord limite chaque membre entre 5 secondes et 6 heures par salon ou fil, avec Contourner le mode lent pour le staff. Kotbo ajoute un mode lent automatique lors des pics ou du spam à plusieurs, puis rétablit le réglage initial',
      sections: [
        {
          h2: 'Comment marche le mode lent Discord',
          body: 'Le mode lent impose un délai personnel après chaque message envoyé dans un salon textuel, un fil ou un post de forum. L’auteur voit un compte à rebours sous sa zone de saisie, tandis que les autres continuent d’écrire',
          items: [
            { title: 'Portée par salon', body: 'Le compteur reste isolé : attendre dans #général n’empêche pas de répondre aussitôt dans #entraide' },
            { title: 'Paliers natifs', body: 'Discord propose 13 paliers de 5 secondes à 6 heures (5 s, 10 s, 15 s, 30 s, 1 min, 2 min, 5 min, 10 min, 15 min, 30 min, 1 h, 2 h et 6 h), plus 0 pour désactiver' },
            { title: 'Actions libres', body: 'Lire les salons, ajouter des réactions, parler en vocal ou modifier un message déjà posté reste autorisé' },
          ],
        },
        {
          h2: 'Régler le mode lent et les exceptions',
          body: 'Tout membre avec Gérer les salons (ou Gérer les fils pour un fil) règle ce délai. Pour ne pas freiner ton équipe, Discord isole désormais l’exemption dans une permission dédiée',
          steps: [
            { title: 'Ouvre les paramètres du salon', body: 'Clique sur l’engrenage à côté du salon puis reste dans Vue d’ensemble' },
            { title: 'Choisis le palier', body: 'Place le curseur Mode lent sur la durée voulue (ou règle-la dans les paramètres d’un fil ou d’un forum) et enregistre' },
            { title: 'Exempte le staff', body: 'Dans Paramètres du serveur > Rôles, active Contourner le mode lent pour tes modérateurs plutôt que de donner Gérer les salons partout' },
            { title: 'Vérifie le bot', body: 'Si un bot gère le mode lent pendant les pics, assure-toi qu’il possède Gérer les salons (et Gérer les fils pour les fils) dans les catégories visées' },
          ],
          links: [
            { href: '/outils/permissions-discord', label: 'Vérifier les permissions d’un rôle ou d’un bot Discord' },
          ],
        },
        {
          h2: 'Quelle durée choisir selon le salon',
          body: 'Un délai unique rate sa cible : la discussion rapide veut de la souplesse, alors qu’un salon d’autopromo ou de recherche de groupe supporte plusieurs minutes d’écart',
          table: {
            caption: 'Délais conseillés selon le rôle du salon sur Discord',
            headers: ['Type de salon', 'Délai conseillé', 'Effet recherché'],
            rows: [
              ['#général actif', '0 s (ou 5 s en pic)', 'Garder les échanges fluides et ne freiner qu’aux heures de pointe'],
              ['#entraide ou #questions', '10 s à 15 s', 'Éviter six messages morcelés avant qu’un aidant réponde'],
              ['#débats ou #actualités', '15 s à 30 s', 'Pousser à formuler un avis complet plutôt que des piques'],
              ['#autopromo ou #partage', '15 min à 6 h', 'Bloquer les reposts en boucle de liens ou de vidéos'],
              ['#recherche-de-groupe', '2 min à 5 min', 'Limiter le rafraîchissement répété des annonces'],
              ['#tickets ou support privé', '0 s (désactivé)', 'Ne jamais ralentir un membre qui décrit son souci au staff'],
            ],
          },
        },
        {
          h2: 'Les limites du réglage manuel',
          body: 'Un curseur fixe calme les salons utilitaires, mais répond mal aux variations brutales des salons vivants',
          points: [
            'Curseur oublié : un modo monte #général à 30 secondes pendant une dispute, oublie de le couper le soir, et le salon reste mort trois jours',
            'Spam collectif : quand cinq membres collent le même message ensemble, l’anti-spam distribue cinq sanctions alors qu’un bref frein suffit',
            'Pics imprévus : le temps qu’un modérateur voie l’alerte et ouvre le salon, des dizaines de messages ont noyé le chat',
          ],
        },
        {
          h2: 'Mode lent automatique avec Kotbo',
          body: 'Dans Kotbo, le module AutoMod (page Filtres, section Protection sur dash.kotbo.fr) pose un mode lent temporaire uniquement quand le salon s’emballe, puis rend le réglage précédent',
          items: [
            { title: 'Mode lent préventif (gratuit)', body: 'S’active avant toute sanction dès que le débit dépasse tes seuils : messages déclencheurs (3 à 200), membres distincts (2 à 50) et fenêtre d’observation (2 à 120 s). Kotbo prévient dans le salon, note Mode lent automatique dans les logs et rétablit la valeur d’origine après 1 à 1 440 min, sauf retouche d’un modo' },
            { title: 'Spam à plusieurs : mode lent (gratuit)', body: 'Si 3 membres déclenchent l’anti-spam dans le même salon en 15 s, Kotbo applique un mode lent (1 à 21 600 s pendant 1 à 1 440 min) et supprime les messages au lieu de sanctionner chacun' },
            { title: 'Panneaux de fils et /fil lent (gratuit)', body: 'Dans Salons, les panneaux de discussion fixent le mode lent initial des fils ouverts par bouton et ajoutent un contrôle Mode lent dans Gérer. L’auteur ou le staff peut aussi lancer /fil lent avec secondes (0 à 21 600 s)' },
            { title: 'Déclencheurs : Régler le mode lent (Plus)', body: 'Dans Déclencheurs, l’action Régler le mode lent ajuste ou coupe le délai d’un salon (0 à 21 600 s) sur un événement, sans code' },
            { title: 'Escalade de conflit avec AegisAI (Plus)', body: 'Quand le ton monte entre plusieurs membres, AegisAI capture l’échange, pose un mode lent temporaire (1 à 240 min) et envoie une carte avec le bouton Lever le mode lent' },
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Configurer les autres filtres AutoMod de Kotbo' },
            { href: '/blog/timeout-discord', label: 'Quand passer du mode lent au timeout' },
          ],
        },
        {
          h2: 'Erreurs courantes à éviter',
          body: 'Quelques réflexes transforment vite le mode lent en gêne inutile',
          points: [
            'Laisser 15 ou 30 secondes en continu sur #général par peur du spam, ce qui coupe les échanges rapides',
            'Donner Contourner le mode lent aux rôles boost ou VIP dans des salons déjà tendus',
            'Croire qu’AutoMod ou AegisAI baisse un délai existant : ces modes lents automatiques ne remplacent jamais un délai déjà plus strict sur le salon',
            'Activer le mode lent dans un salon de tickets où le membre envoie plusieurs captures de suite',
          ],
        },
      ],
      faq: [
        {
          q: 'Quelle est la durée maximale du mode lent sur Discord ?',
          a: 'Le plafond officiel sur Discord est de 6 heures, soit 21 600 secondes entre deux messages d’un même membre dans le salon ou le fil',
        },
        {
          q: 'Comment laisser les modérateurs ignorer le mode lent ?',
          a: 'Dans Paramètres du serveur puis Rôles, active Contourner le mode lent sur tes rôles de modération. Tu peux aussi l’accorder salon par salon',
        },
        {
          q: 'Le mode lent du salon s’applique-t-il aussi aux fils ?',
          a: 'Non, chaque fil et chaque post de forum a son propre réglage de mode lent, indépendant du salon parent',
        },
        {
          q: 'Peut-on activer le mode lent automatiquement en cas de spam ?',
          a: 'Discord ne le fait pas en natif. Dans Kotbo, Mode lent préventif et Spam à plusieurs : mode lent passent le salon en mode lent temporaire dès qu’un pic éclate, puis rétablissent le réglage initial',
        },
        {
          q: 'Quelle différence entre mode lent et timeout sur Discord ?',
          a: 'Le mode lent espace les messages de tout le salon sans trace au casier. Le timeout cible un membre précis et l’empêche d’écrire, de réagir et de parler en vocal sur tout le serveur',
        },
      ],
    },
    en: {
      title: 'Discord Slowmode: Channel Limits Without Killing Chat',
      h1: 'Discord slowmode: set channel cooldowns that stop spam without freezing chat',
      description:
        'Set up Discord slowmode per channel and thread: native presets, staff bypass permissions, recommended delays, and automatic cooldowns with Kotbo.',
      lead: 'Cranking slowmode up to 30 seconds in general chat empties the room in ten minutes, yet leaving zero cooldown turns busy channels into a wall of noise whenever an argument or raid kicks off. Discord gives every text channel and thread its own per-user message timer, and pairing sensible channel presets with automatic spike detection saves moderators from babysitting sliders all night',
      tldr: 'Discord slowmode forces each user to wait between 5 seconds and 6 hours between messages inside a specific channel or thread, while roles with Bypass Slowmode post freely. To avoid leaving heavy delays turned on after a rush ends, Kotbo adds free preventive and group-spam slowmodes that cool down sudden bursts and restore your previous delay automatically',
      sections: [
        {
          h2: 'How Discord slowmode works',
          body: 'Slowmode applies a per-member cooldown after every message sent in a text channel, thread, or forum post. The sender sees a countdown timer under the message box, while everyone else can keep chatting without waiting',
          items: [
            { title: 'Scoped to one channel', body: 'Cooldowns never carry across channels: waiting 30 seconds in #general does not block someone from replying right away in #help' },
            { title: 'Built-in presets', body: 'Discord’s channel settings offer 13 steps from 5 seconds up to 6 hours (5s, 10s, 15s, 30s, 1m, 2m, 5m, 10m, 15m, 30m, 1h, 2h, and 6h), plus Off at 0' },
            { title: 'What stays unaffected', body: 'Reading messages, adding reactions, editing an existing message, and talking in voice channels still work normally during the timer' },
          ],
        },
        {
          h2: 'Set slowmode and staff bypasses',
          body: 'Anyone with Manage Channels (or Manage Threads inside a thread) can turn slowmode on. Discord also separates the exemption into a dedicated permission so you do not have to hand out message-deletion powers just to skip a timer',
          steps: [
            { title: 'Open channel settings', body: 'Click the gear icon next to the channel name and stay on the Overview tab' },
            { title: 'Pick a cooldown step', body: 'Move the Slowmode slider to the delay you want (or open a thread’s settings to set a separate timer there) and save changes' },
            { title: 'Grant Bypass Slowmode to staff', body: 'Under Server Settings > Roles, toggle Bypass Slowmode for moderators and trusted helpers instead of granting Manage Channels server-wide' },
            { title: 'Check bot permissions', body: 'If a moderation bot adjusts slowmode for you during spikes, confirm its role has Manage Channels (and Manage Threads for threads) in the target categories' },
          ],
          links: [
            { href: '/en/tools/discord-permissions-calculator', label: 'Check Discord role and bot permissions' },
          ],
        },
        {
          h2: 'Recommended delays by channel type',
          body: 'Using one cooldown across an entire server rarely works: casual chat stalls above a few seconds, while self-promotion or trading channels benefit from long gaps',
          table: {
            caption: 'Practical Discord slowmode delays by channel role',
            headers: ['Channel type', 'Suggested delay', 'Why it works'],
            rows: [
              ['Active #general chat', 'Off (or 5s during peaks)', 'Keeps back-and-forth banter natural and only adds friction during rushes'],
              ['#help or #questions', '10s to 15s', 'Stops users from sending six one-line fragments before helpers can read'],
              ['#debates or #feedback', '15s to 30s', 'Encourages complete thoughts instead of rapid-fire clapbacks'],
              ['#self-promo or #links', '15m to 6h', 'Prevents repeat link drops and keeps listings scannable'],
              ['#lfg or #trading', '2m to 5m', 'Stops members from bumping the same group request every ten seconds'],
              ['#tickets or private support', 'Off (0s)', 'Never delay someone trying to upload screenshots or explain an issue'],
            ],
          },
        },
        {
          h2: 'Why static cooldowns fall short',
          body: 'A fixed slider works well for slow utility channels, yet manual adjustments break down during unpredictable activity bursts',
          points: [
            'Forgotten timers: a moderator cranks #general up to 30 seconds during an announcement, forgets to reset it before logging off, and chat stays dead until morning',
            'Group hype punished as spam: when five regulars flood chat at once during a stream or match, standard anti-spam hands out individual warns or timeouts when a brief 5-second cooldown would calm the room',
            'Slow manual response: by the time staff notice a sudden flood or heated pile-on and open channel settings, dozens of messages have already buried the thread',
          ],
        },
        {
          h2: 'Automating slowmode spikes with Kotbo',
          body: 'In Kotbo, the AutoMod module (Filters page under Protection on dash.kotbo.fr) treats slowmode as a temporary pressure valve and restores your original delay when the burst passes',
          items: [
            { title: 'Preventive slow mode (free)', body: 'Activates a temporary cooldown before anyone gets sanctioned as soon as a channel hits your message threshold (3 to 200) from enough distinct members (2 to 50) inside an observation window (2 to 120s). Kotbo posts a short notice, logs an Automatic slowmode event, and restores the previous delay unless a mod already changed it' },
            { title: 'Group spam: slowmode (free)', body: 'If 3 distinct members trip anti-spam in the same channel within 15 seconds, Kotbo puts the channel on a temporary cooldown (configurable seconds and duration in minutes) and deletes the burst instead of punishing each member individually' },
            { title: 'Thread panels and /thread slowmode (free)', body: 'Under Channels, discussion panels pre-set slowmode on button-opened threads or forum posts and add a Slowmode control to the Manage menu. Creators or staff can also run /thread slowmode with seconds (0 to 21,600s) inside that thread' },
            { title: 'Triggers: Set slowmode (Plus)', body: 'In Triggers, the Set slowmode workflow action adjusts or clears a channel’s cooldown (0 to 21,600s) automatically from an event without code' },
            { title: 'AegisAI conflict slowmode (Plus)', body: 'When arguments escalate between multiple members, AegisAI snapshots the exchange first, applies a temporary slowmode (1 to 240 minutes), and gives staff a Lift slowmode button on the alert card' },
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Configure the rest of Kotbo’s AutoMod filters' },
            { href: '/en/blog/discord-timeout', label: 'When to use a timeout instead of slowmode' },
          ],
        },
        {
          h2: 'Common slowmode mistakes',
          body: 'A few small misconfigurations turn slowmode from a helpful guardrail into needless friction',
          points: [
            'Leaving 15s or 30s on #general permanently just in case spam happens later',
            'Giving Bypass Slowmode to booster or VIP roles in public channels where heated arguments happen',
            'Expecting AutoMod or AegisAI to lower an existing cooldown: those automatic slowmodes never weaken a stricter delay already set on a channel',
            'Turning on slowmode inside support tickets or bug-report channels where users need to send multiple details quickly',
          ],
        },
      ],
      faq: [
        {
          q: 'What is the maximum slowmode on Discord?',
          a: 'Discord caps channel and thread slowmode at 6 hours, or 21,600 seconds between messages per user',
        },
        {
          q: 'How do I let moderators bypass slowmode?',
          a: 'Open Server Settings, select Roles, pick your moderator role, and turn on the Bypass Slowmode permission. You can also grant it per channel in channel permission overrides',
        },
        {
          q: 'Does slowmode work in Discord threads and forums?',
          a: 'Yes, every thread and forum post carries its own slowmode timer separate from the parent channel, so you can keep #general at 0s and slow down one busy thread',
        },
        {
          q: 'Can Discord turn on slowmode automatically during spam?',
          a: 'Not natively. Kotbo adds Preventive slow mode and Group spam: slowmode in AutoMod so busy channels automatically switch to a temporary cooldown and revert to your original setting afterward',
        },
        {
          q: 'What is the difference between slowmode and a timeout?',
          a: 'Slowmode affects everyone without Bypass Slowmode inside one channel and leaves no moderation record, whereas a timeout silences one specific member across the entire server and logs a sanction',
        },
      ],
    },
  },
};
