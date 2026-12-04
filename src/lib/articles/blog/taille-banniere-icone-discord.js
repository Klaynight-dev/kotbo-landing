/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'taille-banniere-icone-discord', en: 'discord-banner-and-icon-size' },
  date: '2027-02-04',
  author: 'Kotbo',
  modules: ['settings'],
  series: 'discord',
  text: {
    fr: {
      title: 'Taille bannière Discord, icône, rôle, emoji et sticker',
      h1: 'Tailles officielles des images Discord : icône, bannière, rôle, emoji et sticker',
      description:
        'Dimensions Discord : icône serveur 512×512, bannière 960×540, bannière d’invitation 1920×1080, icône de rôle 64×64, emoji 128×128 et sticker 320×320.',
      lead: 'Une bannière rognée par le nom du serveur ou un emoji flou viennent presque toujours d’un mauvais ratio ou d’un fichier trop lourd. Voici les dimensions exactes demandées par Discord pour chaque élément visuel du serveur, les formats acceptés, les poids limites et les niveaux de boost requis',
      tldr: 'Sur Discord, l’icône de serveur fait au moins 512×512 px (1:1), la bannière de serveur au moins 960×540 px (16:9, niveau 2), la bannière d’invitation 1920×1080 px (niveau 1), les icônes de rôle 64×64 px (256 Ko, niveau 2), les emojis 128×128 px (256 Ko) et les stickers 320×320 px (512 Ko)',
      sections: [
        {
          h2: 'Tableau des dimensions Discord',
          body: 'Toutes les dimensions ci-dessous suivent les recommandations officielles du support Discord. Respecter le ratio compte autant que la taille en pixels pour éviter tout recadrage brutal',
          table: {
            caption: 'Dimensions, formats et niveaux de boost pour les images Discord',
            headers: ['Élément Discord', 'Taille recommandée', 'Ratio', 'Poids max & formats', 'Boost requis'],
            rows: [
              ['Icône du serveur', '512 × 512 px min', '1:1', 'PNG, JPG ou GIF', 'Aucun (GIF dès niveau 1)'],
              ['Bannière du serveur', '960 × 540 px min (1920 × 1080 ok)', '16:9', 'PNG, JPG ou GIF', 'Niveau 2 (GIF au niveau 3)'],
              ['Bannière d’invitation', '1920 × 1080 px', '16:9', 'PNG ou JPG (pas de GIF)', 'Niveau 1'],
              ['Icône de rôle', '64 × 64 px', '1:1', '256 Ko max · PNG, JPG, GIF', 'Niveau 2'],
              ['Emoji personnalisé', '128 × 128 px conseillé', '1:1', '256 Ko max · PNG, JPG, GIF, WEBP', 'Aucun'],
              ['Sticker personnalisé', '320 × 320 px exact', '1:1', '512 Ko max (256 Ko Lottie) · PNG, APNG, Lottie', 'Aucun'],
            ],
          },
        },
        {
          h2: 'Icône, bannière et invitation',
          body: 'Les trois images principales du serveur ont chacune une zone masquée par l’interface Discord. Garde tes logos et textes importants hors de ces zones',
          items: [
            { title: 'Icône du serveur (512 × 512 px)', body: 'Importée au format carré, puis découpée en cercle dans la barre latérale. Centre ton symbole avec une marge de sécurité de 15 % tout autour' },
            { title: 'Bannière du serveur (960 × 540 px)', body: 'Affichée en haut de la liste des salons au format 16:9. Discord recommande de laisser les 48 pixels du haut assez sobres, car le nom du serveur se superpose dessus' },
            { title: 'Bannière d’invitation (1920 × 1080 px)', body: 'Sert d’arrière-plan sur les liens d’invitation web. La carte d’invitation se place pile au centre : garde le sujet principal sur les bords ou opte pour une image d’ambiance' },
          ],
        },
        {
          h2: 'Icônes de rôle, emojis et stickers',
          body: 'Pour les petits visuels de chat, la taille réelle d’affichage est beaucoup plus petite que le fichier envoyé. Un fichier trop chargé devient vite illisible',
          points: [
            'Icône de rôle (64 × 64 px, max 256 Ko) : affichée en tout petit à côté du pseudo dans la liste des membres et les messages. Privilégie une silhouette nette sans texte',
            'Emoji personnalisé (128 × 128 px conseillé, max 256 Ko) : réduit entre 22 et 32 px dans le chat. Un contour épais et deux couleurs fortes passent bien mieux qu’une illustration fine',
            'Sticker (320 × 320 px exact, max 512 Ko) : affiché à 160 × 160 dp dans le chat en PNG statique ou APNG animé. Les fichiers Lottie JSON sont plafonnés à 256 Ko',
          ],
        },
        {
          h2: 'Préparer ses images sans flou',
          body: 'Discord recompresse tout fichier envoyé, surtout les PNG lourds et les GIF animés. Quelques réglages d’export évitent la perte de netteté',
          steps: [
            { title: 'Exporte au bon multiple exact', body: 'Travaille directement en 512 × 512, 1920 × 1080 ou 320 × 320 plutôt que de laisser Discord redimensionner une image géante' },
            { title: 'Allège avant d’importer', body: 'Compresse tes PNG et APNG sous les 256 Ko ou 512 Ko demandés pour que Discord n’ait pas à réduire la qualité à ta place' },
            { title: 'Teste en thème clair et sombre', body: 'Un emoji noir sur fond transparent disparaît en thème sombre Discord ; ajoute un léger contour ou un fond doux pour rester lisible partout' },
          ],
        },
        {
          h2: 'Visuels utilisés par Kotbo',
          body: 'Au-delà des réglages natifs de Discord, tes visuels servent aussi dans les messages automatisés et les pages publiques du serveur',
          items: [
            { title: 'Bannière et miniature d’embed', body: 'Sur la page Messages enrichis (Créateur d’embeds) du dashboard ou l’outil en ligne, ajoute une miniature carrée en haut à droite et une grande image 16:9 en bas de tes annonces' },
            { title: 'Cartes de bienvenue et boost', body: 'Dans Bienvenue et départs, Kotbo génère les cartes visuelles d’arrivée et de remerciement de boost avec l’avatar du membre' },
            { title: 'Site communautaire', body: 'Avec l’offre Plus, le module Site communautaire (en bêta) reprend l’identité du serveur sur une page publique dotée d’une carte de partage sociale générée' },
          ],
          links: [
            { href: '/outils/embed-discord', label: 'Prévisualiser un embed Discord avec image en direct' },
            { href: '/blog/creer-site-serveur-discord', label: 'Créer le site web de ton serveur Discord' },
            { href: '/blog/creer-embed-discord', label: 'Construire des embeds Discord sans coder' },
          ],
        },
      ],
      faq: [
        {
          q: 'Quelle est la taille d’une bannière de serveur Discord ?',
          a: 'La taille minimale recommandée par Discord est 960 × 540 px au format 16:9. Une image en 1920 × 1080 px garde le même ratio et s’affiche nettement sur grand écran',
        },
        {
          q: 'Quelle taille pour une icône de serveur Discord ?',
          a: 'Au moins 512 × 512 px en format carré (1:1). Comme Discord l’affiche en cercle, garde les éléments importants loin des coins',
        },
        {
          q: 'Quelle est la taille d’une bannière d’invitation Discord ?',
          a: '1920 × 1080 px au format JPG ou PNG, sans animation GIF. Elle se débloque dès le niveau 1 de boost du serveur',
        },
        {
          q: 'Quel poids maximum pour un emoji ou une icône de rôle Discord ?',
          a: '256 Ko maximum pour un emoji personnalisé (128 × 128 px conseillé) comme pour une icône de rôle (64 × 64 px). Les stickers montent à 512 Ko en 320 × 320 px',
        },
        {
          q: 'Quel niveau de boost faut-il pour les icônes de rôle et bannières ?',
          a: 'Le niveau 1 donne l’icône animée et la bannière d’invitation, le niveau 2 ouvre la bannière de serveur statique et les icônes de rôle, et le niveau 3 active la bannière de serveur animée en GIF',
        },
      ],
    },
    en: {
      title: 'Discord Server Icon, Banner, Role & Emoji Sizes',
      h1: 'Discord image sizes: exact dimensions for icons, banners, roles, emojis and stickers',
      description:
        'Verified Discord image sizes: server icon 512×512, banner 960×540, invite splash 1920×1080, role icon 64×64, emoji 128×128 and sticker 320×320.',
      lead: 'A cropped server banner or blurry custom emoji almost always comes down to a mismatched aspect ratio or a file hitting Discord’s size cap. Here are Discord’s verified pixel dimensions, file limits, supported formats and boost tiers for every server graphic',
      tldr: 'Discord expects at least 512×512 px (1:1) for server icons, 960×540 px (16:9, Boost Level 2) for server banners, 1920×1080 px (Boost Level 1) for invite backgrounds, 64×64 px (256 KB, Level 2) for role icons, 128×128 px (256 KB) for emojis and 320×320 px (512 KB) for stickers',
      sections: [
        {
          h2: 'All Discord asset sizes at a glance',
          body: 'These dimensions come from Discord’s official asset guidelines. Matching the aspect ratio matters as much as total pixel count if you want clean edges after upload',
          table: {
            caption: 'Official Discord server image dimensions, file limits and boost tiers',
            headers: ['Asset', 'Recommended size', 'Ratio', 'Max file & formats', 'Boost tier'],
            rows: [
              ['Server icon', '512 × 512 px min', '1:1', 'PNG, JPG or GIF', 'None (GIF at Level 1)'],
              ['Server banner', '960 × 540 px min (1920 × 1080 fits)', '16:9', 'PNG, JPG or GIF', 'Level 2 (GIF at Level 3)'],
              ['Invite splash', '1920 × 1080 px', '16:9', 'PNG or JPG (no GIF)', 'Level 1'],
              ['Role icon', '64 × 64 px', '1:1', '256 KB max · PNG, JPG, GIF', 'Level 2'],
              ['Custom emoji', '128 × 128 px recommended', '1:1', '256 KB max · PNG, JPG, GIF, WEBP', 'None'],
              ['Custom sticker', '320 × 320 px exact', '1:1', '512 KB max (256 KB Lottie) · PNG, APNG, Lottie', 'None'],
            ],
          },
        },
        {
          h2: 'Icon, banner and invite splash zones',
          body: 'Each main server graphic has part of the canvas covered by Discord’s UI. Keep logos and text clear of those spots before exporting',
          items: [
            { title: 'Server icon (512 × 512 px)', body: 'Uploaded as a square and cropped into a circle in the server sidebar. Leave roughly 15% breathing room around your mark so nothing clips at the corners' },
            { title: 'Server banner (960 × 540 px)', body: 'Sits at the top of the channel list in 16:9. Keep the top 48 pixels free of text or detail because your server name sits right over that band' },
            { title: 'Invite background (1920 × 1080 px)', body: 'Shown behind desktop web invite pages. The invite card covers the dead center of the image, so place key artwork toward the edges or keep it atmospheric' },
          ],
        },
        {
          h2: 'Role icons, emojis and stickers',
          body: 'Small chat assets render far smaller than the uploaded canvas. Overly detailed artwork turns muddy fast once scaled down',
          points: [
            'Role icon (64 × 64 px, max 256 KB): appears tiny beside nicknames in chat and the member list. Simple bold silhouettes read best',
            'Custom emoji (128 × 128 px recommended, max 256 KB): scales down to roughly 22–32 px in chat. Thick strokes and high contrast beat fine lines',
            'Sticker (320 × 320 px exact, max 512 KB): renders at 160 × 160 dp in chat using static PNG or animated APNG. Lottie JSON stickers are capped at 256 KB',
          ],
        },
        {
          h2: 'Export tips to avoid blurry uploads',
          body: 'Discord re-encodes oversized files on upload, which hits sharp icons and animated graphics hardest. Three checks keep uploads crisp',
          steps: [
            { title: 'Export at the target size', body: 'Save directly at 512 × 512, 1920 × 1080 or 320 × 320 instead of uploading a huge 4K file and letting Discord shrink it' },
            { title: 'Stay under the KB cap yourself', body: 'Compress PNG and APNG assets below 256 KB or 512 KB beforehand so you control color depth instead of hitting an automatic downscale' },
            { title: 'Preview on both dark and light UI', body: 'Black line art on a transparent background vanishes in Discord’s dark theme. Add a subtle outline or backing shape so icons stay clear everywhere' },
          ],
        },
        {
          h2: 'Where Kotbo uses your server artwork',
          body: 'Your server graphics also show up in automated messages and public pages once your server setup is in place',
          items: [
            { title: 'Embed thumbnails and images', body: 'In Kotbo’s Rich messages (Embed builder) page or free preview tool, pair a square thumbnail in the corner with a 16:9 image at the bottom of announcement embeds' },
            { title: 'Welcome and boost cards', body: 'Under Welcome & goodbye, Kotbo draws arrival and boost thank-you cards featuring each member’s avatar' },
            { title: 'Community website', body: 'On the Plus plan, Kotbo’s Community site (in beta) builds a public web home for your server with generated social share cards' },
          ],
          links: [
            { href: '/en/tools/discord-embed-builder', label: 'Test embed images in our Discord Embed Builder' },
            { href: '/en/blog/website-for-discord-server', label: 'Build a public website for your Discord server' },
            { href: '/en/blog/discord-embed-builder', label: 'Create Discord embeds without coding' },
          ],
        },
      ],
      faq: [
        {
          q: 'What is the Discord server banner size?',
          a: 'Discord recommends at least 960 × 540 px at a 16:9 ratio. Uploading 1920 × 1080 px keeps the same 16:9 framing while staying sharp on high-resolution screens',
        },
        {
          q: 'What size should a Discord server icon be?',
          a: 'At least 512 × 512 px in a 1:1 square. Discord masks it into a circle, so keep logos centered away from the outer corners',
        },
        {
          q: 'What are the Discord invite splash dimensions?',
          a: '1920 × 1080 px in JPG or PNG format (animated GIFs are not supported). Invite backgrounds become available at Server Boost Level 1',
        },
        {
          q: 'What is the file size limit for Discord emojis and role icons?',
          a: '256 KB maximum for both custom emojis (128 × 128 px recommended) and role icons (64 × 64 px). Custom stickers allow up to 512 KB at 320 × 320 px',
        },
        {
          q: 'Which Boost level is needed for Discord banners and role icons?',
          a: 'Level 1 adds animated server icons and invite backgrounds, Level 2 adds static server banners and role icons, and Level 3 adds animated GIF server banners',
        },
      ],
    },
  },
};
