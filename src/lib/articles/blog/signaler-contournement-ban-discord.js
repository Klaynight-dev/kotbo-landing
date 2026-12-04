/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'signaler-contournement-ban-discord', en: 'report-ban-evasion-discord' },
  date: '2027-02-10',
  author: 'Kotbo',
  modules: ['sanctions', 'double_accounts'],
  series: 'alts',
  text: {
    fr: {
      title: 'Signaler un contournement de ban Discord : preuves',
      h1: 'Quand et comment signaler un contournement de ban sur Discord',
      description:
        'Signaler un contournement de ban à Discord : quand ouvrir un ticket Trust & Safety, quelles preuves garder avant de bannir et comment archiver le dossier.',
      lead: 'Bannir le double compte règle le problème sur ton serveur, mais certains bannis reviennent en boucle avec de nouveaux comptes pour harceler ou raider. Quand le blocage local ne suffit plus, tu peux ouvrir un signalement auprès de Discord Trust & Safety, à condition d’avoir gardé les bons identifiants et les bons liens avant de tout supprimer',
      tldr: 'Tu gères un retour isolé en bannissant le double compte sur ton serveur. Tu signales à Discord via dis.gd/report quand la personne revient à répétition pour harceler, menacer ou raider, en joignant l’ID du serveur, les IDs des deux comptes et des liens directs vers les messages copiés avant toute suppression',
      sections: [
        {
          h2: 'Quand signaler à Discord',
          body: 'Un signalement à Discord sert pour les abus graves ou répétés, pas pour chaque petit compte suspect. L’équipe Trust & Safety n’intervient pas sur une simple ressemblance de pseudo',
          items: [
            {
              title: 'Gérer sur ton serveur',
              body: 'Un banni revient une fois, reste calme ou se fait repérer vite : bannis le nouveau compte, note la liaison entre les deux IDs et ajuste ton niveau de vérification',
            },
            {
              title: 'Signaler à Discord',
              body: 'La personne enchaîne les comptes pour insulter en MP, contourner un ban à répétition, publier des infos privées ou lancer des raids coordonnés',
            },
          ],
        },
        {
          h2: 'Les preuves que Discord demande',
          body: 'Les captures d’écran se truquent en deux minutes, donc Discord les ignore souvent si elles sont seules. Active d’abord le mode développeur dans Paramètres utilisateur, section Avancés, puis rassemble ces quatre éléments avant de bannir',
          points: [
            'L’ID de ton serveur (clic droit sur l’icône du serveur, Copier l’identifiant du serveur)',
            'L’ID du compte banni à l’origine, relevé dans ta liste des bannissements ou ton journal',
            'L’ID du nouveau compte utilisé pour contourner la sanction',
            'Un ou plusieurs liens directs vers des messages (clic droit sur le message, Copier le lien du message) où la personne harcèle, menace ou reconnaît être déjà bannie',
          ],
          table: {
            caption: 'Preuves utiles ou inutiles pour Discord Trust & Safety',
            headers: ['Élément fourni', 'Utilité pour Discord', 'Précaution à prendre'],
            rows: [
              ['Liens directs vers des messages', 'Indispensable', 'Copie les liens avant de bannir avec suppression des messages'],
              ['IDs des deux comptes + ID serveur', 'Indispensable', 'Note les IDs numériques, pas seulement les pseudos'],
              ['Dates et motif du premier ban', 'Utile en contexte', 'Reste factuel en deux lignes'],
              ['Capture d’écran seule sans lien', 'Très faible', 'Ne remplace jamais un lien de message actif'],
            ],
          },
        },
        {
          h2: 'Comment remplir le signalement',
          body: 'Rends-toi sur le formulaire officiel dis.gd/report avec une adresse e-mail valide, choisis la catégorie liée à la sécurité et au contournement ou harcèlement, puis colle un résumé court et vérifiable comme celui-ci',
          steps: [
            {
              title: 'Prépare le bloc d’informations',
              body: 'Serveur : [Nom] (ID : [ID_SERVEUR]). Compte banni d’origine : [ID_COMPTE_1], banni le [AAAA-MM-JJ] pour [motif]. Nouveau compte : [ID_COMPTE_2], arrivé le [AAAA-MM-JJ]',
            },
            {
              title: 'Ajoute les liens de messages',
              body: 'Preuves par liens directs : [URL_MESSAGE_1], [URL_MESSAGE_2]. Précise en une phrase si la personne admet son contournement ou poursuit le harcèlement',
            },
            {
              title: 'Envoie et garde le numéro de ticket',
              body: 'Discord t’envoie un accusé de réception par e-mail. Si le même utilisateur crée un troisième compte ensuite, réponds au fil ou cite ce premier dossier',
            },
          ],
          links: [
            { href: '/blog/contournement-ban-discord', label: 'Empêcher un membre banni de revenir sur ton serveur' },
            { href: '/blog/detecter-doubles-comptes-discord', label: 'Vérifier si un membre a un double compte sur Discord' },
          ],
        },
        {
          h2: 'Garder les preuves avant de bannir',
          body: 'L’erreur la plus fréquente consiste à bannir immédiatement en cochant la suppression des messages des sept derniers jours. Une fois le message effacé, le lien direct que tu colles dans le formulaire Discord mène dans le vide',
          points: [
            'Copie d’abord les liens de messages sensibles, puis retire l’accès aux salons ou mets le compte en exclusion temporaire le temps de monter le dossier',
            'Enregistre le contenu texte dans un salon privé de logs ou via un transcript si tu dois nettoyer un salon public tout de suite',
            'Ne te repose pas sur le journal d’audit natif de Discord pour retrouver un vieux ban : il disparaît au bout de 45 jours',
          ],
        },
        {
          h2: 'Archiver le dossier avec Kotbo',
          body: 'Kotbo ne transmet pas de ticket à Discord Trust & Safety à ta place, mais il conserve chaque pièce du dossier sur ton serveur bien au-delà des 45 jours de Discord',
          commands: [
            {
              name: '/casier voir id:<ID_Discord>',
              body: 'Ouvre la fiche du membre même après son départ ou son bannissement, avec ses sanctions et ses comptes liés',
            },
            {
              name: '/sanction ban membre:<membre> raison:<motif>',
              body: 'Enregistre le ban dans le casier permanent, avec son auteur et sa date',
            },
            {
              name: '/dc link compte1:<compte1> compte2:<compte2> raison:<motif>',
              body: 'Relie officiellement le double compte au compte banni (option raison obligatoire pour le staff hors admin)',
            },
            {
              name: '/transcript generer',
              body: 'Sauvegarde un fil de discussion complet avant de purger un salon public ou de fermer un ticket',
            },
          ],
          items: [
            {
              title: 'Rapports de sanction avec URLs de preuves',
              body: 'Dans Protection › Sanctions, active les rapports de sanction : le modérateur renseigne les règles enfreintes, le récit et ses liens de preuve sur la fiche',
            },
            {
              title: 'Signaux de doubles comptes',
              body: 'La page Comptes suspects (section Protection) garde les indices détectés à l’arrivée (âge du compte, invitation, profil, comportement ou appareil si la vérification est active) et les affiche sur la Carte des liens',
            },
          ],
          links: [
            { href: '/blog/appel-ban-discord-formulaire-unban', label: 'Recevoir et traiter les appels de ban avec Kotbo' },
          ],
        },
        {
          h2: 'Erreurs qui font classer le ticket',
          body: 'Un signalement bâclé reste sans suite, même quand le problème est réel',
          points: [
            'Envoyer un pseudo d’affichage ou un @pseudo sans l’ID numérique du compte',
            'Ouvrir un ticket avant d’avoir le moindre message public ou MP prouvant l’abus',
            'Rédiger un long texte émotionnel au lieu de trois faits datés et deux liens directs',
            'Supprimer les messages juste avant d’envoyer le formulaire sur dis.gd/report',
          ],
        },
      ],
      faq: [
        {
          q: 'Où signaler un contournement de ban sur Discord ?',
          a: 'Passe par le formulaire officiel de support sur dis.gd/report en choisissant la section dédiée à la sécurité et au signalement d’abus, avec les IDs des comptes concernés et les liens vers les messages',
        },
        {
          q: 'Discord bannit-il le compte principal et les alts après un signalement ?',
          a: 'Quand Discord confirme un contournement grave ou répété (harcèlement, raid, menaces), Trust & Safety peut suspendre les comptes liés. Un simple retour sans preuve solide aboutit rarement à une sanction globale',
        },
        {
          q: 'Faut-il copier les liens de messages avant de bannir un double compte ?',
          a: 'Oui. Si tu bannis en supprimant les messages récents, les liens directs ne pointent plus vers rien dans Discord. Copie les liens ou génère un transcript avant de purger',
        },
        {
          q: 'Combien de temps Discord garde-t-il l’historique d’un ban dans les logs ?',
          a: 'Le journal d’audit natif de Discord s’efface après 45 jours. Pour garder la trace d’un vieux bannissement et des preuves associées, archive-les dans un salon de logs dédié ou dans le casier Kotbo',
        },
      ],
    },
    en: {
      title: 'How to Report Ban Evasion on Discord (With Proof)',
      h1: 'When and how to report ban evasion to Discord, and what proof to save',
      description:
        'How to report ban evasion on Discord: when to contact Trust & Safety, which IDs and message links to save before banning, and how to archive the case.',
      lead: 'Banning an alt account stops it on your server, yet some banned users keep coming back on fresh accounts to harass members or raid channels. When server bans are no longer enough, you can report ban evasion to Discord Trust & Safety, provided you save the right IDs and message links before deleting anything',
      tldr: 'Handle a one-off alt by banning it locally on your server. Report ban evasion to Discord via dis.gd/report when someone repeatedly returns to harass, raid or threaten members, attaching your server ID, both user IDs and live message links copied before any deletion',
      sections: [
        {
          h2: 'When to report to Discord',
          body: 'Escalating to Discord Trust & Safety is meant for repeated or severe abuse, not every suspicious join. Support agents do not act on a gut feeling or a similar username alone',
          items: [
            {
              title: 'Handle on your server',
              body: 'A banned user comes back once, gets spotted quickly or stays quiet: ban the alt, log the link between both IDs and tighten your server verification level',
            },
            {
              title: 'Report to Trust & Safety',
              body: 'The same person cycles through throwaway accounts to harass members, bypass bans repeatedly, share private info or coordinate raids',
            },
          ],
        },
        {
          h2: 'What proof Discord asks for',
          body: 'Screenshots are easy to fake, so Discord rarely acts on images alone. Turn on Developer Mode first under User Settings, Advanced, then collect these four items before running any purge',
          points: [
            'Your Server ID (right-click the server icon and choose Copy Server ID)',
            'The original banned user’s ID from your server ban list or moderation log',
            'The evading alt account’s User ID',
            'Direct message links (right-click a message and choose Copy Message Link) showing harassment, threats or an explicit admission of ban evasion',
          ],
          table: {
            caption: 'Evidence value for a Discord Trust & Safety ban evasion report',
            headers: ['Evidence item', 'Value to Discord', 'What to watch out for'],
            rows: [
              ['Live message links', 'Essential', 'Copy links before banning with message deletion'],
              ['Both User IDs + Server ID', 'Essential', 'Use numeric IDs, never display names alone'],
              ['Original ban date and reason', 'Helpful context', 'Keep the timeline to two short lines'],
              ['Standalone screenshot', 'Very weak', 'Never replaces an active message link'],
            ],
          },
        },
        {
          h2: 'How to send the report',
          body: 'Open Discord’s official safety form at dis.gd/report with an email you actively check, pick the Trust & Safety or abuse reporting category, and paste a concise summary like this template',
          steps: [
            {
              title: 'List the server and account IDs',
              body: 'Server: [Name] (ID: [SERVER_ID]). Original banned account: [USER_ID_1], banned on [YYYY-MM-DD] for [reason]. Evading alt account: [USER_ID_2], joined on [YYYY-MM-DD]',
            },
            {
              title: 'Paste the live message links',
              body: 'Direct message proof: [MESSAGE_LINK_1], [MESSAGE_LINK_2]. State in one sentence whether the user admitted evading the ban or continued harassing members',
            },
            {
              title: 'Submit and save the ticket number',
              body: 'Discord emails an automated confirmation. If a third account shows up later, reply on the thread or reference that ticket number',
            },
          ],
          links: [
            { href: '/en/blog/discord-ban-evasion', label: 'How to stop banned members from coming back to your server' },
            { href: '/en/blog/detect-discord-alt-accounts', label: 'How to check if a Discord member has an alt account' },
          ],
        },
        {
          h2: 'Save evidence before you ban',
          body: 'The most common mistake is banning right away with the 7-day message purge turned on. Once Discord wipes those messages, the message links in your ticket point to deleted content',
          points: [
            'Copy every relevant message link first, then restrict channel access or time the account out while you prepare the report',
            'Archive the message text in a private mod log channel or export a transcript if you have to clear a public channel immediately',
            'Do not rely on Discord’s native audit log for older bans: entries disappear after 45 days',
          ],
        },
        {
          h2: 'Keep a lasting record in Kotbo',
          body: 'Kotbo does not file Trust & Safety tickets with Discord for you, yet it keeps your own evidence intact long after Discord’s 45-day audit log window closes',
          commands: [
            {
              name: '/casier voir',
              body: 'Opens a member’s case file even after they leave or get banned by passing their Discord ID, showing sanctions and linked accounts',
            },
            {
              name: '/sanction ban',
              body: 'Logs the permanent ban in the member’s record with the moderator and reason (command options are in French)',
            },
            {
              name: '/dc link',
              body: 'Links the alt account to the original banned account with a required reason for non-admin staff',
            },
            {
              name: '/transcript generer',
              body: 'Saves a full channel conversation before you purge messages or close a ticket',
            },
          ],
          items: [
            {
              title: 'Sanction reports with evidence links',
              body: 'Under Protection › Sanctions, turn on sanction reports so moderators attach broken rules, a summary and evidence URLs straight to the case',
            },
            {
              title: 'Alt detection signals',
              body: 'The Suspicious accounts page (under Protection) stores the clues flagged on arrival (account age, invite source, profile match, behavior or device when verification is on) and shows them on the Link map',
            },
          ],
          links: [
            { href: '/en/blog/discord-ban-appeal-form', label: 'Set up a Discord ban appeal form with Kotbo' },
          ],
        },
        {
          h2: 'Mistakes that get tickets closed',
          body: 'Even clear cases stall when the report leaves out what reviewers need to verify it',
          points: [
            'Sending a display name or @mention instead of the numeric User ID',
            'Filing a report without any message link or concrete violation to review',
            'Writing a long emotional backstory instead of dates, IDs and direct links',
            'Purging the evading account’s messages before submitting the form on dis.gd/report',
          ],
        },
      ],
      faq: [
        {
          q: 'Where do I report ban evasion on Discord?',
          a: 'Use Discord’s official support form at dis.gd/report, select the Trust & Safety reporting category and include your server ID, both user IDs and live message links',
        },
        {
          q: 'Will Discord ban all of someone’s alt accounts after a report?',
          a: 'When Trust & Safety confirms repeated ban evasion paired with harassment, raiding or threats, Discord can action linked accounts at the platform level. Quiet alts without clear message proof rarely lead to global bans',
        },
        {
          q: 'Should I copy message links before banning an alt account?',
          a: 'Yes. If you ban with message deletion enabled, those message links stop resolving before a reviewer checks them. Copy the links or save a transcript before purging',
        },
        {
          q: 'How long does Discord keep bans in the audit log?',
          a: 'Discord’s native audit log clears entries after 45 days. To keep older ban dates, reasons and evidence URLs accessible, store them in a dedicated log channel or in Kotbo’s member case files',
        },
      ],
    },
  },
};
