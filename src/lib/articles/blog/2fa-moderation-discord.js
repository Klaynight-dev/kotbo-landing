/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: '2fa-moderation-discord', en: 'discord-2fa-moderation' },
  date: '2027-03-09',
  author: 'Kotbo',
  modules: ['security_verification'],
  series: 'discord',
  text: {
    fr: {
      title: '2FA modération Discord : activer et protéger le staff',
      h1: 'Exiger la double authentification (2FA) pour la modération sur Discord',
      description:
        'Activer l’exigence 2FA pour la modération sur Discord : permissions bloquées, déploiement sans bloquer ton équipe, limites natives et audit de sécurité Kotbo.',
      lead: 'Un compte de modérateur piraté reste la panne la plus grave sur Discord : avec les bonnes permissions, un attaquant supprime les salons et bannit les membres en quelques secondes. Exiger la double authentification pour la modération bloque ces actions tant que le compte n’a pas validé un second facteur. Voici quelles permissions sont verrouillées, comment basculer sans bloquer ton équipe et où s’arrête ce réglage',
      tldr: 'Dans Paramètres du serveur, Configuration de sécurité, seul le propriétaire (lui-même protégé par 2FA) peut exiger la double authentification pour la modération. Ce réglage bloque bannissements, expulsions, gestion des salons, des rôles, des messages et des webhooks pour tout modérateur sans 2FA, mais ne couvre ni les timeouts ni les bots, d’où l’intérêt d’un verrou anti-nuke et de /audit',
      sections: [
        {
          h2: 'À quoi sert la 2FA modération Discord',
          body: 'Activer la 2FA sur ton compte personnel protège ta connexion. L’exigence 2FA de serveur va plus loin : elle empêche qu’un seul modérateur négligent devienne la porte d’entrée de tout le serveur',
          points: [
            'Même si un modérateur a la permission de bannir ou de supprimer des salons, Discord refuse ses actions tant qu’il n’a pas activé la 2FA sur son propre compte',
            'Pour activer ce réglage, il faut être le propriétaire du serveur et avoir soi-même activé la 2FA sur Discord',
            'C’est aussi l’un des prérequis obligatoires pour accéder à la Découverte Discord',
          ],
          links: [
            { href: '/blog/securiser-serveur-discord-checklist', label: 'Checklist en 10 points pour sécuriser un serveur' },
          ],
        },
        {
          h2: 'Les permissions bloquées sans 2FA',
          body: 'Quand l’exigence est active, Discord vérifie la présence de la 2FA avant d’autoriser les actions sensibles suivantes. Les membres qui ne l’ont pas peuvent toujours lire et discuter, mais leurs boutons de modération renvoient une erreur',
          table: {
            caption: 'Effet de l’exigence 2FA Discord selon les permissions',
            headers: ['Permission Discord', 'Bloquée sans 2FA', 'Conséquence pour le modérateur'],
            rows: [
              ['Administrateur / Gérer le serveur', 'Oui', 'Impossible de modifier les réglages ou d’ajouter des bots'],
              ['Bannir / Expulser des membres', 'Oui', 'Impossible de ban ou kick depuis Discord'],
              ['Gérer les salons / Gérer les rôles', 'Oui', 'Impossible de créer, éditer ou supprimer salons et rôles'],
              ['Gérer les messages / Gérer les fils', 'Oui', 'Impossible de supprimer ou épingler les messages des autres'],
              ['Gérer les webhooks / expressions', 'Oui', 'Impossible de créer un webhook ou toucher aux emojis'],
              ['Exclure temporairement (Timeout)', 'Non (par défaut)', 'Un modérateur sans 2FA garde la possibilité de timeout'],
            ],
          },
          links: [
            { href: '/outils/permissions-discord', label: 'Vérifier les permissions d’un rôle avec le calculateur' },
          ],
        },
        {
          h2: 'Déployer la 2FA sans bloquer le staff',
          body: 'Basculer l’interrupteur par surprise paralyse souvent la moitié de l’équipe le soir même. Prévois quatre étapes simples sur quelques jours',
          steps: [
            { title: 'Préviens l’équipe 48 heures avant', body: 'Annonce dans le salon staff la date d’activation et explique qu’aucun modérateur ne perdra son rôle, mais que les actions sensibles seront bloquées sans 2FA' },
            { title: 'Fais installer une application TOTP ou clé de sécurité', body: 'Recommande une application d’authentification (Bitwarden, 1Password, Google Authenticator ou Authy) ou une clé de sécurité / passkey plutôt que rien, puis fais enregistrer les codes de secours à 8 chiffres hors de Discord' },
            { title: 'Active la 2FA sur le compte propriétaire', body: 'Ouvre Paramètres utilisateur, Mon compte, puis Activer l’application d’authentification' },
            { title: 'Active le réglage sur le serveur', body: 'Dans Paramètres du serveur, Configuration de sécurité, active Exiger la 2FA pour la modération' },
          ],
        },
        {
          h2: 'Ce que la 2FA seule ne bloque pas',
          body: 'La double authentification protège contre le vol de mot de passe simple, pas contre tous les scénarios d’attaque sur un compte staff',
          points: [
            'Un vol de session (token grabber ou faux jeu téléchargé) récupère un compte déjà connecté : la 2FA n’est pas redemandée à chaque bannissement',
            'Une permission Administrateur donnée par erreur à un rôle inactif ou à un ancien modérateur reste dangereuse dès que ce compte est compromis',
            'Les bots du serveur ne passent pas par la 2FA utilisateur : un bot avec Administrateur ou un webhook peut encore agir sans demander de code',
          ],
        },
        {
          h2: 'Vérifier et renforcer avec Kotbo',
          body: 'Kotbo vérifie l’état de la 2FA dans son audit de sécurité et couvre ce que le réglage Discord seul laisse ouvert',
          items: [
            { title: 'Contrôle dans /audit', body: 'La commande /audit (et la page Audit de sécurité du dashboard) signale en critique si la 2FA modération est désactivée, et repère aussi les comptes administrateurs inactifs depuis plus de 90 jours' },
            { title: 'Validation des admins (verrou admin)', body: 'Dans AutoMod, la validation des admins annule automatiquement tout ajout de la permission Administrateur fait dans Discord sans validation préalable' },
            { title: 'Retrait d’urgence des droits admin (anti-nuke)', body: 'Si un compte administrateur déjà connecté enchaîne suppressions de salons, modifications de rôles, créations de webhooks ou bannissements, le retrait d’urgence lui retire ses rôles Administrateur avant que le serveur soit vidé' },
            { title: 'Panneau /shield en urgence', body: 'Pendant un incident interne, /shield niveau gèle la vérification des arrivants (niveau 2) ou de couper l’écriture et la parole à @everyone sur tout le serveur (niveau 1)' },
          ],
          links: [
            { href: '/blog/anti-nuke-discord-compte-staff-pirate', label: 'Limiter les dégâts d’un compte staff piraté (anti-nuke)' },
          ],
        },
      ],
      faq: [
        {
          q: 'Pourquoi je ne peux pas activer la 2FA modération sur mon serveur Discord ?',
          a: 'Deux conditions sont obligatoires : tu dois être le propriétaire du serveur (un administrateur classique ne voit pas le bouton actif) et ton propre compte Discord doit déjà avoir la 2FA activée',
        },
        {
          q: 'Que se passe-t-il si un modérateur n’a pas la 2FA quand elle est exigée ?',
          a: 'Il garde son rôle et voit toujours les salons staff, mais Discord bloque ses tentatives de bannissement, d’expulsion, de suppression de messages, ainsi que toute modification de salons, de rôles ou de webhooks jusqu’à ce qu’il active la 2FA',
        },
        {
          q: 'Les bots doivent-ils aussi avoir la 2FA ?',
          a: 'Les comptes de bot n’ont pas de 2FA directe sur le serveur, mais l’équipe qui gère l’application dans le Portail Développeur Discord doit activer la 2FA pour gérer un bot vérifié ou modifié',
        },
        {
          q: 'La 2FA suffit-elle pour empêcher un nuke du serveur ?',
          a: 'Non. Elle empêche une prise de contrôle par simple mot de passe deviné, mais pas une session volée par logiciel malveillant ni un modérateur malveillant déjà connecté. Ajoute un verrou admin et une protection anti-nuke',
        },
        {
          q: 'Que faire si un modérateur perd son téléphone avec ses codes 2FA ?',
          a: 'Il peut utiliser l’un de ses codes de secours à 8 chiffres enregistrés lors de l’activation. S’il les a perdus aussi, il ne pourra plus récupérer son compte : retire aussitôt les rôles de modération à l’ancien compte par sécurité',
        },
      ],
    },
    en: {
      title: 'Discord 2FA for Moderation: How to Require It',
      h1: 'How to require 2FA for moderation on Discord without locking out your staff',
      description:
        'Require 2FA for Discord moderation actions: which permissions get gated, how to roll it out to moderators safely, and what anti-nuke checks still matter.',
      lead: 'A hijacked moderator account causes more damage in ten seconds than an external raid does in an hour. Turning on Discord’s 2FA Requirement for Moderation stops anyone without two-factor authentication from deleting channels, banning members, or editing roles. Here is what the toggle blocks, how to deploy it without surprising your staff, and what gaps remain',
      tldr: 'Only the server owner can enable Require 2FA for Moderation under Server Settings, Safety Setup, and only after enabling 2FA on their own account. It gates Administrator, Ban, Kick, Manage Channels, Roles, Messages, Threads, Server, Expressions, and Webhooks, though it skips timeouts and stolen live sessions, so pair it with Kotbo /audit and anti-nuke controls',
      sections: [
        {
          h2: 'What Discord moderation 2FA locks down',
          body: 'Personal 2FA protects your own login. The server-wide 2FA requirement protects your community from a single staff member skipping account security',
          points: [
            'Even if a role grants ban or channel permissions, Discord refuses those actions whenever the user behind the account has no 2FA enabled',
            'Only the server owner can turn the setting on, and only while 2FA is active on the owner’s own Discord account',
            'Discord also requires moderation 2FA before any server can enter Server Discovery',
          ],
          links: [
            { href: '/en/blog/discord-server-security-checklist', label: '10-step Discord server security checklist' },
          ],
        },
        {
          h2: 'Permissions gated vs left open',
          body: 'Mods without 2FA keep access to staff channels and normal chat, but Discord blocks these high-impact permissions until they configure a second factor',
          table: {
            caption: 'Which Discord permissions are gated by moderation 2FA',
            headers: ['Discord permission', 'Requires 2FA', 'Practical impact for mods without 2FA'],
            rows: [
              ['Administrator / Manage Server', 'Yes', 'Cannot change server settings or add bots'],
              ['Ban Members / Kick Members', 'Yes', 'Cannot ban or kick through Discord'],
              ['Manage Channels / Manage Roles', 'Yes', 'Cannot create, edit, or delete channels and roles'],
              ['Manage Messages / Manage Threads', 'Yes', 'Cannot delete or pin messages from other users'],
              ['Manage Webhooks / Expressions', 'Yes', 'Cannot plant webhooks or edit emojis and stickers'],
              ['Moderate Members (Timeout)', 'No (default)', 'Mods without 2FA can still issue timeouts'],
            ],
          },
          links: [
            { href: '/en/tools/discord-permissions-calculator', label: 'Inspect role permissions with the calculator' },
          ],
        },
        {
          h2: 'Rolling out 2FA to your mod team',
          body: 'Flipping the switch unannounced leaves half your team unable to delete spam mid-shift. Give moderators two days to prepare first',
          steps: [
            { title: 'Post a 48-hour notice in staff chat', body: 'Explain that nobody loses their role, but moderation actions will return a permission block until 2FA is enabled on their account' },
            { title: 'Recommend an authenticator app or passkey', body: 'Point moderators to a TOTP app (Bitwarden, 1Password, Google Authenticator, Authy) or hardware/passkey login, and remind them to store their 8-digit Discord backup codes offline' },
            { title: 'Enable 2FA on the owner account', body: 'Go to User Settings, My Account, and complete Enable Authenticator App' },
            { title: 'Enable the server requirement', body: 'Open Server Settings, Safety Setup, and turn on Require 2FA for Moderator Actions' },
          ],
        },
        {
          h2: 'Where Discord 2FA stops short',
          body: 'Two-factor authentication shuts down password reuse and credential stuffing, yet three real-world attack paths still get past it',
          points: [
            'Session theft: malware or malicious downloads steal an already-logged-in Discord token, and Discord does not re-prompt for a 2FA code on every ban or channel delete',
            'Dormant admin accounts: old moderators who turned on 2FA years ago but never check in remain high-value targets if their device is compromised',
            'Bot and webhook actions: Discord’s server toggle checks human accounts, not webhooks or third-party bots holding Administrator',
          ],
        },
        {
          h2: 'Auditing and locking admin rights',
          body: 'Kotbo checks your moderation 2FA status and adds safeguards for what happens if a verified staff session gets hijacked anyway',
          items: [
            { title: 'Check status with /audit', body: 'Running /audit (or opening Security audit in the dashboard) flags missing moderation 2FA as critical and also highlights administrator accounts inactive for more than 90 days' },
            { title: 'Admin permission lock', body: 'Inside AutoMod settings, Admin permission lock automatically reverts unauthorized Administrator role grants made straight inside Discord' },
            { title: 'Emergency admin removal (anti-nuke)', body: 'If a hijacked admin account starts deleting channels, editing roles, creating webhooks, or banning members rapidly, emergency admin removal strips its Administrator roles before the server is wiped' },
            { title: 'Emergency lock with /shield set', body: 'Staff can drop to a lower level with /shield set during an internal incident to freeze newcomer verification (level 2) or lock @everyone out of chatting and speaking server-wide (level 1)' },
          ],
          links: [
            { href: '/en/blog/discord-anti-nuke-compromised-staff', label: 'Limit damage from a compromised staff account' },
          ],
        },
      ],
      faq: [
        {
          q: 'Why is the 2FA for moderation toggle greyed out on Discord?',
          a: 'Only the server owner can flip it, not regular administrators, and Discord keeps it disabled until the owner has two-factor authentication active on their own account',
        },
        {
          q: 'What happens to moderators who have not set up 2FA?',
          a: 'They keep their roles and channel access, but Discord blocks them from banning, kicking, deleting messages, or editing channels, roles, and webhooks until they enable 2FA',
        },
        {
          q: 'Does Discord require 2FA on bot accounts?',
          a: 'Bot users themselves do not log in with TOTP codes, though Discord requires developers on a verified app team to enable 2FA in the Developer Portal',
        },
        {
          q: 'Can a server still be nuked if 2FA for moderation is on?',
          a: 'Yes. If an attacker steals an active desktop token or abuses an admin bot or webhook, 2FA will not stop the burst. You still need minimal admin roles and anti-nuke protections',
        },
        {
          q: 'What if a moderator loses their phone and 2FA codes?',
          a: 'They can sign in with their saved 8-digit Discord backup codes. If those are gone too, remove moderator roles from the old account immediately before issuing roles to a replacement account',
        },
      ],
    },
  },
};
