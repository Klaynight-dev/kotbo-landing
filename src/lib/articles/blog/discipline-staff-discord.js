/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'discipline-staff-discord', en: 'discord-staff-discipline' },
  date: '2027-03-06',
  author: 'Kotbo',
  modules: ['discipline'],
  series: 'staff',
  text: {
    fr: {
      title: 'Discipline staff Discord : avertir sans drame',
      h1: 'Discipline du staff sur Discord : gérer avertissements, suspensions et départs en interne',
      description:
        'Encadrer les écarts d’un modérateur Discord sans drame public : avertissements internes, suspension temporaire, rétrogradation et liste noire.',
      lead: 'Quand un modérateur abuse d’une commande ou répond sèchement à un membre, l’erreur la plus fréquente est de régler le problème à chaud dans le salon général ou de tolérer jusqu’à l’explosion. Un cadre interne discret protège à la fois l’équipe, le membre concerné et le climat du serveur',
      tldr: 'Pour gérer les écarts du staff sans drame public : traite les faits en privé avec preuves datées, pose une échelle graduée (entretien, avertissement expirant, suspension, retrait) et ne retire jamais des rôles en plein débat public. Le module Discipline staff de Kotbo (offre Plus) trace avertissements internes, seuils d’alerte, suspensions avec conservation du dossier, notes de management et liste noire liée aux doubles comptes',
      sections: [
        {
          h2: 'Pourquoi le public ne doit rien voir',
          body: 'Régler un écart d’équipe devant la communauté casse la confiance envers l’ensemble de la modération et transforme une erreur gérable en règlement de comptes',
          points: [
            'Les membres qui voient le staff se disputer publiquement testent aussitôt les limites ou prennent parti',
            'Un modérateur repris devant tout le monde se braque et quitte souvent l’équipe sur un coup de tête',
            'Les captures ou motifs disciplinaires exposés en public alimentent les rumeurs pendant des mois',
            'En interne, on distingue clairement une erreur de débutant d’une faute répétée ou malveillante',
          ],
          links: [
            { href: '/blog/serveur-staff-discord', label: 'Isoler les discussions sensibles dans un serveur staff séparé' },
          ],
        },
        {
          h2: 'Ce que Discord propose nativement',
          body: 'Discord n’offre aucun outil interne pour suivre la discipline d’une équipe de modération',
          items: [
            {
              title: 'Le journal d’audit seul',
              body: 'Il montre qui a retiré un rôle ou banni quelqu’un, sans motif détaillé ni lien vers des avertissements précédents',
            },
            {
              title: 'Des salons ou MP éparpillés',
              body: 'Sans dossier dédié, les recadrages vivent dans des messages privés entre deux responsables et disparaissent si l’un d’eux part',
            },
            {
              title: 'Risque de confusion avec les sanctions membres',
              body: 'Utiliser une commande de warn publique sur un modérateur poste souvent une trace dans le salon modlog visible de toute l’équipe',
            },
            {
              title: 'Retrait brutal des rôles',
              body: 'Retirer les rôles à la main fait perdre l’historique d’ancienneté et oblige à tout reconfigurer si le modérateur revient après une pause',
            },
          ],
        },
        {
          h2: 'Échelle graduée : du rappel au retrait',
          body: 'Écrire la règle avant le premier incident évite les décisions à la tête du client. Voici un barème simple à adapter selon la taille de ton serveur',
          table: {
            caption: 'Barème progressif de discipline interne pour un staff Discord',
            headers: ['Niveau d’écart', 'Mesure adaptée', 'Trace conservée'],
            rows: [
              ['Maladresse ponctuelle', 'Échange écrit ou vocal en privé', 'Note interne de suivi sans sanction'],
              ['Manquement répété ou ton déplacé', 'Avertissement interne avec date d’expiration', 'Motif, auteur et durée sur la fiche staff'],
              ['Incident sérieux ou besoin de recul', 'Suspension temporaire des accès Discord', 'Rôles retirés le temps de la mise à pied, fiche intacte'],
              ['Faute grave ou cumul au seuil', 'Rétrogradation, retrait ou liste noire staff', 'Rôles retirés et blocage de retour si besoin'],
            ],
          },
          links: [
            { href: '/blog/evaluation-staff-discord', label: 'Prendre en compte le contexte réel lors des bilans staff' },
          ],
        },
        {
          h2: 'Gérer les écarts internes avec Kotbo',
          body: 'Le module Discipline staff (inclus dans l’offre Plus à 5 € HT/mois, ou 2,50 € HT/mois à l’an) centralise les avertissements internes et les seuils dans Gestion du staff sur le dashboard, séparés des sanctions membres',
          items: [
            {
              title: 'Avertissements staff ciblés',
              body: 'Ajoute un avertissement avec motif et date d’expiration optionnelle (ou permanent). Kotbo prévient uniquement le membre visé en privé et le responsable de sa hiérarchie, jamais les salons publics',
            },
            {
              title: 'Compteur et seuils configurables',
              body: 'Règle un seuil d’avertissements pour la rétrogradation (3 par défaut) et pour la liste noire (5 par défaut), avec choix entre mode Approbation (validation demandée à la direction) ou Automatique',
            },
            {
              title: 'Historique actif et expiré',
              body: 'Les avertissements expirés restent visibles dans la chronologie du dossier membre pour garder le contexte sans pénaliser indéfiniment la personne',
            },
            {
              title: 'Consultation discrète avec /profil',
              body: 'Un responsable peut taper /profil sur Discord pour voir en message éphémère le nombre d’avertissements actifs, les derniers motifs, les notes et l’état de liste noire',
            },
          ],
          links: [
            { href: '/blog/eviter-epuisement-staff-discord', label: 'Vérifier si la baisse d’implication vient plutôt d’un épuisement' },
          ],
        },
        {
          h2: 'Suspension, liste noire et confidentialité',
          body: 'Pour éviter de tout casser quand un modérateur traverse une mauvaise passe ou quitte l’équipe après un conflit, Kotbo sépare la mise en pause, le renvoi et le blocage durable',
          steps: [
            {
              title: 'Suspendre sans effacer la fiche',
              body: 'La suspension retire temporairement tous les rôles staff sur Discord et prévient la personne en privé, tout en gardant son grade, son ancienneté et son historique. À la réintégration, ses rôles reviennent d’un clic',
            },
            {
              title: 'Documenter avec des notes de management',
              body: 'Ajoute des notes internes (Note, Félicitation, Avertissement, Suivi) sur la fiche. Une note simple reste privée dans le dashboard ; un rapport structuré peut être copié dans un salon dédié du serveur staff lié',
            },
            {
              title: 'Appliquer la liste noire si nécessaire',
              body: 'En cas de faute grave, la liste noire staff retire les rôles et s’étend automatiquement aux doubles comptes liés connus, pour une durée limitée ou permanente, réversible par la direction',
            },
            {
              title: 'Clôturer proprement un départ',
              body: 'Lors d’un retrait simple du staff, Kotbo enlève les rôles de la hiérarchie et peut attribuer le rôle Ancien staff configuré',
            },
          ],
        },
      ],
      faq: [
        {
          q: 'Un avertissement staff dans Kotbo apparaît-il dans les logs publics des membres ?',
          a: 'Non. Les avertissements staff vivent dans Gestion du staff et notifient uniquement le membre concerné, le responsable de sa hiérarchie et l’auteur de la mesure',
        },
        {
          q: 'Quelle est la différence entre suspendre et retirer un modérateur dans Kotbo ?',
          a: 'La suspension retire temporairement ses rôles Discord tout en gardant sa fiche, son grade et son ancienneté pour pouvoir le réintégrer facilement. Le retrait supprime sa fiche staff et peut lui donner le rôle Ancien staff',
        },
        {
          q: 'Un avertissement staff peut-il expirer automatiquement ?',
          a: 'Oui. Tu peux laisser l’avertissement permanent ou fixer une date et une heure d’expiration : une fois expiré, il n’entre plus dans le compteur actif mais reste consultable dans la chronologie',
        },
        {
          q: 'La liste noire staff bloque-t-elle aussi les doubles comptes ?',
          a: 'Oui. Quand tu places un utilisateur sur la liste noire staff, Kotbo applique aussi la mesure aux doubles comptes déjà liés à son dossier sur le serveur',
        },
      ],
    },
    en: {
      title: 'Discord Staff Discipline: Warnings & Demotion',
      h1: 'Discord staff discipline: handling warnings, suspensions and removals privately',
      description:
        'Handle Discord moderator misconduct without public drama: private staff warnings, temporary suspensions, demotion thresholds and staff blacklists.',
      lead: 'When a moderator misuses a command or snaps at a member, the worst reaction is calling them out in public chat or ignoring it until the whole team blows up. Keeping discipline structured and private protects your community, your leads and the moderator involved',
      tldr: 'To handle Discord staff misconduct without drama: review facts privately, use a graduated ladder from coaching to warnings and suspension, and never strip roles mid-argument in public channels. Kotbo’s Staff discipline module (Plus plan) logs private staff warnings with optional expiry, configurable warning thresholds, role-stripping suspensions that preserve records, and alt-aware staff blacklists',
      sections: [
        {
          h2: 'Why staff discipline stays private',
          body: 'Calling out a moderator in public channels undermines the entire team and turns a fixable misstep into permanent server gossip',
          points: [
            'Members who watch staff argue in public immediately test boundaries or pick sides',
            'Public criticism makes volunteer moderators defensive and often triggers impulsive quits',
            'Leaked screenshots and punishment reasons stay in community memory long after the issue is settled',
            'Private review lets leads separate an honest rookie error from repeated misconduct',
          ],
          links: [
            { href: '/en/blog/discord-staff-server', label: 'Move sensitive team reviews into a dedicated staff server' },
          ],
        },
        {
          h2: 'What Discord provides natively',
          body: 'Discord has no internal workflow for tracking moderator conduct over time',
          items: [
            {
              title: 'Audit log entries only',
              body: 'Discord records who removed a role or banned a user, with no link to prior coaching notes or internal warnings',
            },
            {
              title: 'Scattered DMs',
              body: 'Private warnings sent through DMs vanish from team memory as soon as the admin who sent them steps down',
            },
            {
              title: 'Member warn noise',
              body: 'Using a public member warning command on a moderator can echo into shared modlog channels',
            },
            {
              title: 'All-or-nothing role edits',
              body: 'Stripping roles by hand erases tenure context and makes temporary cooling-off periods messy to restore',
            },
          ],
        },
        {
          h2: 'A graduated ladder from talk to removal',
          body: 'Publishing clear internal expectations before an incident happens keeps decisions fair and consistent across leads',
          table: {
            caption: 'Graduated Discord staff discipline ladder',
            headers: ['Issue level', 'Action taken', 'Record kept'],
            rows: [
              ['One-off misjudgment', 'Private check-in or coaching chat', 'Internal manager note, no warning'],
              ['Repeated slip or harsh tone', 'Formal staff warning with expiry date', 'Reason, issuer and expiry on staff file'],
              ['Serious lapse or cooling-off', 'Temporary suspension of Discord access', 'Staff roles stripped, rank & tenure preserved'],
              ['Severe breach or threshold hit', 'Demotion, removal or staff blacklist', 'Roles removed and re-entry blocked if needed'],
            ],
          },
          links: [
            { href: '/en/blog/discord-staff-evaluation', label: 'Balance incidents against long-term performance reviews' },
          ],
        },
        {
          h2: 'Track warnings and thresholds in Kotbo',
          body: 'Kotbo’s Staff discipline module (included in the Plus plan at €5/mo excl. VAT, or €2.50/mo billed yearly) keeps internal warnings and escalation settings inside Staff management, completely separate from member sanctions',
          items: [
            {
              title: 'Private staff warnings',
              body: 'Issue a warning with a clear reason and an optional expiry date. Kotbo notifies only the warned staff member privately and their hierarchy lead, never public channels',
            },
            {
              title: 'Configurable thresholds',
              body: 'Set how many active warnings trigger a demotion warning (3 by default) or a blacklist threshold (5 by default), choosing between Approval mode for management sign-off or Automatic mode',
            },
            {
              title: 'Active and expired timeline',
              body: 'Expired warnings stop counting toward active thresholds while staying visible on the member’s timeline for long-term context',
            },
            {
              title: 'Discreet checks with /profil',
              body: 'Leads can run /profil in Discord to inspect active warning counts, recent reasons, manager notes and blacklist status in an ephemeral reply',
            },
          ],
          links: [
            { href: '/en/blog/prevent-discord-staff-burnout', label: 'Check whether slipping conduct stems from volunteer burnout' },
          ],
        },
        {
          h2: 'Suspensions, blacklists and clean exits',
          body: 'Different situations call for different exits, so Kotbo keeps suspension, removal and blacklisting distinct',
          steps: [
            {
              title: 'Suspend without wiping the profile',
              body: 'Suspending a moderator temporarily strips all Discord staff roles and notifies them privately while preserving their rank, tenure and warning history. Lifting the suspension re-syncs their roles automatically',
            },
            {
              title: 'Keep structured manager notes',
              body: 'Log notes categorized as Note, Praise, Warning or Follow-up. Plain notes stay private to leadership, while titled reports can mirror to a dedicated internal-reports channel on your linked staff server',
            },
            {
              title: 'Apply an alt-aware staff blacklist',
              body: 'For severe breaches, staff blacklisting strips all staff roles and extends across linked alt accounts on the server, either permanently or until a set end date',
            },
            {
              title: 'Handle standard departures cleanly',
              body: 'When removing a member normally, Kotbo strips hierarchy roles and can assign your configured Former staff role',
            },
          ],
        },
      ],
      faq: [
        {
          q: 'Do Kotbo staff warnings show up in public member moderation logs?',
          a: 'No. Staff warnings stay inside Staff management and notify only the warned moderator, the issuer and the hierarchy lead',
        },
        {
          q: 'What is the difference between suspending and removing a moderator in Kotbo?',
          a: 'Suspending temporarily removes all Discord staff roles while keeping the member’s rank, tenure and records intact for easy reinstatement. Removing deletes the staff record and can assign your Former staff role',
        },
        {
          q: 'Can staff warnings expire automatically?',
          a: 'Yes. You can leave a warning permanent or set an expiration date and time; expired warnings drop out of the active counter while staying in the timeline',
        },
        {
          q: 'Does the staff blacklist cover alt accounts?',
          a: 'Yes. When you blacklist a user from staff in Kotbo, the blacklist automatically applies to linked alt accounts already tied to their dossier',
        },
      ],
    },
  },
};
