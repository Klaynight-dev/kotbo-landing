/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'recompenses-niveaux-roles-discord', en: 'discord-level-roles' },
  date: '2027-01-23',
  author: 'Kotbo',
  modules: ['leveling'],
  series: 'community',
  text: {
    fr: {
      title: 'Rôles par niveau Discord : éviter d’en empiler 30',
      h1: 'Récompenses de niveaux Discord : attribuer des rôles d’XP sans encombrer les profils',
      description:
        'Configurer des rôles par palier d’XP sur Discord sans empiler 30 rôles par membre : paliers utiles, remplacement automatique et resync sur Kotbo (gratuit).',
      lead: 'Créer un rôle pour chaque palier de niveau semble motivant au lancement d’un serveur, jusqu’au jour où les profils affichent quinze pastilles colorées et où Discord atteint son plafond de 250 rôles. Tu peux récompenser la fidélité par paliers d’XP sans transformer la fiche des membres en sapin de Noël. Voici comment structurer tes paliers et régler le remplacement automatique dans Kotbo',
      tldr: 'Discord n’offre ni XP ni rôles de niveau natifs et limite chaque serveur à 250 rôles. Garde 5 à 7 paliers lisibles et désactive le cumul dans Kotbo (gratuit) : le bot garde uniquement le rôle du palier le plus haut et retire les anciens dès qu’un membre monte, ou lors d’un resync après un changement de courbe',
      sections: [
        {
          h2: 'Pourquoi éviter 30 rôles de niveau',
          body: 'Discord plafonne chaque serveur à 250 rôles au total, intégrations comprises. Mettre un rôle tous les cinq niveaux jusqu’au niveau 150 mange déjà trente emplacements et rend la liste des rôles pénible à administrer',
          points: [
            'La fiche profil d’un habitué déborde de pastilles redondantes (Niveau 5, Niveau 10, Niveau 15, Niveau 20)',
            'Une couleur choisie sur un rôle plus bas dans la pile disparaît dès qu’un rôle supérieur porte une autre teinte',
            'Les modérateurs mettent plus de temps à repérer les vrais rôles de droit ou de sanction au milieu de trente grades décoratifs',
            'Avec cinq à sept paliers bien espacés, chaque montée garde une vraie valeur',
          ],
        },
        {
          h2: 'Ce que Discord gère sans bot',
          body: 'Rien côté XP : Discord ne suit pas l’activité en messages ou en vocal et n’attribue aucun rôle automatiquement selon un score. Les rôles manuels, l’Onboarding et les rôles de boost restent les seuls outils natifs, tous indépendants de l’activité au fil des semaines. Un bot de niveaux reste indispensable, et certains bots payants bloquent encore ces rôles de récompense derrière un abonnement',
          links: [
            { href: '/alternatives/mee6', label: 'Comparer les rôles de niveau gratuits de Kotbo face à MEE6' },
          ],
        },
        {
          h2: 'Remplacer ou cumuler dans Kotbo',
          body: 'Sur dash.kotbo.fr, page Niveaux, onglet Progression, la colonne de droite gère tes récompenses gratuitement et sans plafond de paliers. Un interrupteur nommé « Cumuler les rôles de récompense » décide si les rôles s’empilent ou se remplacent',
          items: [
            {
              title: 'Mode remplacement (interrupteur coupé, par défaut)',
              body: 'Quand un membre passe un nouveau palier, Kotbo lui donne le nouveau rôle et retire tous les rôles de niveau inférieurs. Chaque membre ne porte jamais qu’un seul rôle de rang sur son profil',
            },
            {
              title: 'Mode cumul (interrupteur activé)',
              body: 'Le membre conserve tous les rôles de niveau déjà obtenus. Utile uniquement si chaque rôle ouvre un droit précis (accès à un salon média, droit de poster des liens, accès vocal dédié) que le palier suivant ne porte pas',
            },
            {
              title: 'Rattrapage automatique sur le prochain gain d’XP',
              body: 'Si tu ajoutes ou retires un palier plus tard, Kotbo compare les rôles portés par le membre avec son niveau courant à son prochain gain d’XP et corrige l’écart sans intervention',
            },
            {
              title: 'Sécurité sur les permissions sensibles',
              body: 'Kotbo refuse automatiquement d’attribuer un rôle de récompense s’il contient la permission Administrateur, même s’il figure par erreur dans la liste',
            },
          ],
          links: [
            { href: '/blog/systeme-niveaux-xp-discord', label: 'Régler les gains d’XP et les salons exclus dans Kotbo' },
          ],
        },
        {
          h2: 'Barème type en 5 paliers lisibles',
          body: 'Plutôt qu’un rôle à chaque niveau pair, associe chaque palier à un changement concret ou à une durée d’activité réaliste. Voici un barème éprouvé pour un serveur communautaire avec la courbe par défaut',
          table: {
            caption: 'Exemple de 5 paliers d’XP sans empilement sur le profil',
            headers: ['Niveau', 'Nom du rôle', 'Ce qu’il change', 'Mode conseillé'],
            rows: [
              ['Niveau 3', '@Actif', 'Accès aux réactions externes ou envoi d’images', 'Remplacé au palier suivant'],
              ['Niveau 10', '@Habitué', 'Création de fils publics et sondages', 'Remplacé au palier suivant'],
              ['Niveau 25', '@Pilier', 'Couleur distincte dans la liste des membres', 'Remplacé au palier suivant'],
              ['Niveau 50', '@Vétéran', 'Accès au salon réservé aux anciens', 'Remplacé au palier suivant'],
              ['Niveau 80', '@Légende', 'Badge visuel rare pour les membres de long terme', 'Rôle final unique'],
            ],
          },
        },
        {
          h2: 'Hiérarchie Discord et resync de courbe',
          body: 'Deux précautions évitent les blocages quand tu crées tes rôles ou ajustes ta courbe d’XP après quelques mois',
          steps: [
            {
              title: 'Place le rôle de Kotbo au-dessus des rôles de niveau',
              body: 'Dans Paramètres du serveur > Rôles, le rôle du bot doit être strictement plus haut que tous les rôles de récompense, sinon Discord refuse l’ajout comme le retrait',
            },
            {
              title: 'Vérifie le niveau maximum de la courbe',
              body: 'Si tu fixes un plafond de niveau sur ta courbe, le tableau de Kotbo affiche une pastille d’alerte sur tout rôle de récompense placé au-dessus de ce plafond',
            },
            {
              title: 'Consulte l’impact avant d’enregistrer une nouvelle courbe',
              body: 'Avant de sauvegarder un changement de rythme ou d’exposant, Kotbo calcule combien de membres vont gagner ou perdre chaque rôle (+X / -Y) et prépare un resync progressif (jusqu’à 5 000 membres par passe, avec pause entre chaque appel) que tu lances et arrêtes quand tu veux',
            },
            {
              title: 'Teste avec /leveling',
              body: 'Les commandes admin /leveling level set ou /leveling xp add mettent à jour les rôles de récompense immédiatement sur un compte test',
            },
          ],
          links: [
            { href: '/blog/hierarchie-roles-discord', label: 'Corriger une erreur de hiérarchie des rôles Discord' },
          ],
        },
      ],
      faq: [
        {
          q: 'Combien de rôles de niveau faut-il créer sur un serveur Discord ?',
          a: 'Entre 5 et 7 paliers suffisent pour presque tous les serveurs. Au-delà, les rôles perdent leur lisibilité et consomment inutilement le plafond de 250 rôles fixé par Discord',
        },
        {
          q: 'Comment retirer l’ancien rôle de niveau quand un membre monte ?',
          a: 'Dans Kotbo, laisse l’option « Cumuler les rôles de récompense » désactivée (réglage par défaut). Le bot retire automatiquement les rôles inférieurs et ne laisse que le plus élevé',
        },
        {
          q: 'Les rôles de récompense sont-ils gratuits dans Kotbo ?',
          a: 'Oui. Le module Leveling & XP, l’ajout illimité de rôles de récompense, le mode remplacement et l’import depuis MEE6 ou DraftBot sont inclus dans l’offre gratuite',
        },
        {
          q: 'Que deviennent les rôles si je change la courbe d’XP plus tard ?',
          a: 'Le dashboard affiche d’abord combien de membres gagnent ou perdent chaque rôle, puis prépare un rattrapage progressif des rôles que tu déclenches à la main au lieu de modifier des milliers de profils d’un seul coup',
        },
        {
          q: 'Pourquoi un membre n’a-t-il pas reçu son rôle au niveau prévu ?',
          a: 'Vérifie que le rôle de Kotbo est placé au-dessus du rôle de récompense dans Paramètres du serveur > Rôles et que le rôle ciblé ne donne pas la permission Administrateur',
        },
      ],
    },
    en: {
      title: 'Discord Level Roles: Reward XP Without Role Bloat',
      h1: 'Discord level roles: set up XP rewards without stacking 30 roles per member',
      description:
        'Configure Discord level roles cleanly without stacking 30 roles per profile: smart milestones, auto-replace mode, role hierarchy and resync in Kotbo (free).',
      lead: 'Creating a role for every few XP levels feels rewarding at launch, right up until veteran profiles show fifteen colored pills and your server hits Discord’s 250-role cap. You can reward long-term activity without cluttering every member card. Here is how to design tight level tiers and configure automatic role replacement in Kotbo',
      tldr: 'Discord has no native XP or level roles and caps servers at 250 total roles. Stick to 5 to 7 meaningful milestones and keep “Stack reward roles” turned off in Kotbo’s free Leveling module so members keep only their highest earned tier, with safe curve-change resync built in',
      sections: [
        {
          h2: 'Why 30 level roles hurt your server',
          body: 'Discord enforces a hard ceiling of 250 roles per server, including bot integration roles. Adding a reward every five levels up to level 150 eats 30 slots before you even count ping roles, game roles or staff ranks',
          points: [
            'Member pop-outs fill up with redundant pills (Level 5, Level 10, Level 15, Level 20)',
            'Higher roles overwrite the display color of lower roles anyway, wasting custom hex colors',
            'Moderators have to scan past dozens of rank badges to check real access or mute roles',
            'Spacing rewards across five to seven milestones makes every promotion noticeable',
          ],
        },
        {
          h2: 'What Discord supports without a bot',
          body: 'Nothing for XP. Discord does not count messages or voice minutes and has no built-in way to grant roles based on ongoing activity. Onboarding, reaction panels and Server Booster roles are native, but none track progression. You need a leveling bot, and unlike tools such as MEE6 that gate level role rewards behind a paid plan, Kotbo keeps unlimited level roles free',
          links: [
            { href: '/en/alternatives/mee6', label: 'Compare Kotbo’s free role rewards against MEE6' },
          ],
        },
        {
          h2: 'Replace vs stack mode in Kotbo',
          body: 'In dash.kotbo.fr under Leveling → Progression, the Rewards panel lets you bind any level to a role and choose whether old tiers stay or disappear using the “Stack reward roles” toggle',
          items: [
            {
              title: 'Replace mode (toggle off, default)',
              body: 'When a member crosses a new milestone, Kotbo grants the new role and removes every lower level role automatically. Every member carries at most one progression role at a time',
            },
            {
              title: 'Stack mode (toggle on)',
              body: 'Members keep every reward role they have reached. Use this only when each milestone grants a distinct channel or permission perk that higher roles do not inherit',
            },
            {
              title: 'Automatic reconciliation on XP gain',
              body: 'If you add, remove or adjust tiers later, Kotbo checks the member’s current roles against their level on their next XP gain and corrects mismatches automatically',
            },
            {
              title: 'Administrator role guard',
              body: 'Kotbo refuses to auto-assign any reward role carrying the Administrator permission, preventing accidental privilege escalation',
            },
          ],
          links: [
            { href: '/en/blog/discord-leveling-system-bot', label: 'Configure XP rates, multipliers and ignored channels' },
          ],
        },
        {
          h2: 'A clean 5-tier XP role blueprint',
          body: 'Pair each milestone with a clear server perk or visible status rather than an arbitrary number. This five-tier layout works well with Kotbo’s default curve',
          table: {
            caption: 'Sample 5-tier level role structure with replace mode enabled',
            headers: ['Milestone', 'Role name', 'Purpose', 'Behavior'],
            rows: [
              ['Level 3', '@Active', 'Image embeds and external emojis', 'Replaced at level 10'],
              ['Level 10', '@Regular', 'Public thread creation and polls', 'Replaced at level 25'],
              ['Level 25', '@Core', 'Distinct name color in the member sidebar', 'Replaced at level 50'],
              ['Level 50', '@Veteran', 'Access to a longtime-members lounge', 'Replaced at level 80'],
              ['Level 80', '@Legend', 'Top milestone badge for multi-year regulars', 'Final single role'],
            ],
          },
        },
        {
          h2: 'Hierarchy, caps and safe role resync',
          body: 'A few quick checks prevent silent role failures or sudden Discord rate limits when you tweak your leveling setup',
          steps: [
            {
              title: 'Keep Kotbo above all reward roles',
              body: 'In Server Settings > Roles, drag Kotbo’s bot role strictly above every reward role. Otherwise Discord blocks both adding new tiers and removing old ones',
            },
            {
              title: 'Watch your curve max level cap',
              body: 'If you set a maximum level on your progression curve, Kotbo flags any reward role placed above that cap as unreachable in the table',
            },
            {
              title: 'Preview role impact before changing the curve',
              body: 'Editing curve sliders previews how many members will gain or lose each reward role (+X / -Y) before saving, then queues an optional role resync job (throttled at 250 ms per member, up to 5,000 members per pass) that you can start and stop safely',
            },
            {
              title: 'Verify on a test member with /leveling',
              body: 'Admin commands under /leveling level set or /leveling xp add immediately trigger reward role updates so you can confirm hierarchy before announcing',
            },
          ],
          links: [
            { href: '/en/blog/discord-role-hierarchy', label: 'Fix Missing Permissions caused by Discord role hierarchy' },
          ],
        },
      ],
      faq: [
        {
          q: 'How many level roles should a Discord server have?',
          a: 'Five to seven tiers work best for most servers. Beyond that, profiles get noisy and you burn through Discord’s 250-role limit without giving members clearer milestones',
        },
        {
          q: 'How do I make a bot remove old level roles automatically?',
          a: 'In Kotbo’s Leveling → Progression tab, keep “Stack reward roles” turned off (the default). Kotbo removes lower reward roles automatically whenever a member reaches a higher tier',
        },
        {
          q: 'Are level role rewards free in Kotbo?',
          a: 'Yes. Unlimited level role rewards, replace mode, XP curve customization and leaderboard imports from MEE6 or DraftBot are all included in Kotbo’s free tier',
        },
        {
          q: 'What happens to roles if I adjust the XP curve later?',
          a: 'Kotbo shows a per-role preview of how many members gain or lose each role before you save, and prepares a rate-limited role resync tool you launch manually instead of hammering Discord’s API',
        },
        {
          q: 'Why isn’t Kotbo giving or removing a level role?',
          a: 'Check Server Settings > Roles to confirm Kotbo’s highest role sits strictly above the reward role, and make sure the reward role does not grant Administrator',
        },
      ],
    },
  },
};
