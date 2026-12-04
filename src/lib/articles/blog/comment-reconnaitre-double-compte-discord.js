/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'comment-reconnaitre-double-compte-discord', en: 'how-to-tell-if-someone-is-an-alt-discord' },
  date: '2027-01-06',
  author: 'Kotbo',
  modules: ['double_accounts'],
  series: 'alts',
  text: {
    fr: {
      title: 'Reconnaître un double compte Discord : signes et méthode',
      h1: 'Comment reconnaître un double compte sur Discord : signes et méthode staff',
      description:
        'Comment reconnaître un double compte sur Discord : les signes visibles sur le profil, les arrivées et les messages, ce que le staff vérifie et l’aide d’un bot.',
      lead: 'Un membre banni ou sanctionné revient rarement avec le même pseudo, mais il garde presque toujours les mêmes réflexes. Sans preuve directe côté Discord, reconnaître un double compte repose sur un faisceau d’indices simples à croiser avant de trancher',
      tldr: 'Discord ne lie jamais deux comptes publiquement : pour reconnaître un alt, ton staff croise la date de création, l’invitation utilisée, les habitudes de connexion et le style d’écriture. Kotbo automatise ce recoupement sur les arrivées et affiche chaque signal dans un rapport pour que le modérateur tranche sans bannir un innocent',
      sections: [
        {
          h2: 'Les signes sur le profil et à l’arrivée',
          body: 'Les premiers indices apparaissent dès que le compte entre sur le serveur. Aucun ne suffit seul, mais deux ou trois réunis justifient une vérification',
          points: [
            'Un compte créé quelques heures ou quelques jours avant de rejoindre, souvent sans avatar personnalisé ni bannière',
            'Un pseudo construit sur la même base que celui d’un membre connu ou banni, avec un chiffre en plus ou un caractère inversé',
            'Une arrivée qui suit de près un bannissement, une exclusion ou un départ conflictuel',
            'L’utilisation d’un lien d’invitation privé déjà emprunté par un autre compte, ou créé par un membre suspect',
            'Des serveurs en commun identiques ou les mêmes comptes tiers affichés sur le profil (Steam, Spotify, Twitch)',
          ],
        },
        {
          h2: 'Les habitudes dans les salons et en vocal',
          body: 'Une fois installé, un double compte trahit souvent son propriétaire par sa façon de parler et par ses horaires. Un membre peut changer d’avatar en dix secondes, beaucoup plus difficilement de rythme',
          items: [
            {
              title: 'Style d’écriture et tics de langage',
              body: 'Mêmes fautes récurrentes, mêmes abréviations, même ponctuation ou mêmes emojis personnalisés',
            },
            {
              title: 'Alternance horaire stricte',
              body: 'Les deux comptes écrivent sur les mêmes tranches horaires mais ne répondent jamais à la même minute',
            },
            {
              title: 'Relais en salon vocal',
              body: 'L’un quitte un vocal et l’autre rejoint le même salon quelques secondes plus tard, sans jamais y être ensemble',
            },
            {
              title: 'Connaissance du serveur',
              body: 'Un « nouveau » qui connaît déjà les blagues internes, les anciens conflits ou les habitudes d’un salon privé',
            },
          ],
        },
        {
          h2: 'Grille de vérification manuelle du staff',
          body: 'Avant d’accuser un membre en public, suis une grille fixe en cinq minutes. Tu gardes les mêmes critères pour tout le monde et tu évites les erreurs sur des amis ou des colocataires',
          table: {
            caption: 'Grille de tri manuel pour reconnaître un alt Discord',
            headers: ['Élément vérifié', 'Où regarder dans Discord', 'Signal faible', 'Signal fort à croiser'],
            rows: [
              ['Âge du compte', 'Profil ou ID en mode développeur', 'Compte vieux de quelques semaines', 'Compte créé juste après un ban récent'],
              ['Invitation utilisée', 'Journal d’audit ou suivi d’invitations', 'Lien public du serveur', 'Même code privé ou inviteur déjà sanctionné'],
              ['Profil et connexions', 'Fiche profil du membre', 'Absence d’avatar', 'Même jeu, même bio ou compte tiers identique'],
              ['Activité vocale et texte', 'Historique des salons', 'Horaires proches', 'Relais vocal sans chevauchement et tics identiques'],
              ['Réaction à une question', 'Message privé ou ticket staff', 'Hésitation normale', 'Connaissance précise d’une sanction passée'],
            ],
          },
        },
        {
          h2: 'Ce que Discord ne montre jamais au staff',
          body: 'Discord n’expose ni l’adresse IP, ni l’appareil utilisé, ni la liste des comptes reliés au sélecteur de compte. Un site externe qui promet de révéler les alts de n’importe quel utilisateur à partir de son seul identifiant invente ses résultats. Sur Discord, seul l’historique de ton serveur fournit des indices réels',
        },
        {
          h2: 'Ce que Kotbo recoupe automatiquement',
          body: 'Le module Doubles comptes de Kotbo est gratuit et analyse chaque arrivée en croisant sept familles de signaux : identité, chronologie, réseau d’invitations, comportement écrit (si la journalisation des messages est active), activité vocale, historique de sanctions et vérification technique par lien OAuth. Chaque alerte arrive dans ton salon de logs avec le détail des raisons et des boutons pour confirmer le lien ou marquer un faux positif',
          commands: [
            { name: '/dc scan', body: 'Analyse les membres déjà présents dont le compte a été créé peu avant leur arrivée (option seuil_jours de 1 à 30, 3 jours par défaut)' },
            { name: '/dc list cible:@membre', body: 'Affiche tous les comptes officiellement liés à ce membre sur le serveur' },
            { name: '/casier voir membre:@membre', body: 'Ouvre la fiche complète du membre avec ses sanctions, ses notes et ses signaux' },
          ],
          links: [
            { href: '/blog/detecter-doubles-comptes-discord', label: 'Méthode pas à pas pour vérifier un double compte avec Kotbo' },
            { href: '/fonctionnalites/detection-doubles-comptes', label: 'Voir le détecteur de doubles comptes Kotbo' },
          ],
        },
        {
          h2: 'Trancher sans punir un innocent',
          body: 'Un score élevé reste une piste, jamais une condamnation automatique. Kotbo ne bannit jamais seul sur une détection : c’est un modérateur qui vérifie le contexte, demande des précisions si besoin, puis confirme le lien ou rejette l’alerte. Chaque rejet ajuste le modèle de ton serveur pour réduire les faux positifs suivants',
          links: [
            { href: '/blog/contournement-ban-discord', label: 'Freiner le contournement de ban sur Discord' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment savoir si quelqu’un a un double compte sur Discord ?',
          a: 'Croise plusieurs indices : âge du compte, moment d’arrivée après un départ ou un ban, invitation utilisée, ressemblance du profil et tics d’écriture. Discord ne fournit aucun outil natif qui relie deux comptes pour les modérateurs',
        },
        {
          q: 'Peut-on voir les doubles comptes avec un ID Discord ?',
          a: 'Non. Un identifiant Discord donne seulement la date de création du compte. Aucun site ni bot ne peut connaître la liste complète des comptes d’une personne à partir de son ID',
        },
        {
          q: 'Comment reconnaître un alt qui change de pseudo et d’avatar ?',
          a: 'Regarde les signaux qui ne se maquillent pas vite : le lien d’invitation utilisé, les horaires de connexion, l’alternance en vocal, la connaissance du serveur et le style des messages',
        },
        {
          q: 'Un compte récent est-il forcément un double compte ?',
          a: 'Non. Beaucoup de vrais nouveaux membres créent un compte Discord le jour où ils rejoignent un serveur. Attends toujours un second indice avant d’agir',
        },
      ],
    },
    en: {
      title: 'How to Tell If Someone Is an Alt on Discord: Clear Signs',
      h1: 'How to tell if someone is an alt on Discord: clues and staff checks',
      description:
        'How to tell if someone is an alt on Discord: profile clues, join timing, chat and voice habits, a manual staff checklist and what a bot checks.',
      lead: 'A banned or sanctioned member rarely comes back under the same name, yet they almost always keep the same habits. Because Discord hides links between accounts, spotting an alt means reading several clues together before making a call',
      tldr: 'Discord never links accounts publicly for moderators: telling if someone is an alt comes down to checking account age, invite source, schedule patterns and writing style. Kotbo automates that cross-check on join and shows every signal in a report so a moderator makes the final decision',
      sections: [
        {
          h2: 'Profile and arrival clues',
          body: 'The first hints show up the moment the account enters your server. None proves anything alone, though two or three together justify a closer look',
          points: [
            'An account created hours or days before joining, often with the default avatar and an empty bio',
            'A username built on the same root as a known or banned member, with extra digits or swapped letters',
            'A join timed shortly after a ban, timeout or heated departure',
            'Joining through a private invite already used by another account, or created by a flagged member',
            'Matching mutual servers or identical connected accounts shown on the profile (Steam, Spotify, Twitch)',
          ],
        },
        {
          h2: 'Chat and voice habits that give alts away',
          body: 'Once settled in, an alt often betrays its owner through speech and timing. Anyone can swap a profile picture in ten seconds, whereas changing daily habits takes real effort',
          items: [
            {
              title: 'Writing style and phrasing',
              body: 'The same recurring typos, abbreviations, punctuation habits and favorite custom emojis',
            },
            {
              title: 'Strict schedule alternation',
              body: 'Two accounts active during the same hours of the day that never send messages in the same minute',
            },
            {
              title: 'Voice channel handoffs',
              body: 'One account leaves a voice channel and the other joins the exact same channel seconds later, never overlapping',
            },
            {
              title: 'Insider server knowledge',
              body: 'A brand-new member who already knows old inside jokes, past drama or rules of a gated channel',
            },
          ],
        },
        {
          h2: 'A five-minute staff checklist',
          body: 'Before calling someone out in public chat, run through a consistent check. Keeping the same rubric for everyone avoids false accusations against siblings, friends or roommates',
          table: {
            caption: 'Manual staff checklist for spotting a Discord alt account',
            headers: ['What to check', 'Where to look in Discord', 'Weak clue', 'Strong clue when paired'],
            rows: [
              ['Account age', 'Profile or developer mode ID', 'A few weeks old', 'Created right after a recent ban'],
              ['Invite used', 'Audit log or invite tracker', 'Public server invite', 'Same private code or flagged inviter'],
              ['Profile & links', 'User profile card', 'No custom avatar', 'Identical bio or shared Steam/Spotify link'],
              ['Voice & chat timing', 'Channel history', 'Similar online hours', 'Back-to-back voice swaps and identical phrasing'],
              ['Staff follow-up', 'DM or support ticket', 'Normal confusion', 'Detailed knowledge of a past sanction'],
            ],
          },
        },
        {
          h2: 'What Discord never shows moderators',
          body: 'Discord never exposes a user’s IP address, device details or the accounts tied to their Account Switcher. Any website claiming to reveal all of someone’s alts from a user ID alone is guessing or lying. Useful detection only happens inside your server using real join, invite and activity data',
        },
        {
          h2: 'What Kotbo cross-checks automatically',
          body: 'Kotbo’s alt account module is free and evaluates every join across seven signal families: identity, timing, invite network, writing behavior (when message logging is enabled), voice alternation, sanction history and optional OAuth link verification. Alerts land in your log channel with scored reasons and buttons to link the accounts or dismiss a false positive',
          commands: [
            { name: '/dc scan', body: 'Scans current members whose account was created shortly before joining (max_days option from 1 to 30, defaults to 3)' },
            { name: '/dc list target:@member', body: 'Lists all accounts officially linked to that member on the server' },
            { name: '/casier voir', body: 'Opens the chosen member’s full moderation file (by member or Discord ID) with sanctions, staff notes and detection signals' },
          ],
          links: [
            { href: '/en/blog/detect-discord-alt-accounts', label: 'Step-by-step guide to checking alt accounts with Kotbo' },
            { href: '/en/features/alt-account-detection', label: 'See Kotbo’s alt account detector' },
          ],
        },
        {
          h2: 'Make the call without banning innocents',
          body: 'A high suspicion score is an investigation lead, never an automatic verdict. Kotbo never bans on its own from a score: a human moderator checks the evidence, messages the member if needed, and either confirms the link or marks a false positive. Every rejection tunes your server’s weights so future alerts get cleaner',
          links: [
            { href: '/en/blog/discord-ban-evasion', label: 'How to handle ban evasion on Discord' },
          ],
        },
      ],
      faq: [
        {
          q: 'How can I tell if someone is an alt on Discord?',
          a: 'Look for overlapping clues: account creation date, joining right after a ban, the invite code used, matching profile links, voice handoffs and writing style. Discord offers no built-in way for mods to see linked accounts',
        },
        {
          q: 'Can you find someone’s alts using their Discord ID?',
          a: 'No. A Discord user ID only encodes when the account was created. No website or bot can look up someone’s hidden alt accounts from an ID alone',
        },
        {
          q: 'How do you spot an alt that changed its name and avatar?',
          a: 'Focus on clues that are hard to fake: which invite brought them in, voice channel alternation, active hours, knowledge of past server events and writing tics',
        },
        {
          q: 'Is a brand-new Discord account always an alt?',
          a: 'No. Plenty of legitimate newcomers make a Discord account the same day they join your server. Always wait for corroborating clues before taking action',
        },
      ],
    },
  },
};
