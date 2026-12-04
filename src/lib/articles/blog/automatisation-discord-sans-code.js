/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'automatisation-discord-sans-code', en: 'discord-automation-no-code' },
  date: '2027-03-23',
  author: 'Kotbo',
  modules: ['workflows'],
  series: 'growth',
  text: {
    fr: {
      title: 'Automatisation Discord sans code : déclencheurs Kotbo',
      h1: 'Créer des automatisations Discord sans coder : déclencheurs, conditions et actions',
      description:
        'Automatiser un serveur Discord sans coder : limites natives de Discord, déclencheurs et actions avec Kotbo, test à blanc, rejeu et trois recettes prêtes.',
      lead: 'Donner un rôle temporaire après une réaction, alerter le staff quand un compte récent arrive ou fermer un salon la nuit demande d’habitude un script hébergé quelque part. Discord gère quelques règles simples en interne, mais s’arrête dès qu’il faut enchaîner une condition, un délai et une action sur plusieurs modules. Le module Déclencheurs de Kotbo assemble ces enchaînements dans le dashboard, en phrases ou en graphe visuel',
      tldr: 'Discord automatise nativement le filtrage AutoMod et les rôles d’accueil via l’Onboarding, mais ne propose pas de constructeur déclencheur vers action. Dans Kotbo Plus (5 € HT/mois ou 30 € HT/an), la page Déclencheurs enchaîne 40+ événements Discord et modules avec conditions, pauses jusqu’à 30 jours, variables et test à blanc sans écrire une ligne de code',
      sections: [
        {
          h2: 'Ce que Discord automatise en natif',
          body: 'Avant d’ajouter un constructeur de workflows, vérifie ce que Discord couvre déjà sans aucun bot',
          points: [
            'L’AutoMod natif bloque ou met en sourdine sur mot-clé, lien suspect, spam de mentions ou profil non conforme',
            'L’Onboarding attribue des rôles et ouvre des salons selon les réponses données à l’arrivée sur un serveur Communauté',
            'Les webhooks entrants publient des alertes venues d’un outil externe dans un salon choisi, sans lire le tchat en retour',
            'Dès qu’un événement doit attendre 24 heures, tester l’âge d’un compte, compter des points ou piloter des tickets, Discord ne sait plus le faire seul',
          ],
          links: [
            { href: '/blog/autorole-discord', label: 'Donner un rôle automatique à l’arrivée ou après le règlement' },
            { href: '/blog/webhook-discord', label: 'Créer et sécuriser un webhook Discord entrant' },
          ],
        },
        {
          h2: 'Déclencheurs et actions dans Kotbo',
          body: 'Dans le dashboard, la page Déclencheurs (incluse dans Kotbo Plus, 5 € HT/mois ou 2,50 € HT/mois à l’an) propose deux vues synchronisées sur le même enchaînement : une vue en étapes rédigées comme des phrases, et une vue graphe avec fils typés',
          items: [
            { title: 'Événements Discord couverts', body: 'Arrivée, départ, arrivée par invitation suivie, ajout ou retrait de rôle, changement de surnom, tag de serveur, boost, message envoyé, modifié ou supprimé, réaction ajoutée ou retirée, arrivée, départ ou changement de vocal, création de fil, de salon ou de rôle' },
            { title: 'Événements des modules Kotbo', body: 'Ticket créé, fermé ou noté, passage de niveau, alerte AegisAI, déclenchement AutoMod, sanction appliquée ou levée, suggestion créée ou seuil atteint, formulaire envoyé, giveaway, quête terminée, anniversaire, message Starlight et planification récurrente (cron)' },
            { title: 'Conditions et contrôle du flux', body: 'Tests Si / Sinon, aiguillage par valeur (Switch), boucle Pour chaque, pause Attendre de 1 seconde à 30 jours qui survit aux redémarrages du bot, et délai de récupération par membre, par salon ou pour tout le serveur' },
            { title: 'Actions sur le serveur', body: 'Envoyer un message ou un embed (avec menu déroulant jusqu’à 25 entrées), écrire en message privé, ajouter, retirer ou poser un rôle temporaire, renommer un membre ou un salon, ouvrir un ticket, verrouiller un salon, régler le mode lent, exclure, expulser, bannir ou ajouter une note au membre' },
          ],
        },
        {
          h2: 'Trois recettes prêtes à copier',
          body: 'Kotbo embarque 9 modèles prêts à remplir dans la galerie de création (bienvenue, compte récent, anti-invitation, passage de niveau, rôle-réaction, remerciement, ticket). Voici trois scénarios concrets à recopier étape par étape',
          table: {
            caption: 'Trois automatisations courantes montées avec la vue en étapes de Déclencheurs',
            headers: ['Objectif', 'Déclencheur', 'Conditions et délai', 'Actions exécutées'],
            rows: [
              ['Signaler un compte récent', 'Arrivée d’un membre', 'Âge du compte inférieur à 7 jours', 'Message dans #alertes-staff avec {member.tag} et {member.accountAgeDays}'],
              ['Rôle VIP de 48 heures', 'Réaction ajoutée (message ciblé)', 'Émoji précis et délai de récupération membre 48 h', 'Donner un rôle temporaire (2 880 minutes) puis envoyer un message privé'],
              ['Relance des membres inactifs', 'Membre inactif (30 jours)', 'Vérifier que le membre a un rôle actif et non staff', 'Envoyer un MP d’invitation aux événements du mois et noter l’envoi dans les logs'],
            ],
          },
        },
        {
          h2: 'Tester et relire avant d’activer',
          body: 'Un enchaînement mal câblé peut envoyer trente messages dans le mauvais salon ou toucher le mauvais rôle. L’éditeur vérifie le graphe avant même la mise en ligne',
          steps: [
            { title: 'Vérifie les alertes à l’enregistrement', body: 'Kotbo signale si un module visé est éteint, si un salon ou un rôle a disparu, ou si le bot manque d’une permission dans le salon choisi' },
            { title: 'Lance un essai à blanc', body: 'Le bouton Tester rejoue la dernière exécution connue ou un événement fictif sur le membre de ton choix, sans écrire sur Discord' },
            { title: 'Lis la trace pas à pas', body: 'Chaque exécution passée ou testée s’affiche étape par étape dans le rejeu, avec les valeurs entrées et sorties de chaque bloc' },
            { title: 'Active puis surveille le silence', body: 'Les compteurs d’exécutions et de taux de réussite apparaissent dans la liste, et un filtre dédié isole les échecs sur la page' },
          ],
          links: [
            { href: '/outils/permissions-discord', label: 'Vérifier les permissions Discord du bot avant de lancer un workflow' },
          ],
        },
        {
          h2: 'Limites et garde-fous à connaître',
          body: 'Le moteur pose des plafonds fixes pour éviter les boucles infinies et empêcher un membre du staff de contourner ses propres droits via une automatisation',
          points: [
            'Pour de simples réponses par mot-clé sans logique ni délai, le module Auto-réponses de Kotbo est gratuit et suffit souvent',
            'Un graphe enregistré ne dépasse pas 120 nœuds, 200 visites de nœuds et 500 tours de boucle par exécution, avec 15 secondes de calcul actif hors pauses Attendre',
            'Une automatisation peut en réveiller une autre jusqu’à 3 niveaux en cascade seulement, afin de couper net toute boucle entre deux règles',
            'Un membre du staff non administrateur ne peut pas enregistrer un déclencheur qui pose un rôle au-dessus du sien ou applique une sanction qu’il n’a pas le droit de prononcer',
          ],
        },
      ],
      faq: [
        {
          q: 'Peut-on créer des automatisations Discord sans coder avec Discord seul ?',
          a: 'Discord propose uniquement AutoMod pour filtrer les messages ou profils et l’Onboarding pour les rôles à l’arrivée. Il n’inclut pas de constructeur déclencheur vers action avec délais, variables ou conditions multi-salons',
        },
        {
          q: 'Le module Déclencheurs de Kotbo est-il gratuit ?',
          a: 'Le module Déclencheurs (workflows) fait partie de Kotbo Plus, à 5 € HT par mois ou 30 € HT par an sans limite de membres. Pour des réponses simples par mot-clé, le module Auto-réponses reste gratuit',
        },
        {
          q: 'Combien de temps une pause Attendre peut-elle durer ?',
          a: 'Une étape Attendre accepte entre 1 seconde et 2 592 000 secondes, soit 30 jours. L’état est enregistré en base et reprend à l’heure prévue même si le bot redémarre entre-temps',
        },
        {
          q: 'Faut-il savoir utiliser un éditeur nodal pour créer un workflow Kotbo ?',
          a: 'Non. L’éditeur s’ouvre par défaut sur la vue en étapes, rédigées comme des phrases avec des menus déroulants et 9 modèles prêts à remplir. La vue graphe reste disponible à côté pour les branchements complexes',
        },
        {
          q: 'Un modérateur peut-il abuser des workflows pour se donner un rôle admin ?',
          a: 'Non. À la création comme à la modification, Kotbo vérifie les droits du membre qui enregistre : sans droit d’administration, il ne peut ni attribuer un rôle supérieur au sien ni utiliser une action de sanction non autorisée',
        },
      ],
    },
    en: {
      title: 'Discord Automation Without Code: Triggers & Workflows',
      h1: 'Build no-code Discord automations with triggers, conditions and actions',
      description:
        'Automate a Discord server without writing code: what Discord handles natively, visual triggers and actions in Kotbo, dry-run tests and three ready recipes.',
      lead: 'Giving a timed role after a reaction, alerting staff when a brand-new account joins, or locking a channel overnight usually means writing and hosting a custom bot script. Discord covers a few native rules on its own, but stops as soon as you need conditions, delays, or cross-module actions. Kotbo’s Triggers module lets you build those flows directly in the dashboard',
      tldr: 'Discord natively automates AutoMod message filtering and Onboarding starter roles, but has no general trigger-to-action builder. In Kotbo Plus (€5/mo excl. VAT or €30/year), Triggers connects 40+ Discord and module events with conditions, waits up to 30 days, variables and dry-run replay without writing code',
      sections: [
        {
          h2: 'What Discord automates natively',
          body: 'Before setting up a workflow builder, check what Discord already handles built in without extra tools',
          points: [
            'Native AutoMod blocks or times out messages and profile updates using keywords, links, mention caps or regex patterns',
            'Community Onboarding grants starter roles and channels based on questions answered when a member joins',
            'Incoming webhooks push alerts from external apps into a channel, though they cannot read replies or react to server events',
            'As soon as you need a 24-hour delay, an account-age check, a server variable or ticket actions, Discord cannot do it natively',
          ],
          links: [
            { href: '/en/blog/discord-autorole', label: 'Set up automatic roles on join or after rule acceptance' },
            { href: '/en/blog/discord-webhook-guide', label: 'Create and lock down an incoming Discord webhook' },
          ],
        },
        {
          h2: 'Triggers and actions in Kotbo',
          body: 'In the dashboard, the Triggers page (included in Kotbo Plus at €5/mo excl. VAT or €2.50/mo billed yearly) keeps two views synced on the same automation: a plain-sentence step editor and a typed node graph',
          items: [
            { title: 'Discord gateway triggers', body: 'Member join, leave, tracked invite join, role added or removed, nickname change, server tag change, server boost, message sent, edited or deleted, reaction added or removed, voice join, leave or move, plus thread, channel and role creation or deletion' },
            { title: 'Kotbo module triggers', body: 'Ticket created, closed or rated, level up, AegisAI alert, AutoMod trigger, sanction applied or revoked, suggestion created or vote threshold reached, form submitted, giveaway entry or win, quest completed, birthday, Starlight featured post and recurring cron schedules' },
            { title: 'Conditions and flow control', body: 'If / Else branches, value Switch routing, ForEach loops, Wait pauses from 1 second up to 30 days that survive bot restarts, and cooldowns scoped per member, per channel or server-wide' },
            { title: 'Server actions', body: 'Send a message or embed (with an optional info dropdown up to 25 items), send a DM, add, remove or grant a temporary role, set a nickname, rename or lock a channel, set slowmode, open a ticket, time out, kick, ban or append a moderator note' },
          ],
        },
        {
          h2: 'Three recipes ready to copy',
          body: 'Kotbo ships 9 starter templates in the builder gallery (welcome, young account alert, invite blocker, level up, emoji reaction roles, reputation notifications and ticket greeting). Here are three practical recipes you can set up in minutes',
          table: {
            caption: 'Three common no-code automations built in the Kotbo Triggers step editor',
            headers: ['Goal', 'Trigger', 'Condition & timing', 'Actions'],
            rows: [
              ['Flag new accounts', 'Member joins', 'Account age under 7 days', 'Post an alert in #staff-alerts with account tag and age in days'],
              ['48-hour event pass', 'Reaction added (specific message)', 'Specific emoji + 48 h per-member cooldown', 'Grant temporary role for 2,880 minutes and send a DM confirmation'],
              ['Check in on quiet members', 'Inactive member (30 days)', 'Has active member role and is not staff', 'Send a DM with this month’s events and write an entry to logs'],
            ],
          },
        },
        {
          h2: 'Dry-run tests and execution replay',
          body: 'A miswired rule can ping the wrong channel or hand out the wrong role. The editor validates your graph and lets you test it before turning it on',
          steps: [
            { title: 'Review save warnings', body: 'On save, Kotbo warns you if a required module is off, a target channel or role was deleted, or the bot lacks permission there' },
            { title: 'Run a dry-run test', body: 'Click Test to simulate the flow using either the last real execution payload or a sample event for a member you choose, with zero Discord writes' },
            { title: 'Inspect the step-by-step replay', body: 'The replay panel steps through every visited node and shows the exact input and output values recorded at each step' },
            { title: 'Enable and track failures', body: 'The overview lists total runs, success rate and last run, and lets you filter execution logs straight to failed runs' },
          ],
          links: [
            { href: '/en/tools/discord-permissions-calculator', label: 'Check the Discord permissions your bot needs before enabling rules' },
          ],
        },
        {
          h2: 'Limits, safeguards and plan tier',
          body: 'Execution budgets and role checks keep automations predictable even when several rules fire at once',
          points: [
            'If you only need simple keyword auto-replies with no delays or branching, Kotbo’s Auto-replies module is free',
            'Each saved graph is capped at 120 nodes, 200 node visits, 500 loop iterations and 15 seconds of active runtime per execution (Wait pauses do not count against that timer)',
            'Chained automations stop at a cascade depth of 3 so two workflows can never trigger each other in an endless loop',
            'Non-admin staff cannot save an automation that assigns a role above their own highest role or applies sanctions they lack permission to issue',
          ],
        },
      ],
      faq: [
        {
          q: 'Can you build trigger-and-action automations natively in Discord?',
          a: 'Not beyond AutoMod and Onboarding. Discord filters messages and profile updates with AutoMod and assigns starter roles through Onboarding, but it has no native builder for delays, variables or multi-step workflows',
        },
        {
          q: 'Is Kotbo’s Triggers module free?',
          a: 'Triggers (workflows) is included in Kotbo Plus at €5/mo excl. VAT or €30/year for any server size. Basic keyword Auto-replies remain available on the free tier',
        },
        {
          q: 'How long can a Wait step pause an automation?',
          a: 'Wait steps accept anywhere from 1 second to 2,592,000 seconds (30 days). Pending runs are stored in the database and resume on schedule even if the bot restarts',
        },
        {
          q: 'Do I have to use a node graph to create a workflow?',
          a: 'No. New automations open in the guided step view, which reads like plain sentences with dropdown menus and 9 starter templates. The node graph stays synced one tab away whenever you want branching or loops',
        },
        {
          q: 'Can a moderator use a workflow to escalate their own permissions?',
          a: 'No. Before saving, Kotbo checks the editor’s Discord permissions and blocks non-admins from referencing roles above their own or moderation actions they are not allowed to run',
        },
      ],
    },
  },
};
