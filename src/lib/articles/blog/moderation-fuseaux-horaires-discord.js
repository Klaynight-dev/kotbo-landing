/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'moderation-fuseaux-horaires-discord', en: 'discord-moderation-time-zones' },
  date: '2027-03-26',
  author: 'Kotbo',
  modules: ['automod'],
  series: 'staff',
  text: {
    fr: {
      title: 'Modération Discord et fuseaux horaires : couvrir la nuit',
      h1: 'Modérer un serveur Discord sur plusieurs fuseaux horaires sans laisser la nuit à découvert',
      description:
        'Organiser la modération Discord sur plusieurs fuseaux horaires : relais d’équipe, réglages natifs, AutoMod et anti-raid la nuit avec Kotbo.',
      lead: 'Sur un serveur francophone ou international, presque tout le staff dort entre 2 h et 7 h. C’est souvent ce créneau que choisissent les raids, les liens de phishing et les disputes qui dérapent. Pour tenir la nuit sans épuiser ton équipe locale, il faut combiner un vrai relais par fuseaux horaires et une couche automatique qui bloque le gros du bruit jusqu’au matin',
      tldr: 'Ne demande pas à tes modérateurs européens de veiller jusqu’à 4 h du matin. Découpe la couverture en trois blocs de 8 heures avec des modérateurs basés sur d’autres fuseaux, cale ton serveur sur un fuseau de référence, et mets l’AutoMod, le mode lent préventif, le salon piège et l’anti-raid de Kotbo en première ligne',
      sections: [
        {
          h2: 'Pourquoi la nuit concentre les incidents',
          body: 'Un serveur actif n’est jamais vraiment vide la nuit : des membres d’outre-mer, du Québec ou d’autres continents continuent de discuter pendant que l’équipe principale dort. Sans relais, deux problèmes reviennent chaque semaine',
          points: [
            'Les bots de spam et comptes piratés postent des arnaques dans dix salons avant qu’un modérateur ne se réveille',
            'Un conflit entre deux membres dégénère pendant deux heures et laisse cinquante messages à nettoyer au petit matin',
            'Les tickets ouverts à 3 h attendent cinq ou six heures sans première réponse',
            'Les modérateurs locaux qui essaient de couvrir les nuits finissent par décrocher en quelques semaines',
          ],
        },
        {
          h2: 'Ce que Discord couvre sans bot',
          body: 'Discord propose plusieurs réglages de base utiles quand personne n’est devant son écran, mais ils demandent souvent une action manuelle pour s’adapter à la nuit',
          items: [
            {
              title: 'Niveau de vérification',
              body: 'Exige au moins un e-mail vérifié ou cinq minutes sur le serveur avant d’écrire, ce qui freine déjà les comptes jetables',
            },
            {
              title: 'AutoMod natif',
              body: 'Bloque des mots interdits, le spam de mentions et les messages jugés suspects par Discord avant leur publication',
            },
            {
              title: 'Mode lent par salon',
              body: 'Tu peux activer un délai entre messages sur les salons publics, mais Discord ne l’active pas tout seul lors d’un pic soudain',
            },
            {
              title: 'Pause des invitations et des MP',
              body: 'Efficace en urgence, mais Discord lève automatiquement la pause après 24 heures au maximum si personne ne la relance',
            },
          ],
        },
        {
          h2: 'Répartir le staff en trois créneaux',
          body: 'La solution durable reste de recruter deux ou trois modérateurs qui vivent réellement sur les fuseaux décalés (par exemple Québec/Amériques pour le créneau nocturne européen, ou Asie-Pacifique pour la fin de nuit). Pas besoin d’avoir dix personnes par créneau : deux modérateurs fiables avec des outils clairs suffisent',
          steps: [
            {
              title: 'Choisis un fuseau horaire unique pour les logs',
              body: 'Dans Réglages du serveur sur dash.kotbo.fr, fixe le fuseau horaire de référence du serveur. Les plannings, réunions et graphiques de couverture parlent alors la même heure pour toute l’équipe',
            },
            {
              title: 'Laisse une note de passage de relais',
              body: 'Un message court dans le salon staff en fin de soirée indique les tickets en cours, les membres sous surveillance et le niveau d’alerte actif',
            },
            {
              title: 'Centralise les absences hors créneau',
              body: 'Avec /absent declarer (offre Plus), un modo d’un autre fuseau signale ses congés dans le calendrier partagé pour éviter de découvrir un créneau vide au dernier moment',
            },
          ],
        },
        {
          h2: 'Mettre AutoMod et anti-raid en relais',
          body: 'Même avec une équipe répartie, il y aura toujours des heures creuses. Les modules AutoMod et Protection anti-raid de Kotbo (tous deux inclus dans l’offre gratuite) tiennent les salons automatiquement jusqu’à la relève',
          commands: [
            {
              name: '/protection antiraid activer',
              body: 'Déclenche le mode raid tout seul dès qu’une vague d’arrivées dépasse ton seuil (par défaut 10 arrivées en 60 secondes), verrouille ou force le captcha, et se lève après la durée réglée',
            },
            {
              name: '/protection scam activer',
              body: 'Supprime automatiquement les liens de phishing et faux Nitro, avec alerte et sanction configurable sur l’auteur',
            },
            {
              name: '/shield panneau',
              body: 'Publie les cinq niveaux Shield dans un salon staff : un modérateur de nuit passe au niveau 3 ou 2 en un clic s’il est seul face à une attaque, sans défaire les réglages d’origine au retour au niveau 5',
            },
            {
              name: '/protection status',
              body: 'Affiche au modérateur qui prend son relais l’état exact du mode raid, des verrous actifs et des signalements en attente',
            },
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Régler chaque filtre AutoMod sur Kotbo' },
            { href: '/blog/proteger-serveur-discord-raid', label: 'Guide complet de protection anti-raid' },
          ],
        },
        {
          h2: 'Un relais d’équipe simple à tenir',
          body: 'En plus des commandes ci-dessus, active le mode lent préventif dans Protection > Filtres (AutoMod) et le salon piège dans Salons : si plusieurs comptes spamment d’un coup, Kotbo pose un mode lent temporaire tout seul, et les bots qui écrivent dans le salon piège prennent une exclusion de 28 jours sans attendre un modérateur. Voici un modèle de couverture sur 24 heures basé sur l’heure de Paris',
          table: {
            caption: 'Exemple de rotation sur trois fuseaux horaires (heure de Paris)',
            headers: ['Créneau (Paris)', 'Zone du staff', 'Rôle humain', 'Relais automatique Kotbo'],
            rows: [
              ['08 h à 16 h', 'Europe (UTC+1 / UTC+2)', 'Traitement des tickets, appels et conflits longs', 'Filtres AutoMod + anti-scam en veille'],
              ['16 h à 00 h', 'Europe + début Amériques', 'Pic d’activité, événements vocaux, modération active', 'Mode lent préventif sur les salons généraux'],
              ['00 h à 08 h', 'Amériques / Pacifique ou astreinte', 'Surveillance alertes Shield, premier tri des tickets', 'Anti-raid auto, salon piège et verrou comptes récents'],
            ],
          },
          links: [
            { href: '/fonctionnalites/automod-discord', label: 'Voir le détail du module AutoMod Kotbo' },
          ],
        },
        {
          h2: 'Repérer les heures qui manquent de bras',
          body: 'Inutile de deviner à quelle heure recruter. Dans Analytics (onglet Staff > Tickets et réactivité, offre Plus), la grille « Quand les tickets attendent » croise les 7 jours de la semaine et les 24 heures de la journée selon le fuseau du serveur. Les cases les plus foncées montrent exactement les tranches horaires où la première réponse médiane dépasse une heure, ce qui indique où placer le prochain recrutement sur un fuseau complémentaire',
        },
      ],
      faq: [
        {
          q: 'Comment modérer un serveur Discord la nuit sans recruter à l’aveugle ?',
          a: 'Regarde d’abord à quelles heures ton serveur reste actif ou reçoit des tickets, puis recrute un ou deux modérateurs déjà basés sur un fuseau adapté (par exemple au Québec pour une communauté francophone). Complète avec l’AutoMod et l’anti-raid automatique pour les heures calmes',
        },
        {
          q: 'L’AutoMod et l’anti-raid de Kotbo fonctionnent-ils si aucun admin n’est connecté ?',
          a: 'Oui. Les filtres AutoMod (spam, mode lent préventif, liens, mentions), le filtre anti-scam, le salon piège et la détection automatique des vagues d’arrivées tournent 24 h/24 côté bot et sont inclus dans l’offre gratuite',
        },
        {
          q: 'Quelle différence entre le verrou d’invitations Discord et celui de Kotbo ?',
          a: 'La pause native des invitations et MP dans Discord s’arrête au bout de 24 heures. Avec /protection joinlock on et /protection dmlock on, Kotbo peut maintenir le blocage tant que tu ne le coupes pas (ou pour la durée en heures que tu fixes)',
        },
        {
          q: 'Comment un modérateur qui prend son relais sait ce qui s’est passé la nuit ?',
          a: 'Il tape /protection status pour vérifier les verrous et le mode raid, consulte le salon de logs dédié aux déclenchements AutoMod et lit le Journal d’activité du dashboard',
        },
      ],
    },
    en: {
      title: 'Discord Moderation Across Time Zones: Night Coverage',
      h1: 'How to moderate a Discord server across time zones without leaving night shifts open',
      description:
        'Cover overnight Discord moderation across time zones: three-shift staff rotation, native slowmode, AutoMod, and anti-raid relays with Kotbo.',
      lead: 'Even on regional servers, chat stays active long after the main moderation team logs off. Most raid waves, phishing links, and midnight arguments happen during those quiet hours because attackers know nobody is watching. Covering 24 hours does not mean forcing local volunteers to stay up until 4 a.m.: it takes time-zone rotation backed by automated relays',
      tldr: 'Split daily coverage into three 8-hour blocks across complementary time zones instead of burning out local night owls. Anchor the server on one reference timezone in Kotbo, and put AutoMod, preventive slowmode, a honeypot channel, and automatic anti-raid on guard between shifts',
      sections: [
        {
          h2: 'Why night hours draw the worst raids',
          body: 'Every server has a stretch of three to six hours where local staff are asleep while overseas members or bots are awake. Without a plan for that window, the same issues repeat every week',
          points: [
            'Compromised accounts and spam bots drop scam links across public channels before anyone wakes up',
            'A heated argument spirals for hours and leaves dozens of messages to clean up the next morning',
            'Support tickets opened overnight sit unanswered until midday',
            'Local mods who volunteer to cover late nights burn out and leave within a month',
          ],
        },
        {
          h2: 'What Discord handles without a bot',
          body: 'Discord includes built-in safeguards you should turn on first, though most require manual upkeep when nobody is online',
          items: [
            {
              title: 'Verification level',
              body: 'Requiring a verified email or five to ten minutes of server membership blocks throwaway spam accounts from posting right away',
            },
            {
              title: 'Native AutoMod',
              body: 'Filters blocked keywords, mention spam, and suspected spam before messages hit public channels',
            },
            {
              title: 'Per-channel slowmode',
              body: 'Slows down fast chats manually, though Discord will not turn slowmode on by itself when a sudden burst starts overnight',
            },
            {
              title: 'Pause Invites and Pause DMs',
              body: 'Stops new joins and server DMs during an attack, but Discord lifts both pauses automatically after 24 hours unless someone renews them',
            },
          ],
        },
        {
          h2: 'Split coverage into three 8-hour blocks',
          body: 'Reliable overnight coverage comes from recruiting one or two mods who live in offset time zones, such as US/Canada moderators for a European server or Asia-Pacific moderators for an American one. Two dependable mods per block with clear handoff habits beat a large roster of exhausted local volunteers',
          steps: [
            {
              title: 'Set one reference timezone on the server',
              body: 'In Kotbo under Server settings, pick the server’s IANA timezone so logs, schedules, meetings, and ticket heatmaps display on a single clock',
            },
            {
              title: 'Keep a short handoff note in staff chat',
              body: 'At shift change, note open tickets, watched accounts, and the current Shield level so the incoming mod does not have to scroll back 300 messages',
            },
            {
              title: 'Track time off ahead of empty shifts',
              body: 'With /absent declarer (Plus plan), moderators log upcoming leave into the shared staff calendar so leads spot coverage gaps early',
            },
          ],
        },
        {
          h2: 'Set up AutoMod and anti-raid as relay',
          body: 'Even a three-region team has quiet gaps. Kotbo’s AutoMod and Anti-raid modules (both free with no time limit) catch automated abuse and hand incoming moderators clean logs',
          commands: [
            {
              name: '/protection antiraid enable',
              body: 'Switches the server into raid mode automatically when joins pass your threshold (default 10 joins in 60 seconds), locks joins or forces captcha, and releases after the configured duration',
            },
            {
              name: '/protection scam enable',
              body: 'Deletes known phishing and fake Nitro links on sight, alerts staff, and applies your chosen punishment',
            },
            {
              name: '/shield panel',
              body: 'Posts the five-step Shield control panel in a staff channel so a lone night mod can step down to level 3 or 2 in one click, and morning staff can return cleanly to level 5',
            },
            {
              name: '/protection status',
              body: 'Shows the incoming shift the live state of raid mode, join/DM locks, locked channels, and pending member reports',
            },
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Configure every AutoMod filter in Kotbo' },
            { href: '/en/blog/discord-anti-raid-bot', label: 'Step-by-step Discord anti-raid setup' },
          ],
        },
        {
          h2: 'A shift handoff schedule teams actually use',
          body: 'Alongside those commands, enable preventive slowmode under Protection > Filters and create a honeypot channel under Channels. If several accounts flood chat at once, Kotbo turns on temporary slowmode automatically, while spam bots hitting the honeypot receive a 28-day timeout on the spot. Here is a practical 24-hour layout using UTC as reference',
          table: {
            caption: 'Sample three-zone moderation relay (UTC reference)',
            headers: ['Window (UTC)', 'Staff region', 'Human focus', 'Kotbo automated relay'],
            rows: [
              ['08:00 to 16:00', 'Europe / Africa', 'Full ticket queue, ban appeals, heavy mediation', 'Standard AutoMod + scam filter'],
              ['16:00 to 00:00', 'Americas + late Europe', 'Peak chat, voice events, active channel patrols', 'Preventive slowmode on busy channels'],
              ['00:00 to 08:00', 'Asia-Pacific / late Americas', 'Shield alerts, urgent reports, triage tickets', 'Auto anti-raid, honeypot, new-account age filter'],
            ],
          },
          links: [
            { href: '/en/features/discord-automod', label: 'See Kotbo AutoMod features' },
          ],
        },
        {
          h2: 'Spot empty hours before tickets pile up',
          body: 'Instead of guessing which timezone needs another moderator, open Analytics > Staff > Tickets and responsiveness (Plus plan). The "When tickets wait" grid maps every day of the week against all 24 hours in your server timezone and darkens slots where median first-response times climb past an hour, showing exactly which shift lacks coverage',
        },
      ],
      faq: [
        {
          q: 'How do I get 24/7 Discord moderation without burning out my team?',
          a: 'Recruit one or two trusted moderators in complementary time zones rather than asking local mods to stay up late, and pair them with automated AutoMod, slowmode, and raid-detection relays for quiet gaps',
        },
        {
          q: 'Do Kotbo’s AutoMod and anti-raid work when no staff are online?',
          a: 'Yes. Message filters, preventive slowmode, scam filtering, the honeypot channel, and automatic join-wave raid mode all run 24/7 on the bot and are included in the free plan',
        },
        {
          q: 'How is Kotbo’s join lock different from Discord’s native Pause Invites?',
          a: 'Discord automatically expires Pause Invites and Pause DMs after 24 hours. Kotbo’s /protection joinlock on and /protection dmlock on keep locks active for your chosen hours or permanently until staff lift them',
        },
        {
          q: 'How does the next shift catch up on what happened overnight?',
          a: 'They can run /protection status to check active locks or raid mode, scan the dedicated AutoMod log channel, and review recent actions in the dashboard Activity log',
        },
      ],
    },
  },
};
