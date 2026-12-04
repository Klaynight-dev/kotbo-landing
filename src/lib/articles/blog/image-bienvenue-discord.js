/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'image-bienvenue-discord', en: 'discord-welcome-image' },
  date: '2027-01-30',
  author: 'Kotbo',
  modules: ['welcome_goodbye'],
  series: 'community',
  text: {
    fr: {
      title: 'Image de bienvenue Discord lisible et rapide',
      h1: 'Image de bienvenue Discord : réussir sa carte d’arrivée sans noyer le salon',
      description:
        'Configurer une image de bienvenue Discord lisible : format 800×300, contraste avec le fond, message unique, fil d’accueil et tests A/B avec Kotbo (gratuit).',
      lead: 'Une carte de bienvenue personnalisée donne tout de suite une identité à ton salon d’arrivée, à condition que le pseudo reste lisible et que les cartes ne transforment pas le chat général en mur d’images. Discord n’envoie aucune image à l’arrivée sans bot. Voici comment configurer une carte nette avec Kotbo et vérifier si elle garde vraiment tes nouveaux membres',
      tldr: 'Discord n’envoie que des phrases texte aléatoires sans image. Le module Accueil & départ de Kotbo (gratuit) génère une carte PNG 800×300 avec l’avatar, le pseudo et le numéro d’arrivée dans le même message que ton texte, accepte une image de fond HTTPS jusqu’à 8 Mo et propose des tests A/B pour mesurer son effet sur la rétention',
      sections: [
        {
          h2: 'Ce que Discord envoie sans bot',
          body: 'Dans Paramètres du serveur, Vue d’ensemble, tu peux choisir un salon des messages système pour annoncer chaque arrivée. Discord choisit une phrase fixe au hasard, sans avatar agrandi, sans bannière et sans texte modifiable. L’Onboarding natif, lui, trie les salons et pose des questions en privé, mais ne poste jamais d’image ni de message dans un salon',
          points: [
            'Aucune carte graphique ni bannière personnalisable en natif',
            'Impossible de changer les couleurs ou d’afficher le numéro d’arrivée ({memberCount})',
            'Aucune image de remerciement automatique quand un membre booste le serveur',
          ],
          links: [
            { href: '/blog/onboarding-discord', label: 'Combiner Onboarding Discord et accueil Kotbo sans doublon' },
          ],
        },
        {
          h2: 'Activer la carte 800×300 sur Kotbo',
          body: 'Sur dash.kotbo.fr, page Bienvenue et départs, onglet Accueil, l’image de bienvenue fait partie du module gratuit Accueil & départ. L’aperçu Discord du dashboard se met à jour en direct pendant que tu écris ton texte',
          steps: [
            {
              title: 'Active l’accueil et choisis le salon',
              body: 'Sélectionne un salon dédié comme #bienvenue ou #arrivées plutôt que #général pour ne pas couper les discussions en cours',
            },
            {
              title: 'Rédige un texte court avec variables',
              body: 'Mélange {user} pour notifier l’arrivant et {memberCount} si tu veux afficher le compteur, sans répéter les mêmes infos déjà dessinées sur l’image',
            },
            {
              title: 'Coche l’image de bienvenue',
              body: 'Kotbo génère un PNG de 800×300 pixels portant l’avatar circulaire, le titre BIENVENUE !, le pseudo en vert vif et le rang d’arrivée sur le serveur',
            },
            {
              title: 'Ajoute un fond HTTPS si tu veux',
              body: 'Laisse le dégradé sombre par défaut ou colle l’URL HTTPS d’un visuel maison (PNG, JPEG, WebP ou GIF jusqu’à 8 Mo, AVIF et SVG refusés). Le même réglage existe dans l’onglet Boosts pour la carte MERCI !',
            },
          ],
          links: [
            { href: '/blog/message-bienvenue-discord', label: 'Voir toutes les variables et réglages d’accueil Kotbo' },
          ],
        },
        {
          h2: 'Garder le texte lisible sur le fond',
          body: 'Une image de bienvenue devient illisible dès qu’on colle une bannière chargée derrière du texte centré. Kotbo applique automatiquement un voile à 50 % d’opacité sur l’image de fond, mais quelques règles visuelles gardent la carte nette sur téléphone comme sur PC',
          table: {
            caption: 'Repères de conception pour la carte de bienvenue Kotbo (800×300)',
            headers: ['Élément', 'Rendu dans Kotbo', 'Bonne pratique'],
            rows: [
              ['Format de sortie', '800×300 px (ratio 8:3), recadré pour couvrir', 'Prépare un fond horizontal proche du 8:3 pour éviter les coupes'],
              ['Zone centrale haute', 'Avatar rond centré à 85 px du haut', 'Évite de placer un logo ou du texte au centre de ton fond'],
              ['Textes superposés', 'Titre blanc, pseudo vert (#57f287), sous-titre gris clair', 'Privilégie un fond sombre ou peu contrasté plutôt que du blanc pur'],
              ['Poids du fichier source', 'Plafonné à 8 Mo, délai réseau de 5 secondes', 'Compresse ton fond en WebP ou PNG léger (< 500 Ko) pour éviter tout retard'],
            ],
          },
        },
        {
          h2: 'Éviter d’encombrer le salon d’accueil',
          body: 'Sur un petit serveur, cinq arrivées par jour animent le salon. Sur un serveur qui reçoit cinquante membres par heure après une vidéo ou un événement, les images empilées noient les messages humains et ralentissent la lecture sur mobile',
          items: [
            {
              title: 'Un seul message, texte et image réunis',
              body: 'Kotbo joint la carte PNG directement au message de bienvenue au lieu d’envoyer deux messages séparés, ce qui divise par deux le défilement vertical',
            },
            {
              title: 'Un salon dédié, jamais #général',
              body: 'Sépare toujours #arrivées de #général. Si un membre arrive pendant un débat, la bannière ne casse pas la conversation',
            },
            {
              title: 'Le fil d’accueil en complément ou à la place',
              body: 'Si tu veux guider sans bruit public, l’onglet Fil d’accueil ouvre un fil public ou privé au nom du membre et peut supprimer automatiquement les fils inactifs après un délai choisi (1 à 720 heures)',
            },
          ],
        },
        {
          h2: 'Vérifier si la carte aide la rétention',
          body: 'Une belle bannière flatte l’admin, mais aide-t-elle vraiment les nouveaux à rester ? L’onglet Tests A/B du module Accueil & départ de Kotbo mesure la réponse sur ton vrai trafic au lieu de deviner',
          points: [
            'Crée deux variantes : par exemple contrôle avec texte seul vs variante B avec l’image de bienvenue activée',
            'Répartis les nouveaux arrivants au hasard (50 / 50) sur le critère principal de ton choix : présence à J+1, J+7, J+30 ou premier message envoyé dans les 7 jours',
            'Quand l’écart devient clair dans le tableau de résultats, applique la variante gagnante à tout le serveur en un clic',
          ],
          links: [
            { href: '/blog/garder-ses-membres-discord', label: 'Méthode complète pour mesurer et améliorer la rétention' },
          ],
        },
      ],
      faq: [
        {
          q: 'Quelle taille doit faire une image de fond de bienvenue sur Kotbo ?',
          a: 'La carte générée par Kotbo mesure 800×300 pixels. Utilise une image horizontale proche du ratio 8:3 (par exemple 1600×600 ou 800×300) pour éviter que le recadrage automatique coupe les bords',
        },
        {
          q: 'Quels formats d’image et poids maximum sont acceptés ?',
          a: 'Kotbo accepte les URL HTTPS en PNG, JPEG, WebP ou GIF jusqu’à 8 Mo (AVIF et SVG sont refusés). Garde un fichier léger sous 500 Ko pour que l’envoi reste instantané',
        },
        {
          q: 'L’image de bienvenue est-elle gratuite sur Kotbo ?',
          a: 'Oui. Le module Accueil & départ, la carte de bienvenue, la carte de boost, le fil d’accueil et les tests A/B font partie de l’offre gratuite',
        },
        {
          q: 'Pourquoi le texte de la carte ou l’avatar n’apparaît pas sur un fond blanc ?',
          a: 'Le titre « BIENVENUE ! » est dessiné en blanc avec un voile à 50 % sur le fond. Si ton image de départ est très claire, assombris-la légèrement avant de l’héberger pour garder un bon contraste',
        },
        {
          q: 'Peut-on aussi afficher une image quand quelqu’un booste le serveur ?',
          a: 'Oui. L’onglet Boosts utilise le même générateur de carte 800×300 avec le titre « MERCI ! » et une URL de fond personnalisée séparée',
        },
      ],
    },
    en: {
      title: 'Discord Welcome Image: Readable Cards Without Lag',
      h1: 'Discord welcome image: design readable arrival cards without flooding chat',
      description:
        'Create a readable Discord welcome image for free: 800×300 card sizing, background contrast, single-message delivery, welcome threads and A/B tests in Kotbo.',
      lead: 'A custom welcome card gives newcomers an immediate visual cue that your server is active, as long as the text stays readable and the images do not bury real conversations. Discord never sends welcome images on its own. Here is how to build a clean welcome banner with Kotbo and test whether it actually improves retention',
      tldr: 'Discord only posts fixed text-only system lines on join. Kotbo’s free Welcome & goodbye module draws an 800×300 PNG card with avatar, username and member number inside a single welcome message, accepts custom HTTPS backgrounds up to 8 MB and includes A/B testing to measure retention impact',
      sections: [
        {
          h2: 'What Discord sends without a bot',
          body: 'Under Server Settings > Overview, picking a System Messages Channel makes Discord drop a random prewritten line when someone joins. You cannot change the wording, add a banner or show an enlarged avatar. Native Discord Onboarding organizes channels and roles quietly on arrival, yet never posts a welcome card in chat',
          points: [
            'No custom graphic banner or avatar card built into Discord',
            'No way to display a custom welcome line with {memberCount} in the image',
            'No automatic thank-you card when a member boosts the server',
          ],
          links: [
            { href: '/en/blog/discord-onboarding', label: 'Pair native Discord Onboarding with Kotbo welcome flows' },
          ],
        },
        {
          h2: 'Enabling the 800×300 card in Kotbo',
          body: 'On dash.kotbo.fr under Welcome & goodbyes, the welcome image is included in Kotbo’s free tier. A live Discord preview updates while you edit your text and background URL',
          steps: [
            {
              title: 'Enable welcome messages in a dedicated channel',
              body: 'Route arrivals to #welcome or #arrivals rather than #general so join cards never interrupt live conversations',
            },
            {
              title: 'Keep the message text concise',
              body: 'Include {user} to ping the newcomer and point them to one first action, without repeating details already printed on the card',
            },
            {
              title: 'Turn on the welcome image',
              body: 'Kotbo renders an 800×300 PNG banner with the member’s circular avatar, title, uppercase username and server member count',
            },
            {
              title: 'Add an optional HTTPS background',
              body: 'Keep the clean dark gradient or paste an HTTPS background image (PNG, JPEG, WebP or GIF up to 8 MB; AVIF and SVG are rejected). Boost thank-you cards support a separate background URL too',
            },
          ],
          links: [
            { href: '/en/blog/discord-welcome-message', label: 'See all welcome variables, autoroles and goodbye options' },
          ],
        },
        {
          h2: 'Keeping centered text readable',
          body: 'Most welcome banners fail when admins paste busy artwork behind centered white text. Kotbo paints your custom background at 50% opacity over a dark slate gradient, and following a few sizing rules keeps every name sharp on mobile and desktop',
          table: {
            caption: 'Design specs for Kotbo’s 800×300 welcome card',
            headers: ['Layer', 'How Kotbo draws it', 'Recommended prep'],
            rows: [
              ['Canvas size', '800×300 px (8:3 ratio), cover-cropped', 'Prepare a wide image near 8:3 so edges do not clip awkwardly'],
              ['Upper center', 'Circular avatar centered 85 px from top', 'Leave logos and bright focal points off the middle of your background'],
              ['Text colors', 'White heading, bright green name (#57f287), light grey count', 'Use darker or low-contrast artwork rather than bright white skies'],
              ['Source file size', '8 MB cap, 5-second fetch timeout', 'Compress backgrounds under 500 KB as WebP or PNG so arrival posts stay fast'],
            ],
          },
        },
        {
          h2: 'Preventing welcome channel spam',
          body: 'Five join cards a day feel lively. Fifty cards an hour during a raid or creator shout-out make the channel unreadable on phones and hide actual greetings from regulars',
          items: [
            {
              title: 'One message for text and image',
              body: 'Kotbo attaches the PNG card directly to your welcome message instead of splitting text and image into two separate posts',
            },
            {
              title: 'Never mix join cards into general chat',
              body: 'Keep #welcome dedicated to arrivals so human moderators and members can still greet newcomers without scrolling past ten banners',
            },
            {
              title: 'Welcome threads for quiet onboarding',
              body: 'If public cards feel too noisy, Kotbo’s Welcome thread tab opens a public or private thread per member with an optional button menu and auto-deletes inactive threads after 1 to 720 hours',
            },
          ],
        },
        {
          h2: 'Testing whether the image keeps members',
          body: 'Instead of guessing whether a welcome image helps or hurts your community, Kotbo’s A/B tests tab measures real member behavior',
          points: [
            'Set up two variants: text-only control versus welcome image enabled (or two different messages)',
            'Split arrivals randomly and track retention at day 1, day 7, day 30 or first-week chat activation (D7)',
            'Once a variant pulls ahead clearly, ship the winner to 100% of arrivals with one click',
          ],
          links: [
            { href: '/en/blog/discord-member-retention', label: 'How to measure and improve Discord member retention' },
          ],
        },
      ],
      faq: [
        {
          q: 'What is the best size for a Discord welcome image in Kotbo?',
          a: 'Kotbo renders welcome cards at 800×300 pixels. Using a wide 8:3 image such as 800×300 or 1600×600 avoids unexpected cropping',
        },
        {
          q: 'Which image formats and file sizes work for backgrounds?',
          a: 'Kotbo accepts HTTPS URLs pointing to PNG, JPEG, WebP or GIF files up to 8 MB (AVIF and SVG are blocked). Keeping the file under 500 KB keeps delivery snappy',
        },
        {
          q: 'Are welcome images free in Kotbo?',
          a: 'Yes. Welcome messages, welcome cards, boost cards, welcome threads and A/B retention tests are all included in Kotbo’s free tier',
        },
        {
          q: 'Why is the text hard to read on my custom background?',
          a: 'Because Kotbo draws the heading in white over a 50% opacity background overlay, very bright white backgrounds reduce contrast. Darken the image slightly before uploading it',
        },
        {
          q: 'Can Kotbo also generate a card for server boosts?',
          a: 'Yes. The Boosts tab uses the same 800×300 card generator with its own message text and optional background image URL',
        },
      ],
    },
  },
};
