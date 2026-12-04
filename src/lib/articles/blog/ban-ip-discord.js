/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'ban-ip-discord', en: 'does-discord-ip-ban' },
  date: '2027-01-11',
  author: 'Kotbo',
  modules: ['sanctions', 'double_accounts'],
  series: 'alts',
  text: {
    fr: {
      title: 'Ban IP sur Discord : ce qu’un bannissement bloque vraiment',
      h1: 'Ban IP sur Discord : comment fonctionne vraiment un ban serveur et un ban plateforme',
      description:
        'Un ban Discord bloque-t-il l’IP ? Différence entre ban de serveur par les modérateurs et suspension Trust & Safety, limites réseau et gestion avec Kotbo.',
      lead: 'Quand tu bannis quelqu’un d’un serveur Discord, il arrive qu’un proche sur le même Wi-Fi soit bloqué aussi, alors qu’un perturbateur revient cinq minutes plus tard en 4G. Comprendre ce que Discord bloque côté serveur et côté plateforme évite de perdre du temps avec de fausses promesses',
      tldr: 'Un modérateur ne voit jamais l’adresse IP d’un membre et ne peut pas bannir une IP à la main. Lors d’un ban serveur, Discord bloque le compte et associe en interne l’adresse IP du moment pour ce serveur précis, ce qu’une connexion mobile ou un VPN contourne aussitôt ; seuls les bans plateforme de Discord peuvent bloquer une IP globalement',
      sections: [
        {
          h2: 'Ban serveur vs ban plateforme Discord',
          body: 'Sur Discord, deux mécanismes très différents portent le nom de bannissement. Le premier dépend de ton équipe sur ton serveur ; le second vient uniquement de l’équipe Trust & Safety et des systèmes automatisés de Discord',
          table: {
            caption: 'Comparaison entre ban serveur, blocage IP serveur et suspension Discord',
            headers: ['Type de blocage', 'Qui le décide', 'Ce qui est bloqué', 'Portée'],
            rows: [
              ['Ban de serveur', 'Admin, modo ou bot via l’ID', 'L’identifiant du compte Discord', 'Uniquement ton serveur'],
              ['Blocage réseau interne au ban', 'Système Discord en arrière-plan', 'L’IP associée lors du ban (invisible au staff)', 'Uniquement ton serveur'],
              ['Suspension de compte', 'Discord Trust & Safety', 'Tout le compte et parfois ses alts reliés', 'Toute la plateforme Discord'],
              ['Blocage IP / appareil Discord', 'Systèmes anti-abus de Discord', 'L’accès à l’API et aux connexions depuis cette IP', 'Toute la plateforme Discord'],
            ],
          },
        },
        {
          h2: 'Ce qu’un ban de serveur bloque vraiment',
          body: 'Quand tu cliques sur Bannir (ou qu’un bot appelle l’API de bannissement avec un identifiant utilisateur), tu transmets uniquement l’ID du compte. Ni toi ni aucun bot sur Discord ne recevez l’adresse IP du membre. En coulisses, Discord mémorise quand même l’adresse IP liée à cette session pour empêcher un autre compte sur exactement la même connexion de rejoindre ce serveur. Ce blocage interne reste invisible pour ton staff et s’arrête dès que la personne change de réseau (données mobiles, redémarrage de box à IP dynamique, VPN)',
        },
        {
          h2: 'Les dommages collatéraux sur un même Wi-Fi',
          body: 'Parce que le blocage réseau interne ne distingue pas deux personnes derrière une même box, deux cas fréquents posent problème aux modérateurs',
          points: [
            'Deux membres de la même famille, deux colocataires ou des étudiants sur le réseau d’une résidence se retrouvent bloqués dès que l’un d’eux est banni',
            'Si tu débannis le compte d’origine ou si le blocage pose problème à un proche innocent, le staff ne dispose d’aucun outil Discord pour consulter ou éditer la liste d’IP bloquées',
            'Sur une connexion partagée, bannir un second compte ne règle pas le faux positif : il faut passer par un échange avec le staff ou un formulaire d’appel',
          ],
          links: [
            { href: '/blog/appel-ban-discord-formulaire-unban', label: 'Mettre en place un formulaire d’appel de ban' },
          ],
        },
        {
          h2: 'Ce qu’aucun bot Discord ne peut faire',
          body: 'Aucun bot ne peut ajouter une adresse IP à la liste de bans de ton serveur ni lire les IP des membres directement depuis Discord. Méfie-toi des bots ou sites qui promettent un « ban IP en un clic » sur Discord : soit ils parlent d’une vérification web externe où le membre doit cliquer un lien, soit ils racontent n’importe quoi',
        },
        {
          h2: 'Gérer les bans et les comptes liés avec Kotbo',
          body: 'Kotbo ne promet pas de ban IP impossible : le module Sanctions et le module Doubles comptes sont gratuits et gardent une trace propre côté serveur. Quand ton staff confirme un lien entre deux comptes, toute sanction appliquée à l’un (warn, kick, ban, tempban) se synchronise sur les comptes liés dans le même casier. En parallèle, la fonction Hygiène des bans repère automatiquement les comptes supprimés dans ta liste de bans et propose un bouton pour les nettoyer en un clic',
          commands: [
            { name: '/sanction ban membre:@membre raison:<motif>', body: 'Bannit le compte avec un motif obligatoire et synchronise la sanction sur ses doubles comptes validés' },
            { name: '/sanction tempban membre:@membre duree:<durée> raison:<motif>', body: 'Bannit temporairement puis lève le ban automatiquement à l’échéance' },
            { name: '/sanction list membre:@membre', body: 'Affiche tout l’historique des sanctions d’un membre, même après un départ' },
          ],
          links: [
            { href: '/blog/contournement-ban-discord', label: 'Empêcher un membre banni de revenir avec un alt' },
            { href: '/blog/sanctions-discord-warn-mute-ban', label: 'Construire une échelle de sanctions claire sur Discord' },
          ],
        },
      ],
      faq: [
        {
          q: 'Un ban Discord est-il un ban IP ?',
          a: 'Un ban de serveur bloque d’abord l’identifiant du compte. Discord bloque aussi en interne l’adresse IP utilisée au moment du ban pour ce serveur précis, mais les modérateurs ne la voient pas et ne peuvent pas bannir d’IP manuellement',
        },
        {
          q: 'Un modérateur Discord peut-il voir mon adresse IP ?',
          a: 'Non. Ni les administrateurs d’un serveur ni les bots Discord n’ont accès à ton adresse IP via Discord. Seul Discord (la plateforme) la connaît, sauf si tu ouvres un lien web externe hors de Discord',
        },
        {
          q: 'Pourquoi mon frère ou mon colocataire est-il bloqué quand je suis banni d’un serveur ?',
          a: 'Parce que le blocage réseau interne de Discord bloque l’adresse IP du routeur pour ce serveur. Deux personnes sur le même Wi-Fi partagent la même IP publique',
        },
        {
          q: 'Comment savoir si Discord m’a banni au niveau de la plateforme ?',
          a: 'Une suspension plateforme bloque ton compte sur tout Discord et t’envoie un message système officiel visible dans Paramètres utilisateur > État du compte. Contrairement à un ban serveur, tu peux la contester auprès du support officiel de Discord',
        },
      ],
    },
    en: {
      title: 'Does Discord IP Ban? What Server and Platform Bans Block',
      h1: 'Does Discord IP ban? How server bans and platform suspensions really work',
      description:
        'Does Discord IP ban users? Learn what a server ban actually blocks, why moderators never see IP addresses, when Discord blocks IPs and how Kotbo helps.',
      lead: 'Ban someone from a Discord server and their roommate on the same Wi-Fi might suddenly get blocked too, while a determined troll comes back five minutes later over mobile data. Knowing what Discord actually blocks at the server level versus the platform level saves your staff from chasing myths',
      tldr: 'Server moderators never see IP addresses and cannot issue a manual IP ban on Discord. A server ban targets the user ID while Discord quietly blocks that connection’s IP from rejoining the same server, which mobile data or a VPN bypasses; only Discord Trust & Safety can block an IP platform-wide',
      sections: [
        {
          h2: 'Server ban vs platform IP ban',
          body: 'Two completely different systems get called a Discord ban. One is triggered by your server moderators and bots; the other is enforced globally by Discord Trust & Safety and automated abuse systems',
          table: {
            caption: 'Comparison between Discord server bans, internal IP blocks and platform bans',
            headers: ['Ban type', 'Who triggers it', 'What gets blocked', 'Scope'],
            rows: [
              ['Server ban', 'Server mod, admin or bot', 'The Discord User ID', 'Your server only'],
              ['Internal guild IP block', 'Discord backend automatically', 'The IP used at ban time (hidden from mods)', 'Your server only'],
              ['Account suspension', 'Discord Trust & Safety', 'The entire account and linked alts', 'All of Discord'],
              ['Platform IP / device block', 'Discord anti-abuse systems', 'Connections and API access from that IP', 'All of Discord'],
            ],
          },
        },
        {
          h2: 'What a server ban actually blocks',
          body: 'When a moderator clicks Ban or a bot calls the Discord ban endpoint, the only input sent is the User ID. Neither server owners nor Discord bots ever receive a member’s IP address. Behind the scenes, Discord also ties that user’s current network IP to the guild ban so a brand-new account on the exact same router gets stopped when trying to rejoin. That backend block is invisible to your staff and stops working the moment someone switches to phone data, reboots a dynamic IP router or turns on a VPN',
        },
        {
          h2: 'Collateral blocks on shared Wi-Fi',
          body: 'Because Discord’s hidden guild IP block cannot tell two people apart behind one home router, two innocent situations catch moderators off guard',
          points: [
            'Siblings, roommates or students on campus Wi-Fi get blocked from rejoining a server when one person on the network is banned',
            'Moderators have no interface to inspect, whitelist or remove a hidden guild IP block separately from the User ID ban',
            'When a false block happens, staff need a clean way to review the member outside Discord, such as a ban appeal form',
          ],
          links: [
            { href: '/en/blog/discord-ban-appeal-form', label: 'Set up a Discord ban appeal form' },
          ],
        },
        {
          h2: 'What no Discord bot can do',
          body: 'No bot can submit an IP address to Discord’s ban list or pull IP addresses out of Discord’s gateway. Be wary of any bot or website advertising one-click Discord IP bans: either it relies on an external web verification link that members have to open outside Discord, or it is overpromising',
        },
        {
          h2: 'Managing bans and linked alts in Kotbo',
          body: 'Instead of promising impossible IP bans, Kotbo focuses on what works reliably inside your server. Both the Sanctions and Alt accounts modules are free. Once your staff confirms a link between two accounts, any warn, kick, tempban or ban applied to one syncs across its validated alts in the same member dossier. Ban hygiene also detects deleted Discord accounts on your ban list so staff can clear stale bans in one click',
          commands: [
            { name: '/sanction ban', body: 'Permanently bans the chosen member with a mandatory reason and syncs the ban across validated linked alts' },
            { name: '/sanction tempban', body: 'Bans the member for a set duration and automatically unbans the account when it expires' },
            { name: '/sanction list', body: 'Displays the full sanction history for a member, even after they leave' },
          ],
          links: [
            { href: '/en/blog/discord-ban-evasion', label: 'How to slow down ban evasion on Discord' },
            { href: '/en/blog/how-to-warn-someone-on-discord', label: 'Build a clear warn, mute and ban ladder' },
          ],
        },
      ],
      faq: [
        {
          q: 'Does a Discord server ban IP ban you?',
          a: 'Primarily it bans your Discord account ID. Discord’s backend also quietly blocks the IP address connected at the time from rejoining that specific server, though mods never see the IP and cannot ban IPs manually',
        },
        {
          q: 'Can Discord server admins or bots see my IP address?',
          a: 'No. Discord never shares user IP addresses with server owners, moderators or bots. A third-party tool can only see your IP if you click an external link outside Discord',
        },
        {
          q: 'Why is my roommate blocked when I got banned from a server?',
          a: 'Discord’s internal server-level IP block stops any connection from the same public router IP from joining that server. Both accounts share the same home IP',
        },
        {
          q: 'How is a Discord platform IP ban different from a server ban?',
          a: 'A platform ban comes from Discord Trust & Safety for severe Terms of Service violations and blocks access across all of Discord. Only platform bans can be appealed through Discord Support',
        },
      ],
    },
  },
};
