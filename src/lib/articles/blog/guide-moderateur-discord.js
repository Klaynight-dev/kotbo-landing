/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'guide-moderateur-discord', en: 'discord-moderator-handbook' },
  date: '2027-01-17',
  author: 'Kotbo',
  modules: ['staff_roles', 'sanctions'],
  series: 'staff',
  text: {
    fr: {
      title: 'Charte et guide modérateur Discord à copier (barème inclus)',
      h1: 'Guide du modérateur Discord : charte staff et barème des sanctions à copier',
      description:
        'Modèle complet de charte modérateur Discord à copier : règles de comportement du staff, barème progressif des sanctions et automatisation dans Kotbo.',
      lead: 'Sans guide écrit, deux modérateurs jugent la même infraction à deux vitesses : l’un avertit en MP, l’autre colle sept jours de timeout. Une charte modérateur courte donne à ton équipe les mêmes réflexes, un barème clair et des limites nettes face aux conflits',
      tldr: 'Un guide modérateur efficace tient sur deux volets : les règles de conduite (neutralité, preuves, conflit d’intérêts, discrétion) et un barème progressif par infraction. Dans Kotbo, tu appliques ce barème avec /sanction tableau (gratuit) et tu gardes le contexte interne avec /note et /casier voir',
      sections: [
        {
          h2: 'Ce que doit contenir une charte staff',
          body: 'Un guide de 40 pages finit oublié dès la deuxième semaine. Garde uniquement ce qu’un modérateur doit trancher sous la pression d’un salon agité',
          points: [
            'La posture attendue en public : rester factuel, ne pas répondre à la provocation ni débattre d’une sanction devant tout le salon',
            'Les règles de conflit d’intérêts : un modérateur impliqué dans une dispute ou proche de la personne ciblée passe la main à un collègue',
            'La confidentialité des salons staff, des tickets et des preuves : aucune capture interne ne sort vers des membres',
            'La règle de traçabilité : toute sanction porte une raison claire, et les exclusions ou bans conservent une preuve datée',
          ],
        },
        {
          h2: 'Charte de comportement staff à copier',
          body: 'Copie ces six engagements dans ton salon #charte-staff ou dans ton document d’accueil des nouveaux modérateurs et adapte les délais à ton équipe',
          steps: [
            { title: '1. Neutralité et calme en public', body: 'Tu représentes le serveur dès que tu interviens. Explique l’article enfreint en une phrase neutre, sans sarcasme ni règlement de comptes. Si tu es énervé, passe le relais dans le salon staff' },
            { title: '2. Jamais juge et partie', body: 'Si un membre t’insulte directement ou que l’incident concerne un de tes amis, signale le cas et laisse un autre modérateur appliquer la sanction' },
            { title: '3. Prévenir avant de frapper sur un malentendu', body: 'Pour un écart léger d’un membre sans historique (hors-sujet, majuscules, lien involontaire), un rappel calme suffit souvent avant le premier warn' },
            { title: '4. Raison et preuve obligatoires', body: 'Aucune sanction sans motif écrit. Pour un bannissement ou une affaire de harcèlement, archive les liens de messages ou captures avant de supprimer' },
            { title: '5. Respecter le barème et le casier', body: 'Consulte toujours l’historique du membre avant de trancher. Le barème fixe le palier normal ; si tu t’en écartes, note pourquoi pour le reste de l’équipe' },
            { title: '6. Discrétion et droit à l’erreur', body: 'Les échanges du salon staff, les tickets et les signalements sont privés. Un désaccord sur une sanction d’un collègue se règle en salon staff, jamais devant les membres' },
          ],
        },
        {
          h2: 'Modèle de barème des sanctions Discord',
          body: 'Ce barème distingue les petites incivilités répétées des fautes graves qui demandent une coupure immédiate. Adapte les durées à l’âge et au volume de ton serveur',
          table: {
            caption: 'Barème progressif de modération à adapter selon ton règlement',
            headers: ['Type d’infraction', '1re infraction', '2e infraction', '3e et récidive', 'Preuve demandée'],
            rows: [
              ['Spam / flood / hors-sujet répété', 'Avertissement (warn)', 'Timeout 1 h', 'Timeout 24 h puis kick', 'Lien du message ou salon'],
              ['Langage agressif / insultes légères', 'Avertissement (warn)', 'Timeout 12 h', 'Timeout 3 j puis kick / ban', 'Capture ou lien de message'],
              ['Publicité non autorisée / MP non sollicités', 'Suppression + warn', 'Timeout 24 h', 'Ban (ou softban si pub bot)', 'Capture du MP ou message'],
              ['Contenu NSFW / choquant hors salon dédié', 'Suppression + timeout 24 h', 'Kick ou tempban 7 j', 'Ban définitif', 'Capture datée avant suppression'],
              ['Harcèlement, doxxing, menaces, arnaque', 'Ban immédiat (ou jail le temps de vérifier)', 'Sans objet', 'Ban définitif + liens alts', 'Archive complète avant ban'],
            ],
          },
          links: [
            { href: '/blog/sanctions-discord-warn-mute-ban', label: 'Voir comment graduer warn, timeout, kick et ban' },
          ],
        },
        {
          h2: 'Comment appliquer la charte sans bot',
          body: 'Avec Discord seul, le barème reste un texte épinglé appliqué de mémoire. Le journal d’audit garde les expulsions et bans récents, mais n’enregistre ni les warns ni les notes internes. Sans suivi structuré, un membre averti trois fois pour spam par trois modérateurs reçoit trois warns de suite sans jamais monter au timeout',
          points: [
            'Active au minimum l’AutoMod natif de Discord pour bloquer les mots évidents et mentions massives avant intervention humaine',
            'Un salon privé #casier-manuel avec un fil par membre dépanne au début, puis devient pénible à fouiller passé 300 membres',
          ],
        },
        {
          h2: 'Automatiser le barème dans Kotbo',
          body: 'Le module Sanctions de Kotbo (gratuit) transforme ta charte écrite en règles appliquées à la lettre, tout en gardant la main humaine sur les cas nuancés',
          commands: [
            { name: '/sanction tableau', body: 'Tu indiques le membre et le nom du tableau (par défaut Spam ou Insultes, personnalisables dans le dashboard) : Kotbo compte les sanctions actives sur ce tableau et applique tout seul le palier suivant, avec une option bypass pour forcer un palier en cas grave' },
            { name: '/casier voir', body: 'Affiche sur Discord la fiche complète du membre (sanctions, notes, activité) pour que le modérateur tranche avec tout l’historique sous les yeux' },
            { name: '/note', body: 'Enregistre une note interne sur le membre, visible uniquement du staff, utile quand un rappel oral a été fait sans mériter un warn' },
            { name: '/convoquer', body: 'Ouvre un fil d’échange encadré avec le membre (délai de réponse par défaut de 48 h) avant de décider d’une sanction lourde' },
          ],
          figure: {
            screen: 'sanctions',
            caption: 'Suivi des sanctions, motifs et rapports avec preuves dans le dashboard Kotbo (démo fictive)',
          },
          links: [
            { href: '/blog/reglement-serveur-discord', label: 'Relier directement les sanctions aux articles du règlement' },
          ],
        },
        {
          h2: 'Garder les preuves et l’historique propres',
          body: 'Trois réglages dans Sanctions et Gestion du staff gardent ta charte fiable : active les rapports de sanction sur les cas lourds (relance à 3 jours puis alerte aux responsables à 7 jours), archive automatiquement les vieux warns pour qu’ils cessent de peser, et aligne la hiérarchie des rôles entre helpeurs, modérateurs et responsables',
          links: [
            { href: '/blog/roles-staff-discord-liste', label: 'Caler les permissions Discord sur chaque grade du staff' },
          ],
        },
      ],
      faq: [
        {
          q: 'Que faut-il mettre dans un règlement ou guide de modération Discord ?',
          a: 'L’essentiel tient en deux parties : des règles de comportement pour l’équipe (neutralité, conflit d’intérêts, confidentialité, preuves obligatoires) et un barème progressif par type d’infraction',
        },
        {
          q: 'Faut-il rendre le barème des sanctions public aux membres ?',
          a: 'Montrer l’échelle générale dans le règlement (par exemple avertissement puis timeout puis bannissement) rassure sur l’équité, tout en précisant que le staff peut appliquer un ban direct en cas de faute grave comme le harcèlement ou les arnaques',
        },
        {
          q: 'Un modérateur peut-il sanctionner un ami ou quelqu’un qui l’a insulté ?',
          a: 'Non. La règle la plus saine consiste à passer la main à un autre modérateur dès qu’on est personnellement visé ou proche de la personne, pour éviter tout soupçon d’acharnement ou de favoritisme',
        },
        {
          q: 'Comment appliquer automatiquement un barème progressif sur Discord ?',
          a: 'Discord seul ne gère pas d’escalade automatique. Avec Kotbo (gratuit), /sanction tableau lit les sanctions actives du membre dans la catégorie choisie et applique directement le palier suivant',
        },
        {
          q: 'Combien de temps garder un warn actif sur le casier d’un membre ?',
          a: 'Beaucoup de serveurs font expirer les warns légers après 30 à 90 jours sans récidive. Dans Kotbo, tu peux régler le vieillissement ou l’archivage automatique des avertissements pour qu’ils restent consultables sans faire monter le barème indéfiniment',
        },
      ],
    },
    en: {
      title: 'Discord Moderator Handbook & Punishment Chart Template',
      h1: 'Discord moderator handbook: copyable staff code of conduct and punishment matrix',
      description:
        'Copyable Discord moderator handbook with a staff code of conduct, progressive punishment matrix and how to automate tiers in Kotbo.',
      lead: 'Without a written handbook, two moderators treat the same rule break completely differently: one sends a polite DM, the other drops a seven-day timeout. A short moderator handbook gives your team shared reflexes, a predictable punishment ladder and clear personal boundaries',
      tldr: 'A useful Discord moderator handbook covers two things: staff conduct rules (calm tone, conflict-of-interest handoffs, privacy, evidence before bans) and a progressive punishment chart by offense. In Kotbo, you turn that chart into automated tiers with /sanction tableau (free), link cases to numbered rule articles and keep internal context with /note and /casier voir',
      sections: [
        {
          h2: 'What every moderator handbook needs',
          body: 'A 40-page manual never gets read past onboarding. Keep only the rules a moderator relies on while handling a noisy channel',
          points: [
            'Public tone: stay factual, never argue about a punishment in general chat or take bait from trolls',
            'Conflict of interest: if a situation involves a friend or a personal attack aimed directly at you, hand the case to another mod',
            'Confidentiality: staff channels, ticket transcripts and moderation logs never leave the team',
            'Audit trail: every sanction needs a clear written reason, and bans or harassment cases need dated evidence saved before deletion',
          ],
        },
        {
          h2: 'Copyable staff code of conduct',
          body: 'Paste these six baseline rules into your #staff-handbook channel or onboarding doc and adjust timeframes to fit your community',
          steps: [
            { title: '1. Stay calm and neutral in public', body: 'When you step in, state the broken rule in one plain sentence with no sarcasm. If you feel tilted, ask another mod in staff chat to take over' },
            { title: '2. Never moderate your own dispute', body: 'If someone insults you directly or a close friend is involved, tag a teammate to review the logs and issue the action' },
            { title: '3. Verbal reminder for honest mistakes', body: 'For minor first-time slips by a member with a clean record (wrong channel, accidental link, caps), a quick reminder often works better than an immediate warn' },
            { title: '4. Reason and proof on every case', body: 'Never leave a blank reason. For kicks, bans or severe reports, save message links or screenshots before clearing the channel' },
            { title: '5. Check history and follow the chart', body: 'Read the member’s prior record before acting. Follow the punishment matrix by default; if you skip a tier, leave a short note explaining why' },
            { title: '6. Keep staff matters private', body: 'Do not screenshot staff discussions or question a teammate’s call in public channels. Bring disagreements to staff chat or leadership' },
          ],
        },
        {
          h2: 'Progressive punishment matrix template',
          body: 'A single warn-to-ban ladder fails when spam and scams sit on the same track. Split minor disruption from severe harm using a clear matrix',
          table: {
            caption: 'Sample Discord punishment chart by offense type',
            headers: ['Offense category', '1st offense', '2nd offense', '3rd+ offense', 'Required proof'],
            rows: [
              ['Spam, flooding or repeated off-topic', 'Written warn', '1-hour timeout', '24-hour timeout, then kick', 'Channel or message link'],
              ['Rude language or mild insults', 'Written warn', '12-hour timeout', '3-day timeout, then kick or ban', 'Screenshot or message link'],
              ['Unsolicited ads or DM promotion', 'Delete + warn', '24-hour timeout', 'Ban (or softban for spam bots)', 'Screenshot of DM or message'],
              ['NSFW or shock content outside marked channels', 'Delete + 24h timeout', 'Kick or 7-day tempban', 'Permanent ban', 'Dated screenshot before delete'],
              ['Harassment, doxxing, threats or scams', 'Immediate ban (or quarantine while reviewing)', 'N/A', 'Permanent ban + check linked alts', 'Full evidence archive before ban'],
            ],
          },
          links: [
            { href: '/en/blog/how-to-warn-someone-on-discord', label: 'See how warn, timeout, kick and ban fit together' },
          ],
        },
        {
          h2: 'Running a handbook without a bot',
          body: 'Discord alone gives you timeouts, kicks, bans and a short-term audit log, but no native warning system and no per-member dossier. Three different moderators can warn the same user in chat without realizing it is already their third offense this week',
          points: [
            'Turn on Discord’s built-in AutoMod first to catch slurs, spam links and mention floods automatically before mods step in',
            'A private #mod-logs thread per user works on very small servers, yet quickly slows down once the community passes a few hundred members',
          ],
        },
        {
          h2: 'Turning the chart into Kotbo rules',
          body: 'Kotbo’s Sanctions module is free and maps directly onto a written moderator handbook, letting staff apply consistent tiers without memorizing spreadsheets',
          commands: [
            { name: '/sanction tableau', body: 'Select the member and the punishment table name (default tables such as Spam come pre-configured and editable in the dashboard): Kotbo counts active sanctions under that table and applies the next tier automatically, with an optional override tier for severe cases' },
            { name: '/casier voir', body: 'Opens the member’s full case file inside Discord (past sanctions, staff notes and activity) so moderators judge with context' },
            { name: '/note', body: 'Saves a staff-only moderator note on the member’s profile when you gave a verbal warning that shouldn’t trigger a point yet' },
            { name: '/summon', body: 'Opens a structured discussion thread with the member (48-hour reply window by default) before escalating an ambiguous case' },
          ],
          figure: {
            screen: 'sanctions',
            caption: 'Sanctions ledger, reasons and evidence reports in the Kotbo dashboard (fictional demo)',
          },
          links: [
            { href: '/en/blog/discord-server-rules-bot', label: 'Link sanctions directly to numbered server rules' },
          ],
        },
        {
          h2: 'Keeping case files clean over time',
          body: 'Three dashboard habits keep your handbook working months after launch: turn on sanction reports so heavy actions get documented (Kotbo nudges the moderator after 3 days and alerts leads after 7), let minor warnings age out or auto-archive so old mistakes stop escalating new minor slips, and align your Discord role hierarchy with who is allowed to issue bans or edit tables',
          links: [
            { href: '/en/blog/discord-staff-roles-list', label: 'Align Discord staff roles and permissions with your handbook' },
          ],
        },
      ],
      faq: [
        {
          q: 'What should be included in a Discord moderator handbook?',
          a: 'Include a short staff code of conduct (calm tone, conflict-of-interest handoffs, privacy, evidence rules) alongside a clear punishment matrix showing what each repeat offense leads to',
        },
        {
          q: 'Should members be able to see the punishment matrix?',
          a: 'Sharing the general escalation path in your server rules builds trust, while keeping a clause that severe offenses such as scams, doxxing or hate speech bypass early tiers for an immediate ban',
        },
        {
          q: 'Can a Discord moderator sanction someone who insulted them personally?',
          a: 'Best practice says no. Have the targeted moderator flag the incident in staff chat so an uninvolved teammate reviews the context and applies the decision cleanly',
        },
        {
          q: 'How do you automate a progressive punishment ladder on Discord?',
          a: 'Discord has no native tier counter. With Kotbo’s free Sanctions module, /sanction tableau checks how many active entries a member already has under that offense table and applies the next tier automatically',
        },
        {
          q: 'Should Discord warnings expire after some time?',
          a: 'Yes, most servers let minor warnings stop counting after 30 to 90 days of clean behavior. Kotbo lets warnings expire from the score or auto-archive while staying visible in the member’s history',
        },
      ],
    },
  },
};
