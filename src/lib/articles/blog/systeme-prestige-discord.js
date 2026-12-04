/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'systeme-prestige-discord', en: 'discord-prestige-system' },
  date: '2027-02-18',
  author: 'Kotbo',
  modules: ['prestige'],
  series: 'community',
  text: {
    fr: {
      title: 'Système de prestige Discord : relancer les anciens',
      h1: 'Système de prestige Discord : paliers compétitifs, séries et relance des anciens',
      description:
        'Système de prestige sur Discord : paliers compétitifs RP, séries d’activité, décroissance sur inactivité et réinitialisation douce sans effacer l’XP totale.',
      lead: 'Sur un vieux serveur Discord, les membres de la première année trônent tout en haut du classement d’XP même s’ils ne passent plus depuis des mois. Un système de prestige redonne un objectif aux anciens sans punir ceux qui tiennent à leur niveau historique',
      tldr: 'Discord n’intègre ni niveaux ni prestige. Alors que certains bots proposent une remise à zéro manuelle du niveau contre un badge, le module Prestige de Kotbo ajoute une couche compétitive en points RP au-dessus des niveaux : 19 paliers par défaut de Bronze I à Master, séries quotidiennes avec jokers de gel, décroissance optionnelle sur inactivité et remise à zéro douce en fin de saison sans jamais effacer l’XP totale',
      sections: [
        {
          h2: 'Le plafond des systèmes de niveaux',
          body: 'Un système d’XP classique finit toujours par se figer. Une fois les premiers paliers de rôles débloqués et le top 10 occupé par des comptes présents depuis deux ans, plus personne n’a de raison de surveiller sa progression',
          points: [
            'Les anciens atteignent le dernier rôle récompense et n’ont plus aucun objectif',
            'Les membres inactifs gardent leur rang indéfiniment puisque l’XP ne baisse jamais',
            'Les nouveaux comprennent vite qu’ils ne rattraperont jamais le sommet du classement',
          ],
          links: [
            { href: '/blog/recompenses-niveaux-roles-discord', label: 'Structurer des rôles récompenses par niveau sans saturer le serveur' },
          ],
        },
        {
          h2: 'Deux approches du prestige Discord',
          body: 'Avant de configurer quoi que ce soit, distingue les deux logiques utilisées sur Discord, car elles ne produisent pas le même effet sur la communauté',
          table: {
            caption: 'Prestige par remise à zéro de niveau vs classement compétitif RP',
            headers: ['Modèle', 'Principe', 'Impact sur l’XP et les rôles', 'Adapté à'],
            rows: [
              ['Reset manuel de niveau', 'Au niveau max, le membre repart niveau 0 contre un grade Prestige 1, 2…', 'Efface le niveau actuel (ou le remplace)', 'Serveurs RPG purs habitués au grind'],
              ['Prestige compétitif RP (Kotbo)', 'Points de prestige (RP) liés à l’activité, avec paliers, séries et decay', 'L’XP et les niveaux restent intacts ; seuls les RP bougent', 'Communautés actives qui veulent garder leurs niveaux acquis'],
            ],
          },
        },
        {
          h2: 'Comment marche Prestige dans Kotbo',
          body: 'Dans Kotbo, le module Prestige (inclus dans l’offre Plus, et adossé au module gratuit Niveaux) ne touche pas à l’XP historique. Il convertit l’XP réellement gagnée en points RP, ce qui applique d’office tes délais anti-spam, tes salons exclus et ton plafond quotidien. Tu peux aussi ajouter des RP sur les réactions (avec plafond journalier) et choisir parmi cinq préréglages dans le dashboard : Classique, Sprint, Compétitif, Compact (6 paliers sans divisions) ou Marathon (24 paliers)',
          items: [
            { title: 'Échelle de paliers et rôles', body: 'Par défaut, 19 paliers de Bronze I à Master, ajustables par courbe (nombre de paliers, rythme, divisions), avec rôles Discord associés palier par palier en mode exclusif ou cumulé' },
            { title: 'Séries d’activité et gels', body: 'Revenir chaque jour augmente un multiplicateur de RP. Des gels hebdomadaires protègent la série si un membre rate un jour' },
            { title: 'Décroissance sur inactivité', body: 'En option, un membre absent au-delà du délai de grâce perd des RP chaque jour jusqu’à un palier plancher protégé, sans jamais perdre son niveau d’XP' },
            { title: 'Événements multiplicateurs', body: 'Lance un Message Rush, un Reaction Storm ou un Vocal Time en une commande pour multiplier les RP (×2 par défaut, réglable jusqu’à ×10) pendant une durée précise' },
          ],
          links: [
            { href: '/blog/classement-discord', label: 'Combiner plusieurs classements texte, vocal et XP sans flood' },
          ],
        },
        {
          h2: 'Commandes /prestige et /prestige-admin',
          body: 'Les membres suivent leur progression depuis Discord ou sur la page publique de prestige du serveur, tandis que les admins pilotent les règles ou les boosts ponctuels',
          commands: [
            { name: '/prestige rank membre:<membre>', body: 'Affiche la carte compétitive : palier actuel, RP, barre vers le palier suivant, série en cours, gels restants et meilleur palier atteint' },
            { name: '/prestige top', body: 'Affiche le classement RP du serveur' },
            { name: '/prestige streaks', body: 'Classe les plus longues séries d’activité en cours sur le serveur' },
            { name: '/prestige global et /prestige global-optout', body: 'Montre le classement RP inter-serveurs et laisse chaque membre s’en retirer s’il veut rester visible uniquement sur ton serveur' },
            { name: '/prestige-admin event type:<type> duree_minutes:<min>', body: 'Démarre un multiplicateur temporaire de RP (Message Rush, Reaction Storm, Vocal Time ou Custom) pour relancer une soirée' },
          ],
        },
        {
          h2: 'Relancer les anciens sans tout effacer',
          body: 'Retirer de force le niveau 80 d’un habitué crée souvent plus de frustration que d’envie de rejouer. En gardant ses niveaux intacts et en faisant bouger uniquement le prestige RP, un ancien membre revient avec son statut historique intact, mais doit participer de nouveau pour retrouver Master ou défendre sa série. Si tu actives aussi les saisons dans Kotbo, la clôture d’une saison archive le classement RP et applique un soft reset (25 % des RP conservés par défaut) pour redonner une chance à tout le monde. Et si un cas isolé réclame une remise à zéro manuelle de l’XP, /leveling xp reset reste disponible pour les administrateurs',
          links: [
            { href: '/blog/systeme-niveaux-xp-discord', label: 'Voir tous les réglages du module Niveaux Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'Est-ce que le prestige efface les niveaux XP des membres ?',
          a: 'Pas dans Kotbo. Le module Prestige gère des points RP séparés de l’XP totale : un membre conserve toujours son niveau et ses rôles de niveau, même si son RP baisse par inactivité ou lors d’un reset de saison',
        },
        {
          q: 'Comment fonctionne la perte de points en cas d’inactivité ?',
          a: 'Le decay est optionnel. Tu fixes un nombre de jours de tolérance, la perte quotidienne en RP (fixe ou en pourcentage) et un palier plancher sous lequel le membre ne descend pas',
        },
        {
          q: 'Comment activer le système de prestige sur Discord avec Kotbo ?',
          a: 'Active d’abord le module Niveaux, puis ouvre la page Prestige du dashboard (ou /prestige-admin setup). Choisis un préréglage comme Classique ou Compact et associe tes rôles aux paliers si tu le souhaites',
        },
        {
          q: 'Un membre peut-il garder sa série s’il s’absente un week-end ?',
          a: 'Oui, si les gels de série sont activés. Chaque semaine de présence peut accorder des jokers de gel consommés automatiquement sur les jours manqués dans la limite configurée',
        },
      ],
    },
    en: {
      title: 'Discord Prestige System: Ranks, Streaks & Decay',
      h1: 'Discord prestige system: competitive tiers, streaks and keeping veterans active',
      description:
        'How a Discord prestige system keeps veterans active: competitive RP tiers, daily streaks with freezes, inactivity decay and soft resets without wiping XP.',
      lead: 'On an older Discord server, year-one members often sit at the top of the XP leaderboard long after they stopped talking. A prestige system gives regulars something fresh to chase without stripping away the levels they already earned',
      tldr: 'Discord has no built-in leveling or prestige system. While some bots use a manual level reset for a badge, Kotbo’s Prestige module layers competitive RP (Ranked Points) on top of Leveling: 19 default tiers from Bronze I to Master, daily activity streaks with freezes, optional inactivity decay and seasonal soft resets while keeping all-time XP intact',
      sections: [
        {
          h2: 'When classic level systems stall',
          body: 'Standard XP curves always hit a wall once a community matures. Early role rewards are claimed, the top 10 stops moving and regulars lose their reason to check their rank',
          points: [
            'Veterans reach the highest level role and hit a dead end',
            'Inactive accounts hold top leaderboard spots forever because XP never drops',
            'Newer active members see a gap they can never realistically close',
          ],
          links: [
            { href: '/en/blog/discord-level-roles', label: 'Design Discord level role rewards without role clutter' },
          ],
        },
        {
          h2: 'Two ways to run prestige on Discord',
          body: 'Before turning on a prestige system, pick the model that fits how your community treats long-term progress',
          table: {
            caption: 'Level-wipe prestige vs competitive RP prestige',
            headers: ['Approach', 'How it works', 'Effect on XP & roles', 'Best fit'],
            rows: [
              ['Manual level reset', 'Reach max level, reset back to 0 to gain Prestige 1, 2 and up', 'Resets current level to earn a prestige badge', 'Grind-heavy RPG servers'],
              ['Competitive RP Prestige (Kotbo)', 'RP ranks tied to current activity, streaks and optional decay', 'All-time XP and level roles stay untouched', 'Active communities protecting earned levels'],
            ],
          },
        },
        {
          h2: 'How Kotbo’s Prestige module works',
          body: 'Kotbo’s Prestige module (part of the Plus plan, layered over the free Leveling module) plugs directly into Leveling rather than recounting messages from scratch. Whenever a member earns valid XP, a fraction converts into RP, inheriting your spam cooldowns, channel exclusions and daily XP caps. You can also grant capped reaction RP and start from five dashboard presets: Classic, Sprint, Competitive, Compact (6 tiers, no divisions) or Marathon (24 tiers)',
          items: [
            { title: 'Tier ladder and role sync', body: 'Nineteen default tiers from Bronze I up to Master, tuned by a curve (tier count, pace, divisions), with Discord roles bound per tier in either exclusive or stacked mode' },
            { title: 'Daily streaks and freezes', body: 'Showing up consecutive days builds an RP multiplier, while weekly streak freezes absorb missed days within your grace limit' },
            { title: 'Optional inactivity decay', body: 'Past a grace period, inactive members lose RP per day down to a protected floor tier, without ever losing XP or level roles' },
            { title: 'Timed multiplier events', body: 'Trigger a Message Rush, Reaction Storm, Vocal Time or Custom boost window to multiply RP gains (2x by default, up to 10x) during a live push' },
          ],
          links: [
            { href: '/en/blog/discord-leaderboard', label: 'Build text, voice and economy leaderboards without spam' },
          ],
        },
        {
          h2: 'Prestige commands and public board',
          body: 'Members can check their standing inside Discord or on the server’s public Prestige page, while admins configure rules and boosts via /prestige-admin',
          commands: [
            { name: '/prestige rank', body: 'Shows a member’s competitive card: current tier, RP, progress bar, active streak, streak freezes and peak tier' },
            { name: '/prestige top', body: 'Displays the server’s competitive RP top 10' },
            { name: '/prestige streaks', body: 'Lists the longest active daily streaks on the server' },
            { name: '/prestige global', body: 'Shows the cross-server RP leaderboard; members can opt out anytime with the global opt-out subcommand' },
            { name: '/prestige-admin', body: 'Configures RP rates, decay rules, tier roles, manual RP adjustments and live RP multiplier events (options display in your Discord language)' },
          ],
        },
        {
          h2: 'Re-engaging veterans without wiping XP',
          body: 'Forcing a longtime regular back to level 1 often creates resentment rather than excitement. Keeping all-time XP untouched while letting Prestige RP rise, decay or soft-reset at season end solves both sides: veterans keep their historic level roles, yet returning after a break gives them a real climb back to Master. If an admin truly needs to zero out a specific member’s XP, Kotbo’s leveling admin reset command handles individual cases',
          links: [
            { href: '/en/blog/discord-leveling-system-bot', label: 'Review Kotbo’s core leveling and XP settings' },
          ],
        },
      ],
      faq: [
        {
          q: 'Does Kotbo Prestige wipe my members’ XP and levels?',
          a: 'No. Kotbo stores Prestige RP separately from Leveling XP. Members keep their all-time levels and level reward roles even if their RP drops from decay or a seasonal soft reset',
        },
        {
          q: 'How does inactivity decay work in a Discord prestige system?',
          a: 'Decay is optional in Kotbo. You set the grace period in days, the daily RP loss after that window and a floor tier below which a member cannot fall',
        },
        {
          q: 'Do you need Leveling enabled to use Prestige in Kotbo?',
          a: 'Yes. Because RP is derived from valid XP gains (respecting cooldowns and ignored channels), turning on Prestige requires the Leveling module',
        },
        {
          q: 'Can members protect their daily activity streak?',
          a: 'Yes. When streak freezes are enabled, members earn weekly freezes up to a cap that automatically cover a missed day without breaking their streak',
        },
      ],
    },
  },
};
