/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'serveur-staff-discord', en: 'discord-staff-server' },
  date: '2027-03-01',
  author: 'Kotbo',
  modules: ['staff_server'],
  series: 'staff',
  text: {
    fr: {
      title: 'Serveur staff Discord : créer et synchroniser',
      h1: 'Créer un serveur staff Discord séparé et le relier au serveur principal',
      description:
        'Séparer les salons internes du staff dans un serveur Discord dédié : organisation, sécurité des accès, synchronisation des rôles et départs.',
      lead: 'Garder dix salons privés en haut de ton serveur communautaire finit souvent par encombrer l’arborescence ou par exposer un message interne après une erreur de permission. Créer un serveur Discord dédié à l’équipe règle le problème, à condition de ne pas oublier de synchroniser les grades et les départs entre les deux serveurs',
      tldr: 'Un serveur staff Discord séparé isole les discussions internes, les entretiens de recrutement et les logs miroirs loin des membres, sans risquer une fuite par @everyone. Le module Serveur staff de Kotbo (/staffserver setup) relie les deux serveurs, synchronise les rôles dans le sens choisi, envoie une invitation unique aux recrues et alerte sur place quand un membre quitte l’équipe',
      sections: [
        {
          h2: 'Quand créer un serveur staff séparé',
          body: 'Sur un petit serveur avec trois modérateurs, une catégorie privée en haut de la liste suffit largement. Un serveur séparé devient utile dès que l’équipe s’élargit ou manipule des dossiers sensibles',
          points: [
            'Tu as plusieurs pôles (modération, support, animation, rédaction) qui ont chacun besoin de deux ou trois salons internes sans surcharger le plafond de 500 salons du serveur principal',
            'Tu veux éviter qu’une fausse manipulation de permissions sur une catégorie rende un salon de sanctions ou une plainte interne lisible par @everyone',
            'Tu fais passer des entretiens oraux ou tu débriefes des conflits graves : les candidats et les modérateurs parlent plus librement hors du serveur public',
            'Tu gères plusieurs serveurs communautaires avec une équipe partagée au même endroit',
          ],
          links: [
            { href: '/blog/anti-nuke-discord-compte-staff-pirate', label: 'Sécuriser les accès admin quand ton staff grandit' },
          ],
        },
        {
          h2: 'Ce que Discord gère sans bot',
          body: 'Discord laisse n’importe qui créer un second serveur privé en trente secondes, mais il traite chaque serveur comme une île totalement isolée',
          items: [
            {
              title: 'Permissions plus simples à verrouiller',
              body: 'Dans un serveur staff privé, tu retires Voir les salons à @everyone et tu ne distribues d’invitation qu’aux membres de l’équipe',
            },
            {
              title: 'Aucune synchro des rôles',
              body: 'Si tu donnes ou retires un rôle Modérateur sur le serveur principal, rien ne bouge sur le serveur staff : il faut modifier les deux serveurs à la main',
            },
            {
              title: 'Risque d’anciens modos oubliés',
              body: 'Sans suivi, un modérateur qui quitte l’équipe sur le serveur principal garde parfois ses accès et lit encore les discussions internes sur le serveur staff des mois plus tard',
            },
            {
              title: 'Aucun miroir automatique',
              body: 'Les alertes de modération, les candidatures et les entretiens restent coincés sur le serveur principal sauf si tu les recopies à la main',
            },
          ],
        },
        {
          h2: 'Organiser les salons du serveur staff',
          body: 'Un serveur staff efficace reste compact : quatre catégories claires évitent que l’équipe cherche où poster une question ou retrouver une procédure',
          table: {
            caption: 'Plan type des salons d’un serveur staff Discord',
            headers: ['Catégorie', 'Salons utiles', 'Qui y a accès'],
            rows: [
              ['Accueil & Règles', '#annonces-staff, #procedures, #absences', 'Tout le staff en lecture, écriture ciblée'],
              ['Opérations', '#entraide-modo, #vocal-reunion, #entretiens', 'Modérateurs, tuteurs et candidats en entretien'],
              ['Miroirs & Alertes', '#miroir-modlog, #rapports-sanctions, #candidatures', 'Rôles concernés uniquement'],
              ['Direction', '#direction, #rapports-internes, #departs-staff', 'Responsables et administrateurs'],
            ],
          },
        },
        {
          h2: 'Relier et synchroniser avec Kotbo',
          body: 'Le module Serveur staff de Kotbo (inclus dans l’offre Plus à 5 € HT/mois, ou 2,50 € HT/mois à l’an) rattache un serveur dédié à ton serveur principal sans second abonnement : le serveur staff hérite automatiquement de l’offre du serveur principal. Le bot doit être présent sur les deux serveurs et la personne qui lance la liaison doit être administratrice du serveur staff',
          steps: [
            {
              title: 'Invite Kotbo sur les deux serveurs',
              body: 'Ajoute le bot avec Gérer les rôles et Créer une invitation sur le serveur staff, puis récupère l’identifiant du serveur staff',
            },
            {
              title: 'Choisis le sens de synchronisation',
              body: 'Avec /staffserver setup (ou depuis le dashboard), choisis Principal vers Staff, Staff vers Principal ou Bidirectionnel, ainsi qu’un rôle staff simple optionnel',
            },
            {
              title: 'Laisse Kotbo associer ou créer les rôles',
              body: 'À la création du lien, Kotbo cherche sur le serveur staff les rôles portant le même nom que tes grades, crée ceux qui manquent puis synchronise les membres présents',
            },
            {
              title: 'Lance les commandes d’équipe depuis n’importe quel côté',
              body: 'Une fois le lien actif, les commandes d’équipe comme /meeting ou /demission tapées sur le serveur staff lisent et écrivent les données du serveur principal, sans qu’être admin du serveur staff donne des droits admin sur le principal',
            },
          ],
          commands: [
            {
              name: '/staffserver setup serveur-staff:<id> mode:<mode>',
              body: 'Crée le lien entre le serveur principal et le serveur staff. Options : hierarchie, role-staff-simple, log-principal et log-staff',
            },
            {
              name: '/staffserver mapping link-id:<id>',
              body: 'Associe manuellement un rôle du serveur principal à un rôle précis du serveur staff si leurs noms diffèrent',
            },
            {
              name: '/staffserver sync link-id:<id>',
              body: 'Force une resynchronisation complète des rôles sur les deux serveurs après un remaniement de hiérarchie',
            },
          ],
          links: [
            { href: '/blog/relier-serveurs-discord', label: 'Relier aussi des salons de discussion entre serveurs avec /link' },
          ],
        },
        {
          h2: 'Entrées, sorties et alertes miroir',
          body: 'La liaison ne s’arrête pas aux rôles : depuis la fiche du lien dans le dashboard, tu branches les flux qui évitent les allers-retours entre les deux serveurs',
          items: [
            {
              title: 'Invitation automatique à l’entrée',
              body: 'Dès qu’un membre reçoit son premier rôle staff mappé sur le serveur principal et n’est pas encore sur le serveur staff, Kotbo lui envoie en MP une invitation à usage unique valable 7 jours',
            },
            {
              title: 'Alerte de départ avec confirmation',
              body: 'Si un membre perd tous ses rôles staff sur le serveur principal, Kotbo poste une alerte sur le serveur staff avec un bouton Expulser du serveur staff (confirmé en deux clics) ou Conserver. Aucune expulsion automatique sans validation humaine',
            },
            {
              title: 'Miroirs de modération et rapports internes',
              body: 'Duplique le modlog, les rapports de sanctions, les alertes de recrutement et les rapports internes de management vers des salons dédiés du serveur staff',
            },
            {
              title: 'Tickets d’entretien sur le serveur staff',
              body: 'Active l’option dédiée et choisis une catégorie du serveur staff pour que les entretiens oraux de recrutement s’ouvrent directement là-bas plutôt que sur le serveur communautaire',
            },
          ],
          links: [
            { href: '/gestion-staff-discord', label: 'Explorer les outils staff et organigrammes de Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'Faut-il payer deux abonnements Kotbo pour un serveur staff séparé ?',
          a: 'Non. Le serveur staff relié hérite automatiquement de l’offre du serveur principal, sans abonnement supplémentaire',
        },
        {
          q: 'Que se passe-t-il si un modérateur est retiré du staff sur le serveur principal ?',
          a: 'Ses rôles synchronisés sont retirés sur le serveur staff. S’il perd tous ses rôles staff, Kotbo poste une alerte sur le serveur staff avec un bouton pour confirmer son expulsion en deux clics ou le conserver',
        },
        {
          q: 'Un administrateur du serveur staff devient-il admin sur le serveur principal ?',
          a: 'Non. Être administrateur sur le serveur staff ne donne aucun droit d’administration sur le serveur principal : Kotbo vérifie les permissions réelles sur le serveur principal',
        },
        {
          q: 'Peut-on gérer les entretiens de recrutement directement sur le serveur staff ?',
          a: 'Oui. Dans les réglages du lien Serveur staff sur le dashboard, active le recrutement sur le serveur staff et sélectionne la catégorie cible où les tickets d’entretien seront créés',
        },
      ],
    },
    en: {
      title: 'Discord Staff Server: Setup and Role Sync',
      h1: 'How to set up a dedicated Discord staff server and sync roles with your main server',
      description:
        'Separate internal team channels into a dedicated Discord staff server: channel structure, role sync, onboarding invites and safe offboarding.',
      lead: 'Keeping ten private staff channels pinned above your public categories clogs your sidebar and leaves sensitive logs one misclicked permission away from @everyone. Moving team work into a separate Discord staff server solves both issues, provided roles and departures stay synced across both servers',
      tldr: 'A dedicated Discord staff server keeps internal chats, interviews and mirrored logs away from regular members. Kotbo’s Staff server module (/staffserver setup) links your staff server to your main server, syncs rank roles in your chosen direction, sends single-use onboarding invites and posts two-step offboarding alerts when someone leaves the team',
      sections: [
        {
          h2: 'When a separate staff server helps',
          body: 'If you run a small server with three moderators, a private category at the top of your main server is plenty. A second server starts paying off once your team splits into departments or handles confidential cases',
          points: [
            'Multiple teams (moderation, support, events, writing) each need private channels without crowding Discord’s 500-channel server cap',
            'You want zero chance of a broken category overwrite exposing sanction notes or internal disputes to @everyone',
            'You run voice interviews or review sensitive appeals where candidates and staff speak more freely off the main guild',
            'One core team moderates or coordinates across a shared space',
          ],
          links: [
            { href: '/en/blog/discord-anti-nuke-compromised-staff', label: 'Lock down admin permissions as your staff team grows' },
          ],
        },
        {
          h2: 'What native Discord handles (and misses)',
          body: 'Discord makes spinning up a second private server easy, yet treats every guild as an isolated island',
          items: [
            {
              title: 'Cleaner baseline privacy',
              body: 'Denying View Channel to @everyone on the staff server and disabling public invites keeps outsiders out',
            },
            {
              title: 'Zero role synchronization',
              body: 'Promoting or demoting a moderator on your main server changes nothing on the staff server unless someone updates both manually',
            },
            {
              title: 'Forgotten ex-moderators',
              body: 'Without an offboarding check, former moderators often keep access to internal discussions on the staff server long after stepping down',
            },
            {
              title: 'No cross-server alerts',
              body: 'Mod logs, applications and interview tickets stay on the main server unless a bot forwards them',
            },
          ],
        },
        {
          h2: 'Structure your staff server channels',
          body: 'Keep the staff server lean so new recruits immediately know where to check rules, ask questions or read alerts',
          table: {
            caption: 'Recommended Discord staff server channel layout',
            headers: ['Category', 'Channels', 'Access rule'],
            rows: [
              ['Info & Rules', '#staff-announcements, #procedures, #time-off', 'Read by all staff, write limited'],
              ['Operations', '#mod-help, #meeting-voice, #interviews', 'Mods, mentors and interviewees'],
              ['Mirrors & Logs', '#modlog-mirror, #sanction-reports, #applications', 'Scoped to relevant staff roles'],
              ['Leadership', '#leadership, #internal-reports, #offboarding', 'Leads and admins only'],
            ],
          },
        },
        {
          h2: 'Link both servers with Kotbo',
          body: 'Kotbo’s Staff server module (included in the Plus plan at €5/mo excl. VAT, or €2.50/mo billed yearly) links both guilds without needing a second subscription: the staff server inherits your main server’s plan automatically. Kotbo must be in both servers, and the person creating the link needs administrator access on the staff server',
          steps: [
            {
              title: 'Invite Kotbo to both servers',
              body: 'Make sure the bot holds Manage Roles and Create Instant Invite on the staff server, then copy the staff server ID',
            },
            {
              title: 'Pick a sync direction',
              body: 'Run /staffserver setup (or use the dashboard) and choose Main to Staff, Staff to Main, or Two-way, plus an optional plain Staff role',
            },
            {
              title: 'Auto-match or create rank roles',
              body: 'During setup, Kotbo matches existing role names on the staff server, creates missing rank roles and runs an initial role sync',
            },
            {
              title: 'Run team commands from either server',
              body: 'Once linked, team commands such as /meeting or /demission typed on the staff server read and write your main server’s team records, while staff-server admins never gain admin rights on the main guild',
            },
          ],
          commands: [
            {
              name: '/staffserver setup staff-server:<id> mode:<mode>',
              body: 'Links the staff server to your main server with optional hierarchy, simple staff role and log channels',
            },
            {
              name: '/staffserver mapping link-id:<id>',
              body: 'Pairs a main-server role with a staff-server role manually when role names do not match',
            },
            {
              name: '/staffserver sync link-id:<id>',
              body: 'Forces a full role sync across both servers after rank or hierarchy edits',
            },
          ],
          links: [
            { href: '/en/blog/link-discord-servers', label: 'How to bridge cross-server chat channels with /link' },
          ],
        },
        {
          h2: 'Onboarding, offboarding and mirrors',
          body: 'Expanding the link card in Kotbo’s dashboard wires lifecycle automation and alerts straight into your staff server channels',
          items: [
            {
              title: 'Automatic onboarding invite',
              body: 'When a member receives their first mapped staff role on the main server and is not yet in the staff server, Kotbo DMs a single-use invite valid for 7 days',
            },
            {
              title: 'Two-step offboarding alert',
              body: 'If a member loses every mapped staff role on the main server, Kotbo posts an alert on the staff server with Kick from staff server (two-step confirmation) and Keep buttons, never auto-kicking silently',
            },
            {
              title: 'Modlog and report mirrors',
              body: 'Forward copies of moderation logs, sanction reports, recruitment alerts and structured internal manager reports to chosen staff-server channels',
            },
            {
              title: 'Recruitment interviews off the main guild',
              body: 'Toggle recruitment on the staff server and pick a target category so candidate interview tickets open inside your staff server instead',
            },
          ],
          links: [
            { href: '/en/discord-staff-management', label: 'Explore Kotbo’s full staff management tools' },
          ],
        },
      ],
      faq: [
        {
          q: 'Do I need a separate paid plan for a linked Discord staff server?',
          a: 'No. A linked staff server automatically inherits the main server’s Kotbo plan without a separate subscription',
        },
        {
          q: 'What happens when a moderator steps down or loses their roles?',
          a: 'Synced roles update automatically. Once someone loses all mapped staff roles on the main server, Kotbo posts an offboarding card on the staff server so leads can kick them in two clicks or choose to keep them',
        },
        {
          q: 'Does being admin on the staff server grant admin rights on the main server?',
          a: 'No. Kotbo checks permissions against the main server when handling team commands and dashboard actions',
        },
        {
          q: 'Can recruitment interview tickets open on the staff server instead?',
          a: 'Yes. Enable recruitment on the staff server inside your link settings on the dashboard and pick the target ticket category',
        },
      ],
    },
  },
};
