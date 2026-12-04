/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'filtrer-images-nsfw-discord', en: 'discord-nsfw-filter' },
  date: '2027-03-14',
  author: 'Kotbo',
  modules: ['automod'],
  series: 'security',
  text: {
    fr: {
      title: 'Filtrer les images NSFW sur Discord : filtres et bot',
      h1: 'Filtrer les images NSFW et contenus choquants sur Discord',
      description:
        'Filtrer les contenus sexuels et images choquantes sur Discord : filtre de média explicite, salons NSFW, AutoMod et listes d’images Kotbo.',
      lead: 'Une seule image pornographique ou choquante postée dans #général suffit à mettre mal à l’aise toute ta communauté et à exposer des mineurs. Discord propose un filtre de média explicite et des salons soumis à une limite d’âge, mais ces deux réglages laissent passer du texte explicite, des liens ou certaines images détournées. Voici comment combiner les protections natives de Discord avec AutoMod, les règles de fichiers et Kotbo Vision',
      tldr: 'Active d’abord le filtre de média explicite de Discord sur tous les membres dans les salons publics et réserve le contenu adulte aux salons marqués NSFW. Complète avec le preset Contenu sexuel d’AutoMod dans Kotbo, des règles par salon sur les pièces jointes, des listes d’images interdites dans Kotbo Vision et le signalement par /report',
      sections: [
        {
          h2: 'Le filtre de média explicite Discord',
          body: 'Discord analyse automatiquement les images postées dans les salons qui ne sont pas marqués NSFW. Ce réglage vit dans Paramètres du serveur, Configuration de sécurité (ou Modération), section Filtres de contenu sensible',
          table: {
            caption: 'Portée de chaque couche de filtrage sur Discord',
            headers: ['Protection', 'Ce qu’elle filtre', 'Limite principale'],
            rows: [
              ['Filtre de média explicite Discord', 'Images sexuellement explicites dans les salons non NSFW', 'Ignore les salons NSFW, laisse passer texte et liens'],
              ['Salon soumis à une limite d’âge', 'Bloque les moins de 18 ans et comptes non confirmés', 'N’empêche pas l’envoi de contenu hors charte'],
              ['AutoMod Kotbo (Contenu sexuel)', 'Mots et expressions à caractère sexuel dans le chat', 'Texte uniquement, pas d’analyse visuelle'],
              ['Kotbo Vision (listes d’images)', 'Images interdites précises, recadrages et captures', 'Compare à tes listes et au catalogue, pas d’IA NSFW'],
            ],
          },
          links: [
            { href: '/blog/verification-age-discord-admins', label: 'Comprendre la vérification d’âge Discord côté admins' },
          ],
        },
        {
          h2: 'Marquer un salon comme réservé aux 18+',
          body: 'D’après les règles de la communauté Discord, tout contenu adulte doit rester derrière un salon soumis à une limite d’âge, ou être interdit sur le serveur. Le réglage se fait depuis un ordinateur ou un navigateur',
          steps: [
            { title: 'Ouvre les paramètres du salon', body: 'Clique sur la roue crantée à côté du salon concerné, puis reste sur l’onglet Vue d’ensemble' },
            { title: 'Active Salon soumis à une limite d’âge', body: 'Enregistre le changement : Discord affiche un écran d’avertissement 18+ à l’ouverture du salon' },
            { title: 'Vérifie l’accès des comptes ados', body: 'Les comptes classés adolescents (13 à 17 ans) ou à l’âge non confirmé sont automatiquement bloqués sur ces salons' },
            { title: 'Garde les sujets sensibles en spoiler', body: 'Pour un simple spoil de série ou de jeu sans nudité, crée plutôt un salon spoiler classique au lieu de le marquer 18+' },
          ],
        },
        {
          h2: 'Filtrer le texte sexuel avec Kotbo',
          body: 'Le filtre d’images de Discord ne regarde pas le texte ni les liens. Sur dash.kotbo.fr, ouvre Sécurité, Filtres puis l’onglet Filtres de Discord pour activer la règle Insultes et contenus choquants',
          items: [
            { title: 'Catégorie Contenu sexuel', body: 'Coche Contenu sexuel (termes à caractère sexuel explicite), seule ou avec Insultes et grossièretés et Propos haineux, puis synchronise directement avec Discord' },
            { title: 'Sanction au choix', body: 'Choisis entre Bloquer le message, Bloquer et exclure temporairement (durée réglable en secondes), Alerter seulement dans les journaux ou Masquer le passage fautif' },
            { title: 'Mots bannis et liens autorisés', body: 'Ajoute jusqu’à 1 000 mots ou motifs d’URL avec le joker * dans Mots interdits, ou active Liens et invitations dans Filtres de Kotbo pour n’accepter que tes sites autorisés' },
            { title: 'Exceptions par salon ou rôle', body: 'Exclus un salon adulte, un salon de modération ou certains rôles de staff si la règle ne doit pas s’y appliquer' },
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Configurer chaque filtre AutoMod de Kotbo pas à pas' },
          ],
        },
        {
          h2: 'Couper les médias dans certains salons',
          body: 'Dans un salon d’aide, de présentation ou de discussion générale, tu n’as parfois besoin d’aucune image ni vidéo de la part des nouveaux membres. L’onglet Serveurs & fichiers de Sécurité, Filtres bloque les pièces jointes par type',
          points: [
            'Crée une règle ciblée sur un salon, un fil ou une catégorie (jusqu’à 20 règles en plus de la règle du serveur)',
            'En liste noire, bloque les groupes Images ou Vidéos là où seul le texte est attendu, sans toucher aux permissions Discord de tout le monde',
            'En liste blanche sur un salon de support, n’autorise que le groupe Documents (PDF, texte, JSON) et bloque tout autre fichier, y compris les exécutables déguisés en .png',
          ],
        },
        {
          h2: 'Bloquer les images choquantes connues',
          body: 'Certains trolls reviennent avec les mêmes images choquantes, captures ou stickers détournés. Dans Sécurité, Anti-raid, onglet Kotbo Vision, Kotbo calcule l’empreinte visuelle de chaque image postée (pièce jointe, embed, message transféré ou sticker fixe)',
          items: [
            { title: 'Listes d’images interdites', body: 'Crée jusqu’à 10 listes personnalisées sur le serveur (une liste par type d’image pour garder la détection précise) et importe jusqu’à 25 images par lot' },
            { title: 'File de vérification staff', body: 'Une copie quasi exacte est supprimée et sanctionnée tout de suite. En cas de doute (ressemblance ou capture partielle), l’image part dans ton salon de vérification avec les boutons Confirmer et Écarter' },
            { title: 'Ce que Vision ne fait pas', body: 'Kotbo Vision compare aux empreintes de tes listes et du catalogue d’arnaques : il ne remplace pas un détecteur visuel générique sur une photo inconnue' },
          ],
        },
        {
          h2: 'Signalements membres et modération',
          body: 'Aucun filtre automatique n’attrape 100 % des images choquantes, surtout quand le contexte ou un dessin ambigu joue. Donne à ta communauté un moyen discret d’alerter le staff',
          commands: [
            { name: '/report membre:@pseudo raison:<texte>', body: 'Envoie un signalement privé vers le salon des signalements configuré dans Sécurité, Anti-raid' },
            { name: 'Clic droit > Applications > Signaler ce message', body: 'Ouvre un formulaire sur le message exact pour signaler une image ou un lien sans le reposter en public' },
          ],
          links: [
            { href: '/fonctionnalites/automod-discord', label: 'Voir le module AutoMod de Kotbo en détail' },
          ],
        },
      ],
      faq: [
        {
          q: 'Le filtre de contenu explicite de Discord bloque-t-il les salons NSFW ?',
          a: 'Non. Le filtre automatique de serveur s’applique uniquement aux salons qui ne sont pas marqués soumis à une limite d’âge. Dans un salon NSFW, seuls les utilisateurs majeurs vérifiés peuvent entrer et gèrent leur propre filtre sensible',
        },
        {
          q: 'Discord floute-t-il les images choquantes pour les comptes personnels ?',
          a: 'Oui. Chaque utilisateur peut régler ses filtres de contenu sensible (médias sexuels et médias choquants) sur Afficher, Flouter ou Bloquer dans ses paramètres utilisateur. Les comptes adolescents ont des protections activées par défaut',
        },
        {
          q: 'Un bot Discord peut-il détecter automatiquement toute image NSFW inconnue ?',
          a: 'Discord scanne déjà les médias explicites côté serveur sans bot. Kotbo complète ce filtre avec l’AutoMod texte sur le contenu sexuel, le blocage d’extensions par salon et Kotbo Vision pour bloquer des images interdites connues et leurs variantes',
        },
        {
          q: 'Comment bloquer seulement certains mots sexuels sans censurer un jeu ou de l’anatomie ?',
          a: 'Dans Kotbo, active la catégorie Contenu sexuel puis ajoute les termes légitimes dans la liste d’exceptions (jusqu’à 100 entrées) pour éviter les faux positifs',
        },
        {
          q: 'Comment interdire les images dans #général sans retirer la permission partout ?',
          a: 'Retire Joindre des fichiers dans les permissions du salon, ou ajoute une règle sur #général dans Sécurité, Filtres, Serveurs & fichiers en bloquant le groupe Images',
        },
      ],
    },
    en: {
      title: 'Discord NSFW Filter: Block Explicit Images and Content',
      h1: 'How to filter NSFW images and explicit content on Discord',
      description:
        'How to set up a Discord NSFW filter: explicit media scanning, age-restricted channels, native AutoMod presets, file rules, and Kotbo Vision lists.',
      lead: 'One explicit image or shock meme dropped in #general can upset members and put minors at risk. Discord gives server owners an explicit media filter and age-restricted channels, though neither stops explicit text, sketchy domains, or known shock images on its own. Here is how to layer Discord’s built-in controls with Kotbo AutoMod, attachment rules, and Vision',
      tldr: 'Start in Discord Server Settings by scanning explicit media from all members in non-NSFW channels and gating mature topics behind age-restricted channels. Then use Kotbo to enable Discord’s Sexual content AutoMod preset, restrict image attachments per channel, ban recurring shock images in Vision, and let members use /report',
      sections: [
        {
          h2: 'Discord’s explicit media filter',
          body: 'Discord automatically scans images posted in channels that are not marked age-restricted. You configure this under Server Settings, Safety Setup (or Moderation), Sensitive content filters',
          table: {
            caption: 'What each NSFW filtering layer catches on Discord',
            headers: ['Layer', 'What it catches', 'Main gap'],
            rows: [
              ['Discord explicit media filter', 'Sexually explicit images in non-NSFW channels', 'Skips NSFW channels, misses text and links'],
              ['Age-restricted channel', 'Blocks teens (13 to 17) and unconfirmed accounts', 'Does not moderate what adults post inside'],
              ['Kotbo AutoMod (Sexual content)', 'Sexually explicit words and phrases in chat', 'Text only, does not inspect images'],
              ['Kotbo Vision (custom lists)', 'Known shock images, crops, and forwarded copies', 'Matches your banned lists, not a general NSFW AI'],
            ],
          },
          links: [
            { href: '/en/blog/discord-age-verification-for-admins', label: 'How Discord age verification affects restricted channels' },
          ],
        },
        {
          h2: 'How to mark a channel NSFW on Discord',
          body: 'Under Discord’s Community Guidelines, any adult content must sit behind an age-restricted channel or be banned from the server altogether. Toggle the setting from desktop or browser',
          steps: [
            { title: 'Open channel settings', body: 'Click the gear icon next to the channel name and stay on the Overview tab' },
            { title: 'Turn on Age-Restricted Channel', body: 'Save changes: anyone opening the channel sees an 18+ warning gate before entering' },
            { title: 'Remember teen account locks', body: 'Accounts classed as teen (13 to 17) or unconfirmed are blocked from age-restricted channels automatically' },
            { title: 'Use spoiler channels for non-adult topics', body: 'If a channel only discusses movie spoilers or sensitive non-sexual topics, keep it as a normal spoiler channel instead of marking it 18+' },
          ],
        },
        {
          h2: 'Block sexual text and links with Kotbo',
          body: 'Discord’s image scanner leaves sexual text and adult URLs untouched. On dash.kotbo.fr, open Security, Filters, then the Discord filters tab to configure Insults and offensive content',
          items: [
            { title: 'Sexual content preset', body: 'Check Sexual content (sexually explicit terms) alongside Insults and profanity or Hate speech, and Kotbo syncs the native Discord AutoMod rule' },
            { title: 'Per-rule action', body: 'Pick Block the message, Block and time out (custom duration in seconds), Alert only in the logs, or Hide the passage while keeping the rest of the message' },
            { title: 'Banned words and link rules', body: 'Add up to 1,000 terms or URL patterns with * wildcards under Banned words, or turn on Links and invites in Kotbo filters so only allowed domains pass' },
            { title: 'Channel and role exemptions', body: 'Exempt an existing 18+ channel or trusted staff roles so automated blocks stay accurate' },
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'Configure every Kotbo AutoMod filter step by step' },
          ],
        },
        {
          h2: 'Restrict images in text-only channels',
          body: 'In a #general, #help, or support channel, you may want to block media uploads altogether without stripping permissions server-wide. Under Security, Filters, Servers & files, Kotbo enforces attachment rules by scope',
          points: [
            'Create up to 20 per-channel, thread, or category rules on top of your server-wide attachment rule',
            'Use Blocklist mode to refuse the Images or Videos file groups in text-only channels while leaving #media untouched',
            'Use Allowlist mode in help desks to accept only Documents (PDF, TXT, JSON) and automatically block disguised executables renamed as .png',
          ],
        },
        {
          h2: 'Catch recurring shock images in Vision',
          body: 'When raiders or trolls repeatedly post the same gore meme or explicit screenshot, open Security, Anti-raid, Kotbo Vision in the Kotbo dashboard. Vision fingerprints attachments, embeds, forwarded messages, and static stickers',
          items: [
            { title: 'Custom banned-image lists', body: 'Create up to 10 server lists (keep one category per list so variant matching stays sharp) and upload up to 25 images per batch' },
            { title: 'Instant block and staff review queue', body: 'Exact or near-exact matches are deleted and sanctioned immediately, while unsure matches (close crops or partial screenshots) go to your staff review channel with Confirm and Dismiss buttons' },
            { title: 'Know the scope', body: 'Kotbo Vision matches against your banned-image lists and the scam catalog rather than guessing unseen NSFW photos with a generic classifier' },
          ],
        },
        {
          h2: 'Let members report what filters miss',
          body: 'No automated filter catches every borderline image or disguised link. Give members a fast, private way to flag bad posts without quoting them in public chat',
          commands: [
            { name: '/report', body: 'Lets any member pick a user and enter a reason (up to 1,000 characters) sent straight to the reports channel configured under Security, Anti-raid' },
            { name: 'Right-click > Apps > Report this message', body: 'Opens a private report form tied to the exact message so moderators can act and delete it quickly' },
          ],
          links: [
            { href: '/en/features/discord-automod', label: 'Explore Kotbo’s AutoMod and filter controls' },
          ],
        },
      ],
      faq: [
        {
          q: 'Does Discord’s explicit media filter scan NSFW channels?',
          a: 'No. Discord’s server-wide explicit image filter skips channels marked as Age-Restricted. Inside those channels, only verified adult accounts can enter and manage their own user-level sensitive media settings',
        },
        {
          q: 'What is the difference between Discord’s server filter and personal sensitive content filters?',
          a: 'The server filter deletes explicit images before anyone sees them in non-NSFW channels. Personal filters under User Settings > Content & Social let each user choose Show, Blur, or Block for mature sexual and graphic media on their own screen',
        },
        {
          q: 'Can a Discord bot detect any brand-new NSFW image automatically?',
          a: 'Discord handles generic explicit image scanning natively on its servers. Kotbo adds sexual-content text filtering via AutoMod, channel-level image attachment blocks, and Kotbo Vision to catch known shock images and their crops or forwards',
        },
        {
          q: 'How do I stop false positives from the Sexual content word filter?',
          a: 'Add safe words to the exceptions list under Insults and offensive content on Kotbo’s Filters page (up to 100 allowed terms) and exempt specific channels or staff roles',
        },
        {
          q: 'How do I block images in one Discord channel without editing everyone’s roles?',
          a: 'Either deny Attach Files in that channel’s permission overrides or add a channel rule in Kotbo under Security, Filters, Servers & files to block the Images group there',
        },
      ],
    },
  },
};
