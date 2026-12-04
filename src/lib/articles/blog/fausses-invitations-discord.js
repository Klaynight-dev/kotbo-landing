/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'fausses-invitations-discord', en: 'fake-invites-discord' },
  date: '2027-02-01',
  author: 'Kotbo',
  modules: ['double_accounts'],
  series: 'alts',
  text: {
    fr: {
      title: 'Fausses invitations Discord : repérer les alts et triches',
      h1: 'Fausses invitations sur Discord : repérer les doubles comptes qui gonflent le compteur',
      description:
        'Repérer les fausses invitations Discord : alts jetables, va-et-vient, /invites basé sur les membres restés et détection de doubles comptes Kotbo.',
      lead: 'Dès qu’un serveur récompense les invitations (un rôle, des pièces, ou des chances en plus pour un giveaway), certains membres fabriquent de fausses arrivées. Ils créent deux ou trois alts, entrent par leur propre lien, parfois sortent et reviennent pour faire monter le compteur. Discord ne sait pas faire la différence entre un vrai nouvel arrivant et un compte jetable. Voici comment lire les vrais chiffres avec /invites et repérer la triche',
      tldr: 'Discord compte uniquement le nombre d’utilisations d’un lien, même si les comptes repartent aussitôt. Dans Kotbo, /invites leaderboard classe les membres selon les invités restés présents, la page Invitations repère les départs en rafale et le détecteur de doubles comptes signale les parrains dont les invités sont suspects.',
      sections: [
        {
          h2: 'Comment on gonfle un compteur d’invites',
          body: 'La triche aux invitations prend presque toujours l’une de ces quatre formes, faciles à reproduire sans aucun outil',
          points: [
            'Auto-invitation d’alts : le membre crée un ou plusieurs comptes secondaires et utilise sa propre invitation personnelle',
            'Allers-retours rapides : le même compte rejoint par le lien pour incrémenter le compteur d’utilisations, puis quitte le serveur quelques minutes plus tard et recommence',
            'Comptes muets invités en rafale : des comptes fraîchement créés rejoignent ensemble, ne postent jamais un mot et n’ouvrent aucun salon',
            'Échange circulaire : un membre invite un compte qui, plus tard, le réinvite ou invite les mêmes alts pour brouiller le lien direct',
          ],
        },
        {
          h2: 'Pourquoi Discord ne voit pas la triche',
          body: 'Dans Paramètres du serveur › Invitations, Discord affiche un simple chiffre à côté de chaque lien : le total d’utilisations depuis sa création. Si 12 comptes ont cliqué sur le lien et que 10 sont repartis dans l’heure, Discord continue d’afficher 12 utilisations. Il ne mesure ni la rétention, ni le nombre de retours d’un même compte, ni la ressemblance entre le créateur du lien et les comptes qui entrent',
          links: [
            { href: '/blog/tracker-invitations-discord', label: 'Tout savoir sur le suivi d’invitations avec Kotbo' },
          ],
        },
        {
          h2: 'Lire les vrais chiffres avec /invites',
          body: 'Avant même de chercher des doubles comptes, séparer les arrivées brutes des membres qui restent élimine la moitié des abus',
          commands: [
            { name: '/invites stats', body: 'Affiche pour toi ou pour un membre ciblé (option membre) : le total d’invitations, le nombre de membres encore présents, les membres partis, le taux de rétention et les 5 dernières arrivées avec leur statut Présent ou Parti' },
            { name: '/invites leaderboard', body: 'Classe les inviteurs uniquement sur le nombre de membres restés sur le serveur, et non sur le total brut. Faire entrer des comptes qui quittent le lendemain ne rapporte aucune place' },
          ],
          points: [
            'La page Invitations du dashboard complète ces commandes avec la liste des codes, les provenances nommées et les départs associés',
          ],
        },
        {
          h2: 'Comparer un vrai inviteur et un tricheur',
          body: 'Sur Discord, deux membres peuvent afficher exactement « 20 utilisations » sur leur lien tout en cachant deux réalités opposées',
          table: {
            caption: 'Exemple chiffré comparant 20 invitations légitimes et 20 fausses invitations',
            headers: ['Indicateur', 'Membre légitime (20 utilisations)', 'Triche aux alts (20 utilisations)'],
            rows: [
              ['Compteur natif Discord', '20 utilisations', '20 utilisations'],
              ['Membres encore présents (/invites)', '17 présents (85 % de rétention)', '3 présents (15 % de rétention)'],
              ['Comptes partis puis revenus', '0', '4 comptes revenus plusieurs fois'],
              ['Âge des comptes invités', 'Mélangé (semaines à années)', '12 comptes créés il y a moins de 3 jours'],
              ['Activité des invités', 'Plusieurs messages dans l’accueil', 'Zéro message, aucun avatar sur 9 comptes'],
            ],
          },
        },
        {
          h2: 'Croiser avec la détection de doubles comptes',
          body: 'Pour savoir si les comptes restés présents appartiennent au même individu que l’inviteur, le détecteur de doubles comptes de Kotbo (gratuit, page Comptes suspects) additionne plusieurs indices sans accuser sur un seul critère',
          items: [
            { title: 'Lien d’invitation ciblé', body: 'Kotbo relie le nouvel arrivant au créateur du lien utilisé, tout en ignorant les invitations publiques déjà utilisées 10 fois ou plus pour éviter les faux positifs sur ton lien principal' },
            { title: 'Parrain à répétition', body: 'Si un inviteur a déjà amené au moins trois comptes marqués comme suspects, un signal supplémentaire (same_inviter_multiple) remonte dans le dossier' },
            { title: 'Boucle et retours multiples', body: 'Les invitations mutuelles (A invite B et B invite A) et les comptes qui entrent puis quittent plusieurs fois (repeat_rejoiner) augmentent le score' },
            { title: 'Âge, profil et activité', body: 'Comptes jeunes sans avatar, pseudos proches ou paires avec moins de 5 messages s’ajoutent au score avant qu’un modérateur confirme ou rejette le lien' },
          ],
          links: [
            { href: '/blog/detecter-doubles-comptes-discord', label: 'Comment vérifier un double compte sur Discord' },
          ],
        },
        {
          h2: 'Bloquer les abus sur tes récompenses',
          body: 'Si tu organises un concours ou un système de récompenses basé sur les invitations, quatre garde-fous coupent l’envie de tricher',
          steps: [
            { title: 'Demande des invités restés et actifs', body: 'Dans les giveaways Kotbo, exige un minimum d’invitations restées et combine-le avec une condition d’ancienneté sur le serveur ou de messages' },
            { title: 'Suspends une invitation douteuse', body: 'Dans la page Invitations du dashboard, tu peux suspendre un code précis (Kotbo expulse toute nouvelle arrivée via ce code si les logs sont actifs) ou purger les comptes entrés par ce lien' },
            { title: 'Suspends un inviteur qui triche', body: 'Suspendre un créateur bloque ses invitations et purge en cascade les comptes qu’il a fait venir, avant de le rétablir si besoin dans l’onglet Suspensions' },
            { title: 'Encadre la création d’invitations', body: 'Avec /protection invites activer, tu peux limiter les liens à un usage unique ou demander une validation staff : Kotbo garde trace du vrai demandeur même quand il recrée le lien' },
          ],
          links: [
            { href: '/blog/giveaway-discord-sans-triche', label: 'Protéger un giveaway Discord contre la triche' },
          ],
        },
      ],
      faq: [
        { q: 'Comment savoir si quelqu’un utilise de fausses invitations sur Discord ?', a: 'Vérifie son taux de rétention avec /invites stats : beaucoup d’arrivées suivies de départs rapides sont le premier signe. Croise ensuite avec la page Comptes suspects de Kotbo pour voir si ses invités sont des comptes jeunes ou liés entre eux' },
        { q: 'Les personnes qui quittent le serveur comptent-elles dans /invites leaderboard ?', a: 'Non. Le classement de Kotbo trie les inviteurs selon le nombre de membres encore présents sur le serveur, pas sur le compteur brut d’utilisations' },
        { q: 'Un lien d’invitation public fausse-t-il la détection de doubles comptes ?', a: 'Non. Dès qu’une invitation atteint 10 utilisations sur le serveur, Kotbo la considère comme publique et n’utilise plus le lien avec son créateur comme indice de double compte' },
        { q: 'Comment annuler les arrivées d’une invitation utilisée pour tricher ?', a: 'Dans la page Invitations du dashboard, suspends l’invitation pour bloquer les prochains arrivants, ou lance une purge pour expulser les comptes déjà arrivés par ce lien' },
      ],
    },
    en: {
      title: 'Fake Invites on Discord: Spot Alt Farming and Bots',
      h1: 'Fake invites on Discord: how to spot alt farming and inflated invite counts',
      description:
        'How to catch fake Discord invites: alt accounts, join-leave loops, checking real retention with /invites, and pairing invite tracking with alt detection.',
      lead: 'Whenever a server ties rewards, giveaway entries, or roles to invites, some members try to game the counter. They spin up two or three alts, join through their own invite link, or leave and rejoin to bump the numbers. Discord’s invite menu doesn’t catch any of that. Here is how to read real retention with /invites and flag alt-farming inviters',
      tldr: 'Discord only shows total link uses and keeps counting accounts that leave five minutes later. Kotbo’s /invites leaderboard ranks members by invited users who actually stayed, the Invites page lets staff suspend or purge abusive links, and alt detection flags inviters who keep bringing in suspect accounts.',
      sections: [
        {
          h2: 'How fake Discord invites are farmed',
          body: 'Invite inflation almost always follows one of four patterns that require zero special tools',
          points: [
            'Self-inviting alts: a member creates secondary accounts and joins through their own invite code',
            'Join-and-leave loops: the same alt joins to bump Discord’s raw use counter, leaves shortly after, and joins again',
            'Silent throwaway batches: newly created accounts join through the link, never post a message, and sit empty at the bottom of the member list',
            'Mutual invite swaps: account A invites B, and later B invites A or the same group of alts to muddy the trail',
          ],
        },
        {
          h2: 'Why Discord’s invite count misses it',
          body: 'Inside Server Settings › Invites, Discord displays one number next to each link: total uses since creation. If 12 accounts clicked a link and 10 left an hour later, Discord still shows 12 uses. It tracks neither retention, repeat rejoins by the same user, nor any resemblance between the inviter and the accounts joining',
          links: [
            { href: '/en/blog/discord-invite-tracker', label: 'How invite tracking works in Kotbo' },
          ],
        },
        {
          h2: 'Checking real retention with /invites',
          body: 'Separating raw joins from members who actually stay already shuts down hit-and-run invite farming',
          commands: [
            { name: '/invites stats', body: 'Shows total invites, active members still present, members who left, retention rate, and the five latest joins with Present or Left status (for yourself or a chosen member)' },
            { name: '/invites leaderboard', body: 'Ranks inviters strictly by members still on the server rather than total uses. Bringing in accounts that leave the next day earns zero spots' },
          ],
          points: [
            'The dashboard’s Invites page expands on these commands with per-link stats, named sources, and a Suspensions tab',
          ],
        },
        {
          h2: 'Real inviter vs alt farmer: an example',
          body: 'Two members can show the exact same 20 uses in Discord’s settings while looking completely different under retention and alt checks',
          table: {
            caption: 'Worked comparison of 20 real invites vs 20 fake invites',
            headers: ['Metric', 'Real inviter (20 uses)', 'Alt farmer (20 uses)'],
            rows: [
              ['Native Discord invite count', '20 uses', '20 uses'],
              ['Members still present (/invites)', '17 present (85% retention)', '3 present (15% retention)'],
              ['Repeat rejoins by same account', '0', '4 repeat rejoins'],
              ['Age of invited accounts', 'Mixed (weeks to years)', '12 accounts under 3 days old'],
              ['Chat activity after joining', 'Most posted in welcome or chat', 'Zero messages, 9 with default avatars'],
            ],
          },
        },
        {
          h2: 'Pairing invites with alt account detection',
          body: 'When farmed alts stay on the server to look legitimate, Kotbo’s free Suspicious accounts engine adds invite clues to profile and timing signals without banning on a single guess',
          items: [
            { title: 'Targeted invite sponsor', body: 'Kotbo ties each join to the link creator, while automatically ignoring public links with 10 or more uses so your main server invite never creates false positives' },
            { title: 'Repeat suspect inviter', body: 'Once an inviter brings in three or more suspected alt accounts, an extra signal flags the pattern in the detection report' },
            { title: 'Invite loops and repeat rejoins', body: 'Mutual invite loops and accounts that join the server multiple times raise the suspicion score immediately' },
            { title: 'Age, missing avatars, and low activity', body: 'New accounts with default avatars, similar names, or pairs with under 5 messages stack until a moderator confirms or dismisses the link' },
          ],
          links: [
            { href: '/en/blog/detect-discord-alt-accounts', label: 'How to check alt accounts on Discord' },
          ],
        },
        {
          h2: 'Shutting down invite abuse on rewards',
          body: 'If you run invite-based giveaways or perks, four controls stop farming before rewards go out',
          steps: [
            { title: 'Require stayed invites and activity', body: 'In Kotbo giveaways, require a minimum number of invites that stayed alongside server age or message requirements' },
            { title: 'Suspend an abusive invite link', body: 'From the dashboard’s Invites page, suspend a specific code (Kotbo kicks any new arrival on that code when logs are on) or purge members who joined through it' },
            { title: 'Suspend a cheating inviter', body: 'Suspending a creator blocks all of their invite links and lets you cascade-purge accounts they brought in, with a restore option under Suspensions' },
            { title: 'Control who makes invites', body: 'With /protection invites enable, you can enforce single-use links or staff approval, while Kotbo still traces the real requester for alt detection' },
          ],
          links: [
            { href: '/en/blog/cheat-proof-discord-giveaway', label: 'Keep fake accounts out of Discord giveaways' },
          ],
        },
      ],
      faq: [
        { q: 'How do I tell if someone is using fake invites on Discord?', a: 'Check their retention rate with /invites stats: lots of joins followed by fast leaves is the clearest clue. Then check Suspicious accounts in Kotbo to see if the accounts they invited are brand new or linked together' },
        { q: 'Do members who leave count toward /invites leaderboard?', a: 'No. Kotbo’s /invites leaderboard sorts inviters by how many of their invited members are still present on the server, not by raw invite clicks' },
        { q: 'Will a public server invite link trigger fake alt alerts?', a: 'No. Once an invite code reaches 10 uses on the server, Kotbo treats it as a general invite and stops using the link creator as an alt-detection signal' },
        { q: 'How do I kick accounts that came from a fake-invite link?', a: 'Open the Invites page on Kotbo’s dashboard, suspend the code to block future joins through it, and use the purge option to remove current members who entered via that invite' },
      ],
    },
  },
};
