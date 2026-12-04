/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'spam-mentions-discord', en: 'discord-mention-spam' },
  date: '2027-03-02',
  author: 'Kotbo',
  modules: ['automod'],
  series: 'security',
  text: {
    fr: {
      title: 'Spam de mentions Discord : stopper @everyone et pings',
      h1: 'Stopper le spam de mentions @everyone, @here et de rôles sur Discord avec AutoMod',
      description:
        'Bloquer le spam de mentions sur Discord : permissions de @everyone et des rôles mentionnables, règle AutoMod MentionSpam et protections anti-ping de Kotbo.',
      lead: 'Une rafale de vingt mentions dans un seul message ou un faux @everyone qui fait vibrer cent téléphones suffit à vider un salon actif en deux minutes. Sur Discord, le spam de mentions passe souvent par un oubli de permission sur un rôle ou par une règle AutoMod absente. Voici comment fermer chaque porte dans Discord puis compléter avec Kotbo',
      tldr: 'Coupe d’abord « Mentionner @everyone, @here et tous les rôles » sur @everyone (y compris dans les surcharges de salon) et désactive « Autoriser tout le monde à mentionner ce rôle » sur les rôles sensibles, puis active la règle AutoMod Limite de mentions (1 à 50). Kotbo ajoute le blocage des tentatives @everyone/@here, l’anti-ghost ping et la vérification automatique par /audit',
      sections: [
        {
          h2: 'Les trois portes du spam de mentions',
          body: 'Sur un serveur Discord, les pings abusifs arrivent par trois réglages différents. Corriger un seul des trois laisse les deux autres ouverts',
          items: [
            {
              title: 'La permission Mentionner @everyone',
              body: 'Si cette case reste cochée sur @everyone ou sur un rôle membre (au niveau serveur ou en surcharge dans un salon), n’importe quel nouvel arrivant peut notifier tout le serveur',
            },
            {
              title: 'Les rôles mentionnables par tous',
              body: 'Dans les réglages d’un rôle, la case « Autoriser tout le monde à mentionner ce rôle » donne à tous les membres le droit de pinger ce rôle, même sans permission globale',
            },
            {
              title: 'Les mentions de membres en rafale',
              body: 'Un compte de raid cite dix à cinquante pseudos dans un seul message, ou mentionne quelqu’un avant d’effacer aussitôt son message (ghost ping)',
            },
          ],
          links: [
            { href: '/blog/permissions-discord-expliquees', label: 'Vérifier les surcharges de permissions salon par salon' },
          ],
        },
        {
          h2: 'Bloquer nativement dans Discord',
          body: 'Avant d’installer quoi que ce soit, passe ces quatre réglages dans Discord. Ils coupent la majorité des raids de pings dès la source',
          steps: [
            {
              title: 'Retire Mentionner @everyone de @everyone',
              body: 'Ouvre Paramètres du serveur > Rôles > @everyone > Permissions et décoche Mentionner @everyone, @here et tous les rôles. Vérifie aussi les surcharges de tes salons publics',
            },
            {
              title: 'Rends les rôles sensibles non mentionnables',
              body: 'Passe sur tes rôles Staff, Modérateur, Annonces et gros rôles communautaires, puis décoche « Autoriser tout le monde à mentionner ce rôle »',
            },
            {
              title: 'Active la règle AutoMod Spam de mentions',
              body: 'Dans Paramètres du serveur > Configuration de sécurité > AutoMod, configure Bloquer le spam de mentions avec une limite de 1 à 50 mentions uniques par message (5 à 8 suffit en général)',
            },
            {
              title: 'Exempte seulement le staff utile',
              body: 'Ajoute tes rôles d’animation ou de support en exception (20 rôles et 50 salons maximum par règle). Les administrateurs et détenteurs de Gérer le serveur sont exemptés d’office',
            },
          ],
        },
        {
          h2: 'Seuils conseillés selon le salon',
          body: 'Une limite trop basse bloque les réponses légitimes en vocal ou en jeu, alors qu’une limite à 30 laisse passer des messages pénibles à chaque rafale',
          table: {
            caption: 'Réglages de limite de mentions recommandés selon l’usage',
            headers: ['Type de serveur ou salon', 'Seuil AutoMod', 'Réglage complémentaire'],
            rows: [
              ['Serveur communautaire général', '5 mentions max / message', 'Timeout AutoMod de 10 min en cas de dépassement'],
              ['Salon d’annonce ou d’aide', '3 mentions max / message', 'Rôles staff non mentionnables par tous'],
              ['Salon d’organisation de parties', '8 à 10 mentions max / message', 'Exempter le salon ou les rôles animateurs'],
            ],
          },
        },
        {
          h2: 'Ce que l’AutoMod natif rate encore',
          body: 'La règle native MentionSpam compte uniquement le nombre de mentions uniques dans un seul message. Trois abus courants passent encore à côté sans bot',
          points: [
            'Un spammeur qui envoie deux mentions par message toutes les deux secondes passe sous le plafond d’un message isolé',
            'Un membre sans permission qui écrit @everyone ou @here en boucle pollue le salon visuellement même sans déclencher la notification globale',
            'Un ghost ping (mentionner un membre puis supprimer ou modifier le message en deux secondes) disparaît avant que le modérateur ou la victime ne voie qui a pingé',
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Combiner limite de mentions et anti-spam de messages' },
          ],
        },
        {
          h2: 'Les filtres anti-ping de Kotbo',
          body: 'Sur dash.kotbo.fr, page Protection > Filtres, Kotbo synchronise la règle native de Discord et ajoute les contrôles manquants sur le même écran',
          items: [
            {
              title: 'Trop de mentions (1 à 50)',
              body: 'Crée et met à jour la règle native « Kotbo AutoMod - Mentions » pour bloquer avant l’envoi, et applique un timeout de 10 minutes si un message dépasse le seuil côté bot',
            },
            {
              title: 'Anti-@everyone et @here',
              body: 'Supprime les @everyone et @here envoyés par des membres qui n’ont pas la permission dans le salon, avec le choix entre supprimer seul, supprimer et avertir, ou timeout de 10 minutes',
            },
            {
              title: 'Détection des ghost pings',
              body: 'Signale dans le salon et dans les logs dédiés (avec option d’avertissement) quand un membre supprime ou édite un message pour effacer une mention, en ignorant les suppressions faites par le staff et les cibles qui ont déjà répondu (seuls les messages envoyés depuis le dernier redémarrage du bot et modifiés ou supprimés dans l’heure sont suivis)',
            },
            {
              title: 'Audit des rôles mentionnables (/audit)',
              body: 'Repère en un scan les permissions dangereuses sur @everyone, l’absence de règle MentionSpam et tous les rôles privilégiés restés mentionnables par tout le monde, avec correctif en un clic sur le dashboard',
            },
          ],
          links: [
            { href: '/blog/permission-administrateur-bot-discord', label: 'Auditer les permissions des bots et des rôles avec /audit' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment bloquer @everyone et @here pour les membres sur Discord ?',
          a: 'Va dans Paramètres du serveur > Rôles > @everyone, puis décoche « Mentionner @everyone, @here et tous les rôles ». Vérifie ensuite dans tes salons publics qu’aucune surcharge de salon ne réactive cette case',
        },
        {
          q: 'Combien de mentions par message peut-on limiter avec AutoMod ?',
          a: 'La règle native Bloquer le spam de mentions de Discord accepte un plafond entre 1 et 50 mentions uniques par message. Une limite entre 5 et 8 bloque les raids sans gêner les discussions normales',
        },
        {
          q: 'Pourquoi un membre arrive-t-il à pinger un rôle staff ?',
          a: 'Parce que l’option « Autoriser tout le monde à mentionner ce rôle » est cochée dans les réglages du rôle concerné, ou parce qu’un rôle du membre possède la permission Mentionner tous les rôles',
        },
        {
          q: 'Comment détecter un ghost ping sur Discord ?',
          a: 'Discord n’offre aucun outil natif pour les ghost pings. Dans Kotbo, active le filtre Ghost Ping sous Protection > Filtres : le bot prévient dans le salon sans re-pinger la victime et enregistre l’auteur dans tes journaux',
        },
        {
          q: 'L’AutoMod bloque-t-il les modérateurs qui mentionnent plusieurs membres ?',
          a: 'Les administrateurs et détenteurs de Gérer le serveur sont toujours exemptés par Discord. Pour les autres modérateurs ou animateurs, ajoute leur rôle aux exceptions AutoMod (20 rôles max par règle)',
        },
      ],
    },
    en: {
      title: 'Stop Discord Mention Spam: @everyone, Roles & AutoMod',
      h1: 'How to stop @everyone, role pings, and mention spam on Discord with AutoMod',
      description:
        'Stop Discord mention spam: fix @everyone and mentionable role permissions, configure native MentionSpam AutoMod, and add Kotbo anti-ping and ghost ping filters.',
      lead: 'One raid message packing thirty user pings or an unintended @everyone ping wakes up every member on your server at once. On Discord, mention spam almost always comes down to a leftover role toggle or a missing AutoMod threshold. Here is how to lock down @everyone and role pings natively, set your mention cap, and catch what Discord misses',
      tldr: 'Turn off Mention @everyone, @here, and All Roles on @everyone (including channel overwrites), uncheck Allow anyone to @mention this role on staff and large roles, and enable Discord’s Block Mention Spam rule (1 to 50 mentions). Kotbo adds @everyone/@here cleanup, ghost-ping detection, and automated checks inside /audit',
      sections: [
        {
          h2: 'Three ways mention spam happens',
          body: 'Abusive pings on Discord slip through three separate settings. Fixing only one leaves the other two exposed during a raid or troll wave',
          items: [
            {
              title: 'Mention @everyone left on @everyone',
              body: 'If Mention @everyone, @here, and All Roles stays enabled on @everyone or a member role (server-wide or in a channel overwrite), any new member can ping the entire server',
            },
            {
              title: 'Mentionable privileged roles',
              body: 'Turning on Allow anyone to @mention this role in a role’s settings lets any user ping @Moderators or @Staff even when they lack global mention permissions',
            },
            {
              title: 'Mass user mentions and ghost pings',
              body: 'Raiders stack twenty user mentions into one message or mention someone and delete or edit the message seconds later to hide who pinged',
            },
          ],
          links: [
            { href: '/en/blog/discord-permissions-explained', label: 'Check how channel overwrites override server role settings' },
          ],
        },
        {
          h2: 'Lock down mentions natively in Discord',
          body: 'Work through these four Discord settings first. They close off mass pings before you even touch a bot',
          steps: [
            {
              title: 'Strip Mention @everyone from @everyone',
              body: 'Open Server Settings > Roles > @everyone > Permissions and toggle off Mention @everyone, @here, and All Roles. Check public channel overwrites for stray green checkmarks too',
            },
            {
              title: 'Disable mentionable on sensitive roles',
              body: 'Open your Staff, Moderator, and large notification roles and turn off Allow anyone to @mention this role',
            },
            {
              title: 'Enable Block Mention Spam in AutoMod',
              body: 'Go to Server Settings > Safety Setup > AutoMod and set up Block Mention Spam with a limit between 1 and 50 unique mentions per message (5 to 8 fits most servers)',
            },
            {
              title: 'Exempt event hosts or staff roles',
              body: 'Add up to 20 exempt roles and 50 exempt channels on the rule if hosts legitimately ping party lists. Admins and Manage Server holders bypass AutoMod automatically',
            },
          ],
        },
        {
          h2: 'Recommended mention caps by channel',
          body: 'Setting the limit to 1 breaks normal replies, while leaving it at 30 still lets trolls flood chat with ping walls',
          table: {
            caption: 'Practical mention caps by server and channel type',
            headers: ['Channel or server type', 'Mention cap', 'Extra safeguard'],
            rows: [
              ['General community chat', '5 mentions per message', '10-minute timeout on trigger'],
              ['Support or announcement chat', '3 mentions per message', 'Disable mentionable on all staff roles'],
              ['LFG or squad-finding channel', '8 to 10 mentions per message', 'Exempt event host roles if needed'],
            ],
          },
        },
        {
          h2: 'What native MentionSpam misses',
          body: 'Discord’s built-in MentionSpam trigger only counts unique mentions inside a single message, leaving three common annoyances uncovered',
          points: [
            'Rapid bursts of small messages with two or three pings each stay below a single-message mention limit',
            'Users without permission who type @everyone or @here repeatedly still clutter chat visually even though the global ping does not fire',
            'Ghost pings (mentioning someone then deleting or editing out the mention immediately) leave no built-in trace for the victim or mods',
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Pair mention limits with message-rate anti-spam in Kotbo' },
          ],
        },
        {
          h2: 'Anti-ping protections in Kotbo',
          body: 'In Protection > Filters on dash.kotbo.fr, Kotbo syncs Discord’s native mention rule and covers the remaining mention abuse patterns on the same screen',
          items: [
            {
              title: 'Too many mentions (1 to 50)',
              body: 'Creates and syncs the native “Kotbo AutoMod - Mentions” rule so messages block before posting, and backs it up with a 10-minute timeout when exceeded',
            },
            {
              title: 'Anti-@everyone and @here',
              body: 'Deletes @everyone and @here attempts from members lacking MentionEveryone in that channel, with a choice of Delete only, Delete and warn, or 10-minute timeout',
            },
            {
              title: 'Ghost ping alerts',
              body: 'Posts a non-pinging alert in chat and logs the incident (with optional warning) when someone deletes a message or edits out a mention within an hour, skipping staff deletions and targets who already replied. Note: only messages seen since the bot’s last restart are tracked',
            },
            {
              title: 'Security audit (/audit)',
              body: 'Flags dangerous @everyone flags, missing MentionSpam rules, and privileged roles that anyone can @mention, with a one-click fix on the dashboard',
            },
          ],
          links: [
            { href: '/en/blog/discord-bot-administrator-permission', label: 'Run /audit to check bot and role permissions' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I stop regular members from using @everyone on Discord?',
          a: 'Go to Server Settings > Roles > @everyone and turn off Mention @everyone, @here, and All Roles, then confirm no public channel overwrite turns it back on with a green check',
        },
        {
          q: 'What is the maximum mention limit in Discord AutoMod?',
          a: 'Discord’s Block Mention Spam rule lets you pick any cap between 1 and 50 unique mentions per message. Setting 5 to 8 blocks mass pings without disrupting normal conversations',
        },
        {
          q: 'Why can members still ping a moderator or staff role?',
          a: 'Either Allow anyone to @mention this role is switched on inside that role’s settings, or one of the member’s roles holds the Mention @everyone, @here, and All Roles permission',
        },
        {
          q: 'How do I catch ghost pings on Discord?',
          a: 'Discord does not log or flag ghost pings natively. Turning on Ghost Ping detection in Kotbo (Protection > Filters) calls out the user in chat without re-pinging anyone and sends details to your log channel',
        },
        {
          q: 'Does Discord AutoMod block moderators from mentioning people?',
          a: 'Users with Administrator or Manage Server are always exempt from AutoMod. For other staff roles, add them to the AutoMod exempt roles list (up to 20 roles per rule)',
        },
      ],
    },
  },
};
