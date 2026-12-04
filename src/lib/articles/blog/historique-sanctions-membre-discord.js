/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'historique-sanctions-membre-discord', en: 'discord-user-moderation-history' },
  date: '2027-02-05',
  author: 'Kotbo',
  modules: ['sanctions'],
  series: 'security',
  text: {
    fr: {
      title: 'Historique des sanctions Discord : casier et notes staff',
      h1: 'Historique des sanctions d’un membre Discord : casier et notes internes',
      description:
        'Suivre l’historique des sanctions d’un membre sur Discord : limites du journal d’audit (45 jours), dossier complet avec /casier et notes modérateurs avec /note.',
      lead: 'Quand un membre pose problème pour la troisième fois en quatre mois, deux questions décident de la suite : qu’a-t-il déjà pris avant, et quel contexte l’équipe avait-elle noté à l’époque. Discord n’a ni fiche disciplinaire par utilisateur, ni avertissements, ni notes privées entre modérateurs. Voici ce que tu peux encore tirer de Discord seul, puis comment centraliser casier et notes internes avec Kotbo',
      tldr: 'Discord n’offre pas d’historique par membre et efface son journal d’audit au bout de 45 jours. Avec Kotbo, /casier voir (ou un clic droit sur un membre) rassemble ses sanctions, son identité, son activité et ses comptes liés, tandis que /note garde une note interne jusqu’à 1 000 caractères visible uniquement du staff.',
      sections: [
        {
          h2: 'Pourquoi le journal d’audit ne suffit pas',
          body: 'Sans bot, les modérateurs finissent par chercher un pseudo dans le journal d’audit ou dans un salon de logs textuels. La méthode casse vite dès que le serveur vit un peu',
          points: [
            'Le journal d’audit de Discord supprime automatiquement ses entrées après 45 jours',
            'Toutes les actions (rôles modifiés, salons déplacés, kicks, bans) y sont mélangées dans l’ordre chronologique, pas rangées par membre',
            'Discord n’a pas d’avertissement natif ni de champ de note privée entre modérateurs',
            'Si le membre quitte le serveur ou change de pseudo, retrouver ses anciens incidents à la main dans un salon de logs devient vite impossible',
          ],
          links: [
            { href: '/blog/salon-logs-discord', label: 'Organiser des salons de logs Discord propres' },
          ],
        },
        {
          h2: 'Ouvrir le casier complet avec /casier',
          body: 'Dans Kotbo, chaque sanction posée par le bot (warn, timeout, kick, tempban, ban, softban, quarantaine) rejoint la fiche du membre. Tu y accèdes par commande slash, par clic droit sur le membre (Voir le Casier) ou depuis le bouton Voir le casier présent sur les logs et les réponses de sanction',
          commands: [
            { name: '/casier voir', body: 'Ouvre la fiche du membre avec l’option membre, ou avec l’option id si la personne a déjà quitté le serveur ou est bannie. Quatre onglets rangent les informations : Résumé, Sanctions, Identité et Activité' },
            { name: '/sanction list', body: 'Affiche directement la liste paginée des sanctions d’un membre avec le décompte par type et un bouton pour ouvrir le casier complet' },
          ],
          items: [
            { title: 'Onglet Résumé', body: 'Statut sur le serveur (membre, banni ou ancien membre), création du compte, date d’arrivée ou de départ, note modérateur, 3 dernières sanctions, comptes liés et boutons d’action rapide (Warn, Timeout, Kick, Ban)' },
            { title: 'Onglet Sanctions', body: 'Historique paginé avec type, durée, statut (Active, Résolue, Échouée), motif, auteur et bouton Révoquer sur les sanctions actives' },
            { title: 'Onglets Identité et Activité', body: 'Tag complet, nom d’utilisateur, nom global, pseudo serveur, locale et drapeaux du compte, puis volume de messages, temps vocal comparé à la moyenne du serveur et rôles conservés' },
          ],
          figure: {
            screen: 'sanctions',
            caption: 'La vue Sanctions du dashboard, qui rassemble l’historique, les rapports et les appels sur des membres fictifs',
          },
        },
        {
          h2: 'Garder du contexte avec /note',
          body: 'Tout ce qui mérite d’être su par le reste de l’équipe ne justifie pas un avertissement officiel. Un premier rappel oral en vocal, un contexte médical ou un accord donné par un administrateur disparaît si personne ne l’écrit quelque part',
          commands: [
            { name: '/note', body: 'Ouvre une fenêtre de saisie pour rédiger ou modifier la note modérateur d’un membre (option membre), jusqu’à 1 000 caractères. Accessible aussi par clic droit Note Modérateur ou via le bouton Modifier dans /casier voir' },
          ],
          points: [
            'La note reste strictement interne au staff et s’affiche directement en tête de l’onglet Résumé du casier',
            'Tu peux la mettre à jour à tout moment quand la situation évolue, sans polluer le compteur de warns du membre',
          ],
        },
        {
          h2: 'Modèle de note interne et de motif',
          body: 'Une note ou une raison écrite à la va-vite (« spam », « relou ») n’aide personne six mois plus tard. Voici un format court à reprendre dans ton staff pour que chaque modérateur comprenne la situation en dix secondes',
          table: {
            caption: 'Exemples de motifs de sanction et de notes internes exploitables par le staff',
            headers: ['Champ', 'À éviter', 'Modèle réutilisable'],
            rows: [
              ['Raison /sanction', '« non respect du règlement »', '« Règle 3 : 3 liens promo non autorisés en #général malgré un rappel »'],
              ['Note /note (rappel)', '« attention à lui »', '« [12/01] Rappel oral en vocal #Détente sur le ton envers les nouveaux. Compris, pas de warn posé. »'],
              ['Note /note (contexte)', '« autorisé par admin »', '« [18/01] Autorisé par @Admin à poster ses clips en #créations (accord ponctuel validé). »'],
              ['Rapport dashboard', 'Vide', '« Règles enfreintes + résumé factuel en 2 phrases + lien message ou capture preuve »'],
            ],
          },
        },
        {
          h2: 'Preuves, doubles comptes et vieillissement',
          body: 'Le casier ne se limite pas à une liste statique : trois réglages de Protection › Sanctions le gardent fiable dans la durée',
          items: [
            { title: 'Rapports de sanction avec preuves', body: 'Quand les rapports manuels sont activés, le modérateur complète le récit, les règles enfreintes et les liens de preuve dans le dashboard. Sans rapport, Kotbo relance le modérateur au bout de 3 jours et prévient les responsables après 7 jours' },
            { title: 'Comptes liés et multi-serveurs', body: 'Les sanctions des doubles comptes confirmés remontent dans le même casier et comptent dans les totaux. Si plusieurs serveurs d’une même équipe partagent réciproquement leurs casiers, le bloc Autres serveurs apparaît aussi' },
            { title: 'Warns pondérés et archivage', body: 'Tu peux donner un poids aux warns (Rappel 0, Léger 1, Normal 2, Grave 3) et faire expirer ou archiver automatiquement les anciens avertissements après un nombre de jours : ils restent lisibles mais ne font plus monter les paliers' },
          ],
          links: [
            { href: '/blog/sanctions-discord-warn-mute-ban', label: 'Mettre en place un barème warn, mute et ban' },
            { href: '/blog/detecter-doubles-comptes-discord', label: 'Détecter et lier les doubles comptes sur Discord' },
          ],
        },
      ],
      faq: [
        { q: 'Discord garde-t-il un historique des sanctions par utilisateur ?', a: 'Non. Discord n’a pas de casier par membre : il enregistre seulement les actions dans le journal d’audit du serveur et efface ces entrées au bout de 45 jours' },
        { q: 'Comment voir les sanctions d’un membre qui a quitté le serveur ?', a: 'Avec Kotbo, lance /casier voir en utilisant l’option id et l’identifiant numérique Discord du membre. Son dossier, ses sanctions, sa note et ses statistiques restent consultables' },
        { q: 'Un membre peut-il lire sa propre note modérateur créée avec /note ?', a: 'Non. La note modérateur est uniquement visible dans le casier côté staff et réservée aux membres ayant la permission de modération requise' },
        { q: 'Quelle différence entre /note et /sanction warn ?', a: 'Un warn est une sanction officielle qui compte dans le barème et notifie généralement le membre. /note enregistre une information interne pour l’équipe (rappel oral, contexte, suivi) sans appliquer ni compter de sanction' },
        { q: 'Les sanctions d’un double compte apparaissent-elles dans le casier ?', a: 'Oui, dès que deux comptes sont liés dans Kotbo, /casier voir et /sanction list affichent les sanctions de l’ensemble des comptes liés et ajoutent un raccourci vers chaque fiche liée' },
      ],
    },
    en: {
      title: 'Discord User Moderation History: Case Files and Notes',
      h1: 'Discord user moderation history: how to keep case files and staff notes',
      description:
        'Keep a Discord user’s moderation history past the 45-day audit log: full case files with /casier, private staff notes with /note, and reports.',
      lead: 'When a member causes trouble for the third time in four months, your moderators need two things right away: what sanctions they already received and what context the last mod saw. Discord keeps neither a per-user infraction log nor private staff notes. Here is what Discord leaves out and how Kotbo’s case files and mod notes fill the gap',
      tldr: 'Discord has no per-member moderation history and clears its audit log after 45 days. With Kotbo, /casier voir (or a right-click on any user) opens a tabbed dossier with sanctions, identity, activity, and linked alts, while /note saves private staff notes up to 1,000 characters.',
      sections: [
        {
          h2: 'Why Discord’s audit log falls short',
          body: 'Without a bot, moderators end up scrolling Server Settings › Audit Log or searching a mod-logs text channel by username. That breaks down fast on an active server',
          points: [
            'Discord’s Audit Log automatically deletes entries after 45 days',
            'Every server change (role edits, channel moves, kicks, bans) sits in one chronological stream instead of per member',
            'Discord has no native warning system and no private staff note field on profiles',
            'Once someone leaves or changes their username, digging up old incidents in a text log channel takes too long during a live incident',
          ],
          links: [
            { href: '/en/blog/discord-logs-bot', label: 'How to structure clean Discord log channels' },
          ],
        },
        {
          h2: 'Opening a full dossier with /casier',
          body: 'In Kotbo, every sanction issued through the bot (warn, timeout, kick, tempban, ban, softban, jail) lands on the member’s dossier. Open it with a slash command, by right-clicking the user (View Case File), or via the button attached to log embeds and sanction replies',
          commands: [
            { name: '/casier voir', body: 'Opens the member’s dossier using the member option, or their numeric Discord ID if they already left or are banned. Four tabs organize everything: Summary, Sanctions, Identity, and Activity' },
            { name: '/sanction list', body: 'Shows a paginated list of a member’s sanctions with type totals and a shortcut button to open the full case file' },
          ],
          items: [
            { title: 'Summary tab', body: 'Current status (member, banned, or former member), account creation and join or leave dates, moderator note, last 3 sanctions, linked alt accounts, and quick action buttons (Warn, Timeout, Kick, Ban)' },
            { title: 'Sanctions tab', body: 'Paginated history with type, duration, status (Active, Resolved, Failed), reason, moderator, and a Revoke button on active timed sanctions' },
            { title: 'Identity and Activity tabs', body: 'Saved tag, username, global name, server nickname, locale, and account flags, plus message counts, voice time compared to server average, and last known roles' },
          ],
          figure: {
            screen: 'sanctions',
            caption: 'The dashboard’s Sanctions screen showing history, evidence reports, and appeals on demo members',
          },
        },
        {
          h2: 'Keeping staff context with /note',
          body: 'Not every incident deserves a formal warning, yet informal reminders and special exceptions get lost the moment another moderator comes online',
          commands: [
            { name: '/note', body: 'Opens a text modal to add or edit a member’s moderator note (up to 1,000 characters). Also reachable via right-click (Moderator note) or the Edit button inside /casier voir' },
          ],
          points: [
            'Notes are visible only to staff and sit right near the top of the case file’s Summary tab',
            'You can update a note anytime without adding a warning or moving a sanction ladder up',
          ],
        },
        {
          h2: 'Templates for notes and sanction reasons',
          body: 'Vague entries like “spam” or “watch out” leave the next moderator guessing months later. A short consistent template makes every record readable in ten seconds',
          table: {
            caption: 'Examples of useful sanction reasons and internal staff notes',
            headers: ['Field', 'Too vague', 'Copyable template'],
            rows: [
              ['Sanction reason', '“broke rules”', '“Rule 3: 3 unsolicited promo links in #general after verbal reminder”'],
              ['Note (verbal talk)', '“careful with them”', '“[Jan 12] Voice reminder in #Lounge about tone toward newcomers. Cooperative, no warn issued.”'],
              ['Note (exception)', '“admin said ok”', '“[Jan 18] Cleared by @Admin to share dev clips in #showcase (one-off approval).”'],
              ['Dashboard report', 'Left blank', '“Broken rules + 2-sentence factual summary + message link or screenshot”'],
            ],
          },
        },
        {
          h2: 'Evidence reports, linked alts and warn aging',
          body: 'Under Security › Sanctions on the dashboard, three settings keep long-term moderation history clean and fair',
          items: [
            { title: 'Sanction reports with evidence', body: 'When manual reports are enabled, the moderator fills in broken rules, a summary, and evidence links on the dashboard. Missing reports trigger a reminder after 3 days and notify managers after 7 days' },
            { title: 'Linked alts and cross-server sharing', body: 'Sanctions on confirmed linked alts surface in the same case file and count toward totals. When sibling servers opt into reciprocal sharing, an Other servers block summarizes outside sanctions too' },
            { title: 'Weighted and aging warnings', body: 'Warnings can carry weights (Reminder 0, Minor 1, Normal 2, Severe 3) and expire from ladder counts or auto-archive after a set number of days while staying readable in the log' },
          ],
          links: [
            { href: '/en/blog/how-to-warn-someone-on-discord', label: 'Build a warn, timeout, kick and ban ladder' },
            { href: '/en/blog/detect-discord-alt-accounts', label: 'How to detect and link alt accounts on Discord' },
          ],
        },
      ],
      faq: [
        { q: 'Does Discord have a user moderation history?', a: 'No. Discord only keeps a server-wide Audit Log and deletes entries after 45 days. You need a moderation bot like Kotbo to keep a per-user infraction history' },
        { q: 'How do I check a Discord user’s sanction history after they leave?', a: 'In Kotbo, run /casier voir and pass their numeric Discord ID into the ID field. Their sanctions, staff note, and saved activity remain available' },
        { q: 'Can a member see their own moderator note from /note?', a: 'No. Moderator notes are strictly internal to staff with moderation permissions and never get sent to the member' },
        { q: 'When should I use /note instead of /sanction warn?', a: 'Use /sanction warn for an official infraction that belongs on the ladder. Use /note for context that should not count as a punishment, such as verbal reminders, permissions granted, or mediation notes' },
        { q: 'Do linked alt accounts show up in a member’s case file?', a: 'Yes. Once accounts are linked in Kotbo, /casier voir and /sanction list include sanctions across all linked accounts and provide buttons to jump between their dossiers' },
      ],
    },
  },
};
