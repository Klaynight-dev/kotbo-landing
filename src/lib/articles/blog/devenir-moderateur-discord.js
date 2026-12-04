/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'devenir-moderateur-discord', en: 'how-to-become-a-discord-moderator' },
  date: '2027-01-26',
  author: 'Kotbo',
  modules: ['recruitment'],
  series: 'staff',
  text: {
    fr: {
      title: 'Devenir modérateur Discord : ce que regarde un fondateur',
      h1: 'Devenir modérateur Discord : ce qu’un fondateur vérifie avant de recruter',
      description:
        'Comment devenir modérateur sur Discord et réussir sa candidature : critères des fondateurs, réponses aux mises en situation et suivi côté serveur avec Kotbo.',
      lead: 'Beaucoup de candidats pensent qu’il suffit de demander le rôle en message privé ou de lister cinq serveurs où ils ont été admin. En pratique, un fondateur sérieux écarte ces candidatures en dix secondes et cherche autre chose : du calme dans les salons, de la constance et du bon sens sur les situations délicates',
      tldr: 'Pour devenir modérateur Discord, participe activement avant l’ouverture des recrutements, aide sans jouer au mini-modérateur, et rédige des réponses concrètes aux mises en situation plutôt que des promesses vagues. Côté serveur, Kotbo organise ces candidatures via un panneau OPEN/CLOSED, un formulaire avec connexion Discord (gratuit pour 1 formulaire) et une période d’essai encadrée par un tuteur',
      sections: [
        {
          h2: 'Ce qu’un fondateur regarde d’abord',
          body: 'Quand un recrutement ouvre, l’équipe ne découvre pas les meilleurs profils dans le formulaire : elle les a souvent déjà repérés dans les salons publics les semaines précédentes',
          points: [
            'L’historique de messages sur le serveur : ton calme, entraide spontanée envers les nouveaux, absence d’accrochages ou de provocations',
            'L’absence de « mini-modération » : orienter vers le salon #règlement gentiment aide, donner des ordres aux autres membres avant d’avoir le rôle braque tout le monde',
            'La disponibilité réelle sur des créneaux précis (soirées, matinées, week-ends) plutôt qu’un « dispo H24 » peu crédible',
            'La capacité à reconnaître qu’on ne sait pas tout et à demander avis au reste de l’équipe avant de trancher un cas sensible',
          ],
        },
        {
          h2: 'Critères retenus vs drapeaux rouges',
          body: 'Que tu prépares ta candidature ou que tu construises ta grille de sélection en tant que fondateur, voici ce qui fait passer un dossier à l’oral ou le ferme aussitôt',
          table: {
            caption: 'Signaux évalués dans une candidature de modérateur Discord',
            headers: ['Point examiné', 'Réponse qui rassure le staff', 'Drapeau rouge fréquent'],
            rows: [
              ['Motivation', 'Envie d’aider une communauté précise qu’on fréquente déjà', '« Je veux juste du pouvoir / le grade / gérer des gens »'],
              ['Expérience passée', 'Nom du serveur, taille réelle, ce que tu faisais au quotidien', 'Liste invérifiable de « fondateur sur 12 serveurs de 50k membres »'],
              ['Mise en situation conflit', 'Apaiser d’abord, lire le contexte et le casier, appliquer le barème', '« Je mute direct 7 jours pour calmer tout le monde »'],
              ['Cas d’un ami en faute', 'Passer la main à un autre modérateur pour rester neutre', '« Je le préviens en privé pour qu’il supprime sans trace »'],
              ['Disponibilités', 'Créneaux réalistes (ex. 20h à 23h en semaine et dimanche)', '« Dispo tout le temps » alors que le candidat a cours ou travail'],
            ],
          },
          links: [
            { href: '/blog/guide-moderateur-discord', label: 'Lire les réflexes attendus dans une charte modérateur' },
          ],
        },
        {
          h2: 'Réussir les mises en situation',
          body: 'La plupart des formulaires de recrutement posent deux ou trois scénarios concrets : un membre connu qui dérape, un raid soudain ou un conflit en vocal. Une bonne réponse tient en trois temps courts',
          steps: [
            { title: 'Sécurise le salon sans escalader', body: 'Explique comment tu coupes court au dérapage (suppression du message hors charte, mode lent si le salon s’emballe, verrouillage en cas de raid) sans jeter d’huile sur le feu' },
            { title: 'Vérifie l’historique avant de sanctionner', body: 'Mentionne que tu regardes le casier du membre et les notes du staff pour savoir s’il s’agit d’une première erreur ou d’une récidive' },
            { title: 'Applique le barème et informe l’équipe', body: 'Indique la sanction cohérente avec le règlement, la trace écrite que tu laisses, et quand tu demandes un second avis à un responsable' },
          ],
        },
        {
          h2: 'Comment postuler proprement sur Discord',
          body: 'Les fondateurs expérimentés n’ouvrent presque jamais le recrutement « en MP au fondateur » parce que les demandes se perdent et créent du favoritisme. Sur un serveur bien organisé, guette le salon d’annonces ou de recrutement pour trouver le panneau officiel ou le lien du formulaire',
          points: [
            'Lis tout le message d’annonce avant de remplir : âge minimum, ancienneté sur le serveur ou micro requis en vocal',
            'Relis tes réponses pour éviter le langage SMS ou les blocs copiés-collés génériques qui s’adaptent à n’importe quel serveur',
            'N’envoie pas de message privé aux admins pour « savoir où en est ta candidature » : cela joue presque toujours contre toi',
          ],
        },
        {
          h2: 'Côté serveur : structurer le tri avec Kotbo',
          body: 'Si tu es fondateur et que tu reçois vingt candidatures dans un salon texte, tout le monde lit les réponses des autres et le tri tourne au chaos. Dans Kotbo, le module Recrutement (gratuit avec 1 formulaire actif, illimité dans l’offre Plus) remplace le bricolage par un circuit clair',
          items: [
            { title: 'Panneau OPEN / CLOSED automatique', body: 'Un message dans ton salon de recrutement affiche les postes ouverts et un bouton Postuler. Quand un quota de candidatures en attente ou de recrues est atteint, le poste passe tout seul en CLOSED' },
            { title: 'Connexion Discord exigée', body: 'Le formulaire vérifie le compte Discord du candidat à l’envoi (ou récupère les réponses d’un Google Form via un script Apps Script généré dans le dashboard) : fini les pseudos mal recopiés' },
            { title: 'Tri rapide au clavier et notes internes', body: 'Dans la page Recrutement, navigue entre les dossiers avec J et K, filtre par statut et laisse des notes privées visibles du staff uniquement' },
            { title: 'Ticket d’entretien et période d’essai', body: 'Un clic ouvre un ticket d’entretien sur Discord. Si l’oral est refusé, Kotbo applique un délai d’attente d’un mois avant de recandidater ; s’il est validé, la recrue reçoit le rôle de la hiérarchie visée et démarre une période d’essai de 14 jours avec tuteur (module Tutorat en offre Plus)' },
          ],
          links: [
            { href: '/blog/recrutement-staff-discord', label: 'Guide complet pour configurer ton recrutement staff' },
            { href: '/blog/roles-staff-discord-liste', label: 'Préparer les grades et droits avant d’intégrer une recrue' },
          ],
        },
      ],
      faq: [
        {
          q: 'Quel âge faut-il pour devenir modérateur sur Discord ?',
          a: 'Discord fixe l’âge minimum de la plateforme à 13 ans dans la plupart des pays, mais les serveurs communautaires demandent souvent 16 ou 18 ans minimum pour gérer les conflits, les contenus sensibles et les horaires tardifs',
        },
        {
          q: 'Comment devenir modérateur Discord sans expérience ?',
          a: 'Commence sur un serveur que tu connais déjà bien en tant que membre actif, fiable et calme. Beaucoup de fondateurs préfèrent former un habitué honnête et présent plutôt qu’un inconnu qui collectionne les grades sur dix serveurs',
        },
        {
          q: 'Faut-il demander aux admins en MP pour devenir modérateur ?',
          a: 'Non. Réclamer le rôle en MP ou relancer sans cesse après avoir postulé fait partie des premiers motifs de refus. Attends l’ouverture officielle et utilise le formulaire prévu par le serveur',
        },
        {
          q: 'Que vérifie un fondateur lors de l’entretien oral de modération ?',
          a: 'Il vérifie que tu es bien l’auteur de ta candidature écrite, que tu sais écouter sans couper la parole, et comment tu réagis à une question imprévue ou un désaccord sur un cas concret',
        },
        {
          q: 'Combien de temps dure une période d’essai de modérateur Discord ?',
          a: 'Elle dure généralement deux semaines (14 jours dans le suivi de tutorat de Kotbo), le temps de vérifier l’assiduité, le ton dans les tickets et l’application du barème avec un tuteur',
        },
      ],
    },
    en: {
      title: 'How to Become a Discord Moderator: What Owners Check',
      h1: 'How to become a Discord moderator: what server owners check before hiring',
      description:
        'How to become a Discord moderator and stand out: what founders look for in your chat history, scenario answers, red flags and structured hiring with Kotbo.',
      lead: 'Many applicants think becoming a Discord moderator means DMing an admin or listing five servers where they held a title. In reality, experienced server owners reject those pitches in ten seconds and look for calm chat history, steady presence and sound judgment on grey-area cases',
      tldr: 'To become a Discord moderator, be helpful and steady before applications open, avoid annoying mini-modding, and write specific answers to scenario questions instead of vague promises. For server owners, Kotbo organizes applications with an auto-updating OPEN/CLOSED panel, a Discord-verified form (1 recruitment form free) and a mentored trial period',
      sections: [
        {
          h2: 'What owners check before reading forms',
          body: 'When applications open, founders rarely discover their best candidates in the form itself: they usually spotted them weeks earlier in public channels',
          points: [
            'Your server message history: calm tone under pressure, helping newcomers find the right channel, and no petty arguments',
            'Helpful without mini-modding: pointing someone to #rules kindly builds trust, while barking orders at members before you have a badge puts everyone off',
            'Realistic time-zone coverage: clear evenings or weekend hours beat a vague claim of being online 24/7',
            'Willingness to ask teammates before making a big call instead of guessing alone',
          ],
        },
        {
          h2: 'Green flags vs instant rejections',
          body: 'Whether you are preparing an application or reviewing incoming forms as a server owner, these five areas separate strong moderators from bad hires',
          table: {
            caption: 'What owners compare when screening Discord mod applicants',
            headers: ['Area', 'What reassures a founder', 'Common red flag'],
            rows: [
              ['Motivation', 'Wants to keep a specific community they already enjoy healthy', '“I just want power / the badge / to ban rulebreakers”'],
              ['Past experience', 'Server names, rough size and concrete daily tasks you handled', 'Unverifiable claim of “Admin on 12 servers with 50k members”'],
              ['Heated chat scenario', 'Slow the argument down, check history, apply the written ladder', '“Mute everyone involved for 7 days right away”'],
              ['Friend breaking a rule', 'Hand the case to another mod so there is zero bias', '“Warn them in DMs to delete it before anyone notices”'],
              ['Availability', 'Specific daily or weekly windows matched to your time zone', '“Available anytime” while juggling school or full-time work'],
            ],
          },
          links: [
            { href: '/en/blog/discord-moderator-handbook', label: 'See the rules and tone expected in a moderator handbook' },
          ],
        },
        {
          h2: 'How to answer scenario questions',
          body: 'Strong staff applications ask two or three short scenarios: a regular starting drama, a sudden raid or a voice-channel argument. Structure every answer around three moves',
          steps: [
            { title: 'Contain the disruption calmly', body: 'State how you stop the immediate damage (delete rule-breaking messages, turn on slowmode, lock channels during a raid) without escalating the argument' },
            { title: 'Check context and prior record', body: 'Show that you inspect the member’s warning history and staff notes before choosing a sanction instead of reacting blindly' },
            { title: 'Apply the handbook and log it', body: 'Pick the matching tier, record a clear reason with proof, and ask a senior mod when a case is borderline' },
          ],
        },
        {
          h2: 'Applying properly without annoying staff',
          body: 'Well-run servers avoid open “DM me for mod” recruiting because messages get buried and cliques form fast. Watch the server’s announcement channel for the official application link or button',
          points: [
            'Check every requirement before submitting, including minimum age, server tenure or voice-interview mic rules',
            'Write tailored answers specific to that server’s culture instead of pasting a generic bio',
            'Never DM admins asking if they read your application yet; nagging almost guarantees a rejection',
          ],
        },
        {
          h2: 'For server owners: screening cleanly in Kotbo',
          body: 'Collecting applications inside a public or private Discord channel leaves answers messy and visible to competitors. Kotbo’s Recruitment module (1 active form included free, unlimited with Plus) gives owners a structured pipeline',
          items: [
            { title: 'Self-updating OPEN / CLOSED panel', body: 'Post a Discord recruitment embed with an Apply button per role. Once pending apps or hires hit your cap, Kotbo flips the role to CLOSED automatically' },
            { title: 'Verified Discord identity', body: 'Applicants sign in with Discord to submit (or connect an existing Google Form with Kotbo’s Apps Script snippet), so usernames and IDs are never mistyped' },
            { title: 'Keyboard triage and staff notes', body: 'Step through submissions with J and K on the dashboard Recruitment page, filter by status and leave private notes only staff see' },
            { title: 'Interview tickets and 14-day trial', body: 'Open a dedicated interview ticket in one click. Failed interviews trigger a one-month reapply cooldown by DM; passed hires receive their hierarchy role and enter a 14-day mentored trial (Tutoring in Plus)' },
          ],
          links: [
            { href: '/en/blog/how-to-recruit-discord-moderators', label: 'Full guide to setting up Discord mod recruitment' },
            { href: '/en/blog/discord-staff-roles-list', label: 'Set up your staff ranks and permissions before hiring' },
          ],
        },
      ],
      faq: [
        {
          q: 'How old do you have to be to become a Discord moderator?',
          a: 'Discord requires users to be at least 13 in most regions, yet most active community servers set their staff minimum at 16 or 18 to handle late hours, conflict and sensitive reports',
        },
        {
          q: 'Can you become a Discord moderator with no prior experience?',
          a: 'Yes. Many server owners prefer promoting a steady, helpful regular from their own community over hiring a stranger with a long list of unverified admin roles',
        },
        {
          q: 'Should I DM a server owner to ask to be a moderator?',
          a: 'No. Cold-DMing owners or pinging admins to check on a submitted application is one of the fastest ways to get turned down. Wait for an open recruitment post and apply through the official form',
        },
        {
          q: 'What do server owners look for in a voice mod interview?',
          a: 'They check that your written answers match how you actually communicate, whether you stay respectful when challenged on a scenario, and how well you fit the existing team',
        },
        {
          q: 'How long is a typical Discord moderator trial period?',
          a: 'Most servers run a two-week trial (14 days in Kotbo’s Tutoring workflow) paired with a mentor to verify attendance, ticket tone and consistent use of the punishment chart',
        },
      ],
    },
  },
};
