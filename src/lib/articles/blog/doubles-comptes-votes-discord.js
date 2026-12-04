/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'doubles-comptes-votes-discord', en: 'alt-accounts-discord-polls' },
  date: '2027-02-15',
  author: 'Kotbo',
  modules: ['suggestions', 'giveaways', 'double_accounts'],
  series: 'alts',
  text: {
    fr: {
      title: 'Doubles comptes et votes Discord : éviter la triche',
      h1: 'Éviter les votes truqués par des doubles comptes sur Discord',
      description:
        'Éviter les votes d’alts sur Discord : réglages natifs pour tes sondages, garde-fous des suggestions, conditions de giveaway et contrôle des votants avec Kotbo.',
      lead: 'Dès qu’un vote débloque un avantage, une décision importante ou un lot, certains membres sortent leurs doubles comptes. Sur Discord, les sondages natifs, les réactions et les boutons comptent un vote par compte, jamais par personne. Tu ne peux pas empêcher quelqu’un de créer un second compte, mais tu peux rendre la triche visible et la freiner avant le vote',
      tldr: 'Discord compte les votes par compte et non par personne, mais ses sondages natifs affichent qui a voté pour chaque option. Limite tes salons de vote à un rôle vérifié, garde un niveau de vérification élevé, puis utilise Kotbo pour filtrer les suggestions et giveaways par ancienneté et activité tout en gardant les votants visibles du staff',
      sections: [
        {
          h2: 'Pourquoi les alts faussent les votes',
          body: 'Chaque système de vote sur Discord repose sur l’identifiant du compte qui clique. Trois formats attirent particulièrement le bourrage d’urnes',
          points: [
            'Les sondages sur des choix serrés : quelques alts suffisent à faire basculer une règle ou un événement',
            'Les boîtes à idées : un membre poste une suggestion puis la pousse en haut de la file avec ses comptes secondaires',
            'Les concours et giveaways : des comptes jetables multiplient les chances de gagner un lot',
          ],
        },
        {
          h2: 'Limiter la triche sans aucun bot',
          body: 'Avant même d’ajouter un bot, deux réglages natifs de Discord coupent la plupart des comptes créés le jour même pour voter',
          items: [
            {
              title: 'Fermer le salon à @everyone',
              body: 'Retire à @everyone la permission d’ajouter des réactions et de voter, et réserve le salon à un rôle obtenu après avoir passé ton accueil ou atteint un palier d’activité',
            },
            {
              title: 'Monter le niveau de vérification',
              body: 'Dans les paramètres du serveur, passe au niveau Élevé (membre depuis plus de 10 minutes) ou Très élevé (téléphone vérifié) si les votes comptent beaucoup',
            },
          ],
        },
        {
          h2: 'Vérifier qui vote dans un sondage',
          body: 'Les sondages natifs de Discord (1 heure à 1 semaine dans l’application, jusqu’à 10 réponses) ne sont pas anonymes. N’importe quel membre autorisé peut cliquer sur le compteur d’une réponse pour voir la liste des comptes qui ont voté',
          points: [
            'En cas de score serré, ouvre la liste des votants de l’option gagnante avant d’appliquer la décision',
            'Repère les comptes sans avatar, arrivés la veille, qui n’ont jamais écrit un message dans le serveur',
            'Sur un vote par réaction, clique sur Détails des réactions pour faire le même tri à la main',
          ],
          table: {
            caption: 'Comparatif des systèmes de vote face aux doubles comptes',
            headers: ['Format de vote', 'Limite native Discord', 'Ce que Kotbo ajoute'],
            rows: [
              ['Sondage natif Discord', '1 vote par compte, votants visibles', 'Liens de comptes connus dans le casier'],
              ['Boîte à idées (Suggestions)', 'Aucune limite par âge en natif', 'Âge compte/serveur à l’envoi et votants visibles du staff'],
              ['Concours (Giveaways)', 'Aucun filtre sur l’ancienneté', 'Jusqu’à 15 conditions, validation staff et relance'],
              ['Décisions d’équipe', 'Aucun suivi par grade', 'Module Sondages staff (offre Plus) réservé à l’équipe'],
            ],
          },
        },
        {
          h2: 'Protéger les suggestions avec Kotbo',
          body: 'Dans Kotbo, le module Suggestions sépare ce que les membres voient de ce que le staff contrôle. Pour tes consultations internes entre modérateurs, le module Sondages staff (offre Plus) existe à part et reste réservé à l’équipe',
          steps: [
            {
              title: 'Pose les garde-fous sur /suggest',
              body: 'Dans Suggestions › Réglages, choisis les rôles autorisés à proposer puis ouvre Garde-fous pour fixer un âge minimum du compte, une ancienneté sur le serveur (0 à 365 jours) et un délai entre deux idées',
            },
            {
              title: 'Active Votants visibles du staff',
              body: 'Ce réglage laisse les compteurs seuls côté membres, mais donne au staff le détail de qui a voté Pour et Contre chaque suggestion dans le dashboard',
            },
            {
              title: 'Ouvre le casier depuis un votant',
              body: 'Dans la fenêtre des votants, clique sur un pseudo suspect pour ouvrir sa fiche membre et voir s’il est relié à un autre compte déjà présent dans la liste',
            },
          ],
          links: [
            { href: '/blog/salon-suggestion-discord', label: 'Créer un salon suggestion Discord avec votes et statuts' },
          ],
        },
        {
          h2: 'Verrouiller les giveaways à lots',
          body: 'C’est sur les lots que les doubles comptes reviennent le plus vite. La commande de giveaway Kotbo vérifie les conditions au clic puis une seconde fois au tirage et en cas de relance. Sur la page Giveaways, l’option Une personne, une entrée empêche aussi les comptes déjà liés dans Kotbo de participer deux fois',
          commands: [
            {
              name: '/giveaway lancer lot:<lot> gagnants:1 duree:1440',
              body: 'Lance un tirage sur 24 heures avec le nombre de gagnants voulu',
            },
            {
              name: 'anciennete_compte:30 anciennete_membre:7',
              body: 'Écarte les comptes de moins d’un mois et les arrivées de la semaine',
            },
            {
              name: 'messages_min:20 niveau:3 validation:true',
              body: 'Exige une vraie activité et bloque la remise du lot tant que le staff n’a pas validé le gagnant',
            },
            {
              name: '/giveaway relancer id:<id>',
              body: 'Tire un autre gagnant si le premier s’avère être un double compte, en revérifiant toutes les conditions',
            },
          ],
          links: [
            { href: '/blog/giveaway-discord-sans-triche', label: 'Toutes les conditions anti-triche pour un giveaway Discord' },
          ],
        },
        {
          h2: 'Repérer et trancher un vote multiple',
          body: 'Kotbo ne supprime pas automatiquement des votes sur un sondage natif ou une suggestion : il réunit les indices pour que ton équipe tranche sans erreur',
          points: [
            'Active la détection de doubles comptes dans Protection › Comptes suspects pour repérer les arrivées liées par profil, invitation, comportement ou vérification technique',
            'Demande aux membres qui ont un compte secondaire légitime de le déclarer avec /dc report pour éviter les faux soupçons le jour d’un vote',
            'Quand deux comptes liés ont voté du même côté, retire les voix en double du décompte final et applique le règlement prévu',
          ],
          links: [
            { href: '/blog/detecter-doubles-comptes-discord', label: 'Détecter les doubles comptes sur Discord : méthode et bot' },
          ],
        },
      ],
      faq: [
        {
          q: 'Discord bloque-t-il les doubles comptes dans les sondages natifs ?',
          a: 'Non. Un sondage natif limite à un vote par compte Discord, mais une personne avec deux comptes sur le serveur peut voter deux fois. Comme le vote n’est pas anonyme, tu peux toutefois inspecter la liste des votants',
        },
        {
          q: 'Peut-on limiter les votes d’un sondage Discord par ancienneté ?',
          a: 'Pas directement dans le sondage natif, mais tu peux restreindre l’accès du salon à un rôle attribué après un certain temps ou un certain niveau d’activité sur le serveur',
        },
        {
          q: 'Comment voir qui a voté sur une suggestion Kotbo ?',
          a: 'Active l’option Votants visibles du staff dans la page Suggestions › Réglages du dashboard. Ton équipe verra la liste des votants Pour et Contre, tandis que les membres ne verront que les totaux',
        },
        {
          q: 'Comment éviter qu’un alt gagne un giveaway Discord ?',
          a: 'Ajoute des conditions d’ancienneté de compte, d’ancienneté sur le serveur et d’activité (messages ou niveau) au lancement, et active l’option validation pour vérifier le gagnant avant de remettre le lot',
        },
      ],
    },
    en: {
      title: 'Stop Alt Accounts From Rigging Discord Polls & Votes',
      h1: 'How to stop alt accounts from rigging Discord polls, suggestions and giveaways',
      description:
        'Stop alt accounts from skewing Discord polls, suggestions and giveaways: native Discord checks, role gates, voter inspection and entry conditions with Kotbo.',
      lead: 'Whenever a vote decides a rule change, a community event or a prize, some members bring out alt accounts. Native Discord polls, reactions and button votes all enforce one vote per account, never one vote per person. You cannot stop someone from creating a second account, yet you can make vote stuffing hard to pull off and easy to spot',
      tldr: 'Discord counts votes per account rather than per person, though native polls reveal who voted for each option. Gate voting channels behind a verified or active role, turn up server verification, and use Kotbo’s age guards, giveaway conditions and staff-only voter lists to catch duplicate votes',
      sections: [
        {
          h2: 'Why alts skew Discord votes',
          body: 'Every voting surface on Discord checks the account ID clicking the button or reaction. Three formats draw the most alt-account abuse',
          points: [
            'Close community polls: a handful of spare accounts can flip a rule vote or event choice',
            'Suggestion boards: a user posts an idea and pushes it to the top of the queue with alt votes',
            'Giveaways and contests: throwaway accounts multiply entry odds for prizes',
          ],
        },
        {
          h2: 'Native Discord checks first',
          body: 'Before adding any bot rules, two built-in Discord server settings block most throwaway accounts created just to vote',
          items: [
            {
              title: 'Lock the channel from @everyone',
              body: 'Remove Add Reactions and voting access from @everyone, then grant the channel to a role earned after onboarding or real activity',
            },
            {
              title: 'Raise the verification level',
              body: 'In Server Settings, set verification to High (member for over 10 minutes) or Highest (verified phone) when community votes carry real stakes',
            },
          ],
        },
        {
          h2: 'Auditing native poll voters',
          body: 'Discord’s native polls run from 1 hour to 1 week in the app with up to 10 choices, and they are not anonymous. Anyone who can view the channel can click a choice’s vote count to inspect every account on that option',
          points: [
            'Before acting on a narrow result, open the voter list on the leading option',
            'Look for default avatars, accounts created days earlier or profiles with zero messages in the server',
            'On reaction-based votes, open Reaction Details to run the exact same check',
          ],
          table: {
            caption: 'How each Discord vote type handles alt accounts',
            headers: ['Vote format', 'Native Discord check', 'What Kotbo adds'],
            rows: [
              ['Discord native poll', '1 vote per account, voters visible', 'Known alt links on member case files'],
              ['Suggestions board', 'No account age limit natively', 'Account/server age guards on submit + staff voter list'],
              ['Giveaways', 'No activity or age filters', 'Up to 15 entry conditions, staff validation and reroll'],
              ['Internal team votes', 'No rank weighting', 'Staff polls module (Plus plan) restricted to team members'],
            ],
          },
        },
        {
          h2: 'Protecting suggestions in Kotbo',
          body: 'Kotbo’s Suggestions module keeps public vote counts clean while giving moderators tools to audit suspicious spikes. For internal team consultations, Kotbo has a separate Staff polls module (Plus plan) locked to staff members',
          steps: [
            {
              title: 'Set submission safeguards',
              body: 'Under Suggestions › Settings, choose optional allowed roles, then open Safeguards to set a minimum account age, minimum server days (0 to 365) and a submission cooldown',
            },
            {
              title: 'Enable Voters visible to staff',
              body: 'Members still only see total counts, while staff can open the full list of For and Against voters on any suggestion in the dashboard',
            },
            {
              title: 'Inspect suspect voters in one click',
              body: 'Click any voter inside the dashboard voters modal to open their member dossier and see if they are already linked to another account on your server',
            },
          ],
          links: [
            { href: '/en/blog/discord-suggestion-bot', label: 'How to set up a Discord suggestion channel with Kotbo' },
          ],
        },
        {
          h2: 'Locking down giveaways with conditions',
          body: 'Prizes are the fastest magnet for alt accounts. Kotbo checks giveaway requirements when someone clicks to join, again before the draw and again on a reroll. In Giveaways settings, turning on One person, one entry also stops accounts already linked in Kotbo from entering twice',
          commands: [
            {
              name: '/giveaway start',
              body: 'Sets the prize, winner count and duration in minutes',
            },
            {
              name: 'Account age and member age options',
              body: 'Set minimum days for the Discord account and time on your server (for example 30 days and 7 days)',
            },
            {
              name: 'Minimum messages, level and validation options',
              body: 'Require real activity and hold prize payout until staff approves the drawn winner',
            },
            {
              name: '/giveaway reroll',
              body: 'Draws a replacement winner if the first pick turns out to be an alt, rechecking all requirements',
            },
          ],
          links: [
            { href: '/en/blog/cheat-proof-discord-giveaway', label: 'All entry requirements for a cheat-proof Discord giveaway' },
          ],
        },
        {
          h2: 'Spotting and handling alt voters',
          body: 'Kotbo does not silently strip votes out of native Discord polls or suggestions on its own: it surfaces the evidence so your staff makes the final call',
          points: [
            'Turn on alt detection in Protection › Suspicious accounts so newcomers are compared by profile, invite, behavior or technical verification',
            'Ask members with legitimate secondary accounts to declare them with /dc report so they are not misread during a tight vote',
            'When linked accounts vote on the same option, discount the duplicate votes from the final tally and apply your server rules',
          ],
          links: [
            { href: '/en/blog/detect-discord-alt-accounts', label: 'How to detect alt accounts on Discord by hand or bot' },
          ],
        },
      ],
      faq: [
        {
          q: 'Does Discord stop alt accounts from voting in native polls?',
          a: 'No. Native Discord polls limit voting to one choice per account (unless multiselect is on), so someone with two accounts on the server can vote twice. Because polls are not anonymous, you can inspect the voter list to catch throwaway accounts',
        },
        {
          q: 'Can you restrict Discord poll votes by account age?',
          a: 'Not inside the native poll menu itself, but you can lock the channel to a role granted only after a set time or activity milestone on the server',
        },
        {
          q: 'Can staff see who voted on a Kotbo suggestion?',
          a: 'Yes, when Voters visible to staff is turned on under Suggestions › Settings in the dashboard. Regular members still see only the vote totals',
        },
        {
          q: 'How do I stop alt accounts from winning a Discord giveaway?',
          a: 'Combine account age, server tenure and message or level requirements when starting the giveaway, and enable staff validation so moderators review the winner before awarding the prize',
        },
      ],
    },
  },
};
