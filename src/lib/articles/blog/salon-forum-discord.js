/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'salon-forum-discord', en: 'discord-forum-channel' },
  date: '2027-02-20',
  author: 'Kotbo',
  modules: ['auto_thread'],
  series: 'discord',
  text: {
    fr: {
      title: 'Salon forum Discord : tags, directives et fils auto',
      h1: 'Configurer un salon forum Discord : tags, directives, statut résolu et fils automatiques',
      description:
        'Guide complet du salon forum Discord : activer le mode Communauté, régler les directives et les tags modérés pour le statut résolu, puis automatiser avec Kotbo.',
      lead: 'Dans un salon texte classique, une question d’aide disparaît vite sous la discussion. Le salon forum de Discord donne un fil séparé à chaque sujet, avec titre, tags et tri. Ce guide détaille la configuration native, les sujets résolus et les fils automatiques de Kotbo',
      tldr: 'Un salon forum Discord (serveur Communauté requis) accepte jusqu’à 20 tags (5 par post, 20 caractères max) dont des tags modérés pour marquer un sujet Résolu, plus des directives avant publication. Pour ouvrir des fils dans un salon texte ou créer des posts via formulaire, utilise gratuitement Auto-thread & salons dans Kotbo.',
      sections: [
        {
          h2: 'Créer et régler un salon forum',
          body: 'Discord réserve les salons forum aux serveurs où la fonction Communauté est activée. La mise en place prend une minute',
          steps: [
            { title: 'Crée le salon en mode Forum', body: 'Clique sur Créer un salon, choisis Forum et nomme-le clairement, comme #entraide ou #rapports-bugs' },
            { title: 'Rédige les directives', body: 'Cet encart s’affiche avant la création du post. Fixe trois règles : titre précis (100 caractères max), une question par sujet et infos à fournir' },
            { title: 'Choisis vue et tri', body: 'Liste pour l’entraide ou les bugs, Galerie pour les créations visuelles, trié par activité récente ou date de création' },
            { title: 'Règle réaction et archivage', body: 'Ajoute une réaction par défaut, un mode lent si besoin et un délai d’archivage après inactivité (24 heures, 3 jours ou 1 semaine)' },
          ],
          links: [
            { href: '/blog/serveur-communautaire-discord', label: 'Activer le mode Communauté sur un serveur Discord' },
            { href: '/blog/idees-salons-discord', label: 'Idées de salons pour structurer ton serveur' },
          ],
        },
        {
          h2: 'Tags, directives et statut résolu',
          body: 'Discord n’a pas de bouton « Marquer comme résolu » natif par défaut sur tous les forums, mais les tags modérés remplissent exactement ce rôle si tu les configures bien',
          items: [
            { title: 'Plafonds à connaître', body: 'Tu peux créer jusqu’à 20 tags par salon forum, de 20 caractères chacun au maximum, et chaque post peut porter jusqu’à 5 tags' },
            { title: 'Imposer un tag à la création', body: 'Coche l’option obligeant le membre à choisir au moins un tag avant de publier, utile pour séparer Question, Bug et Tutoriel' },
            { title: 'Créer un tag modéré Résolu', body: 'Crée un tag Résolu (ou Fermé) réservé aux modérateurs (permission Gérer les fils) pour que seul le staff autorisé puisse l’apposer' },
            { title: 'Verrouiller après résolution', body: 'Une fois le tag Résolu posé et la réponse épinglée, verrouille le post pour éviter qu’un membre ne relance le même fil plus tard avec un autre souci' },
          ],
        },
        {
          h2: 'Forum natif vs fils automatiques',
          body: 'Le salon forum fonctionne par fiches, alors qu’un salon texte avec fils automatiques garde le flux du tchat tout en isolant chaque conversation',
          table: {
            caption: 'Quand choisir un salon forum Discord, un salon texte avec Auto-thread Kotbo ou un panneau de discussion',
            headers: ['Usage', 'Salon forum Discord', 'Auto-thread Kotbo', 'Panneau de discussion Kotbo'],
            rows: [
              ['Structure d’entrée', 'Titre + message libre', 'Message libre ou filtré (liens, médias, règles)', 'Formulaire guidé après clic sur un bouton'],
              ['Serveur Communauté requis', 'Oui', 'Non', 'Non (sauf si cible = forum)'],
              ['Renommage par l’auteur', 'Oui à la création', 'Réglable (modos, auteur, ou tous) via /fil renommer', 'Via menu Gérer ou /fil renommer'],
              ['Filtrage hors-sujet', 'Tag obligatoire et directives', 'Suppression ou avertissement auto (5 à 3 600 s)', 'Salon verrouillé hors boutons du panneau'],
              ['Marquage résolu', 'Tag modéré à poser à la main', 'Archivage automatique (1 h à 1 sem.)', 'Bouton Gérer ou /fil resolu sur cible forum'],
            ],
          },
        },
        {
          h2: 'Fils automatiques sur salons texte',
          body: 'Dans Kotbo (module Auto-thread & salons, gratuit), ouvre Salons puis Fils automatiques sur dash.kotbo.fr. Tu peux empiler plusieurs règles ordonnées sur un même salon texte ou d’annonces',
          steps: [
            { title: 'Choisis les déclencheurs', body: 'Ouvre un fil sur tous les messages, le texte seul, les liens, les médias, ou sur des conditions combinées (rôles, mots-clés, pièces jointes)' },
            { title: 'Personnalise le nom du fil', body: 'Reprends la première ligne, le pseudo, la date, ou jusqu’à 5 règles avec {displayName}, {firstLine}, {embedTitle}, {date} ou une regex' },
            { title: 'Gère les messages refusés', body: 'Sur un salon filtré (par exemple réservé aux images), l’onglet Suppression automatique garde, avertit ou supprime le hors-sujet après 5 à 3 600 secondes' },
            { title: 'Règle le renommage', body: 'Décide si seuls les modérateurs, l’auteur avec les modos, ou tout le monde peuvent renommer le fil' },
          ],
        },
        {
          h2: 'Panneaux de discussion vers un forum',
          body: 'Sous les fils automatiques, les Panneaux de discussion publient un embed avec jusqu’à 10 boutons. Au clic, un formulaire (jusqu’à 5 composants) s’ouvre avant de créer le fil public, le fil privé ou un post dans ton salon forum avec les tags choisis',
          commands: [
            { name: '/fil renommer nom:<nouveau nom>', body: 'Renomme le fil où tu te trouves (auto-thread ou panneau de discussion), selon les droits réglés' },
            { name: '/fil gerer', body: 'Ouvre le panneau de contrôle du fil créé par un panneau de discussion' },
            { name: '/fil resolu', body: 'Marque le post de forum ouvert par un panneau comme résolu et applique l’action prévue' },
            { name: '/fil verrouiller et /fil fermer', body: 'Bloque les nouveaux messages ou archive le fil directement depuis le tchat' },
            { name: '/fil lent secondes:<délai>', body: 'Impose un mode lent dans le fil ou le coupe avec 0' },
          ],
          links: [
            { href: '/blog/salon-suggestion-discord', label: 'Comparer avec un salon suggestions dédié par commandes et votes' },
          ],
        },
        {
          h2: 'Exemple de réglages pour un forum d’aide',
          body: 'Pour un salon #entraide sur un serveur de jeu, d’outils ou de développement, cette structure évite les doublons et les sujets abandonnés',
          items: [
            { title: 'Quatre tags visibles par tous', body: '« Question », « Bug », « Configuration » et « Astuce », avec l’obligation de choisir au moins un tag à la publication' },
            { title: 'Deux tags modérés réservés au staff', body: '« Résolu » (vert) et « Doublon / Fermé » (gris), posés une fois la réponse validée avant de verrouiller le sujet' },
            { title: 'Directives en trois lignes', body: '« 1. Cherche avant de poster. 2. Indique ta version et une capture. 3. Un seul problème par sujet »' },
          ],
        },
      ],
      faq: [
        {
          q: 'Pourquoi je ne peux pas créer de salon forum sur Discord ?',
          a: 'Les salons forum nécessitent que le serveur soit passé en mode Communauté. Active Communauté dans Paramètres du serveur puis tu verras le type Forum en créant un nouveau salon',
        },
        {
          q: 'Combien de tags peut-on mettre dans un salon forum Discord ?',
          a: 'Un salon forum accepte jusqu’à 20 tags au total (20 caractères maximum par nom de tag), et chaque post peut en porter jusqu’à 5',
        },
        {
          q: 'Comment mettre un statut Résolu sur un post de forum Discord ?',
          a: 'Crée un tag nommé Résolu en activant l’option réservée aux modérateurs, puis appose-le et verrouille le post une fois le problème réglé. Avec un panneau de discussion Kotbo ciblant un forum, /fil resolu ou le bouton Gérer s’en charge directement',
        },
        {
          q: 'Quelle différence entre un salon forum et l’auto-thread de Kotbo ?',
          a: 'Un salon forum impose une vue par fiches avec titre et tags sur un serveur Communauté. L’auto-thread de Kotbo transforme un salon texte normal (par exemple #partage-liens ou #screenshots) en ouvrant un fil automatique sous chaque message qui respecte tes critères',
        },
        {
          q: 'Comment forcer un formulaire avant d’ouvrir un post dans un forum Discord ?',
          a: 'Discord ne propose pas de champs de formulaire dans les directives natives. Crée un Panneau de discussion dans Kotbo (page Salons, module gratuit Auto-thread & salons) avec tes champs et cible ton salon forum',
        },
      ],
    },
    en: {
      title: 'Discord Forum Channel: Tags, Guidelines & Auto-Threads',
      h1: 'How to set up a Discord forum channel: tags, guidelines, solved posts and auto-threads',
      description:
        'Set up a Discord forum channel: enable Community, configure guidelines and moderated Solved tags, and automate text channels or guided post forms with Kotbo.',
      lead: 'In a regular text channel, a help question gets buried under thirty unrelated messages within ten minutes. Discord forum channels fix that by turning every topic into its own threaded post with a title, tags and clean search. Here is how to configure a Discord forum properly, how to handle solved posts, and when Kotbo’s Auto-threads and Discussion panels fit better',
      tldr: 'Discord forum channels (Community servers only) support up to 20 tags (5 per post, 20 chars max), moderated tags for marking threads Solved, and pre-post guidelines. When you want threads opened automatically in normal text channels or guided form modals that create forum posts, use Kotbo’s free Auto-threads & channels module.',
      sections: [
        {
          h2: 'Create and set up a forum channel',
          body: 'Discord limits forum channels to servers with Community enabled in Server Settings. Once Community is active, creating and tuning the channel takes a minute',
          steps: [
            { title: 'Create a Forum channel', body: 'Click Create Channel, pick Forum and name it clearly, such as #help-desk, #bug-reports or #showcases' },
            { title: 'Write post guidelines', body: 'Guidelines appear right above the composer when a member starts a post. Keep them to three short rules: a clear title (Discord caps titles at 100 characters), one issue per post and the details helpers need' },
            { title: 'Pick default layout and sort', body: 'Use List view for support or bug tracking, Gallery view for screenshots or creative builds, and sort by Recent Activity or Creation Time' },
            { title: 'Set reaction and auto-archive', body: 'Choose a default reaction emoji, add slowmode if threads get noisy, and set the inactivity auto-archive timer (24 hours, 3 days or 1 week)' },
          ],
          links: [
            { href: '/en/blog/discord-community-server', label: 'How to turn on Community mode on Discord' },
            { href: '/en/blog/discord-channel-ideas', label: 'Channel ideas to structure your server' },
          ],
        },
        {
          h2: 'Tags, guidelines and solved posts',
          body: 'Discord does not ship a universal Solved button on forum posts out of the box, so moderated tags are the standard way to track status',
          items: [
            { title: 'Tag limits to keep in mind', body: 'Each forum channel holds up to 20 tags, tag names cap at 20 characters, and each post can carry up to 5 tags' },
            { title: 'Require a tag on post', body: 'Toggle Require people to select tags when posting so members pick a topic such as Question, Bug or Guide before publishing' },
            { title: 'Add a moderated Solved tag', body: 'Create a Solved (or Closed) tag and mark it as moderated so only members with Manage Threads permission can add or remove it' },
            { title: 'Lock resolved threads', body: 'After applying the Solved tag and pinning the answer, lock the post so nobody necro-bumps an old thread with an unrelated question' },
          ],
        },
        {
          h2: 'Forum channel vs auto-threads',
          body: 'Forums work best for searchable topics and Q&A, while auto-threads in a text channel preserve a visual feed like art drops or link sharing',
          table: {
            caption: 'Choosing between a native Discord forum, Kotbo Auto-threads and Kotbo Discussion panels',
            headers: ['Criteria', 'Discord Forum', 'Kotbo Auto-threads', 'Kotbo Discussion panel'],
            rows: [
              ['Post format', 'Title + free body', 'Regular message or filtered (links, media, rules)', 'Button click opens a guided form modal'],
              ['Community required', 'Yes', 'No', 'No (unless target is a forum)'],
              ['Author renaming', 'At creation only', 'Configurable (mods, author or everyone) via /thread rename', 'Via Manage menu or /thread rename'],
              ['Off-topic filtering', 'Required tag + guidelines', 'Keep, warn or auto-delete after 5 to 3,600s', 'Channel stays locked outside panel buttons'],
              ['Solved tracking', 'Manual moderated tag', 'Inactivity archive (1h to 1w)', 'Manage menu or /thread resolve on forum targets'],
            ],
          },
        },
        {
          h2: 'Automatic threads on text channels',
          body: 'In Kotbo (the free Auto-thread & channels module), open Channels on dash.kotbo.fr and select Automatic threads. You can stack multiple ordered rules on the same text or announcement channel',
          steps: [
            { title: 'Choose which messages open a thread', body: 'Trigger on every message, text only, links only, media only, or custom condition trees matching roles, text or attachments' },
            { title: 'Control thread names', body: 'Name threads from the first line, author, author plus first line, date, or up to 5 custom naming rules using placeholders like {displayName}, {firstLine}, {embedTitle}, {date} or regex' },
            { title: 'Handle rejected messages', body: 'In filtered channels such as a media-only showcase, open the Automatic deletion tab to keep, warn or delete off-topic messages after 5 to 3,600 seconds' },
            { title: 'Set rename permissions', body: 'Pick whether moderators only, the author and moderators, or everyone can rename threads once opened' },
          ],
        },
        {
          h2: 'Discussion panels into a forum',
          body: 'Below Automatic threads, Kotbo Discussion panels post an embed with up to 10 buttons. Clicking a button opens a short modal form (up to 5 components) and creates a public thread, private thread or forum post with your chosen tags applied automatically',
          commands: [
            { name: '/thread rename name:<new name>', body: 'Renames the current auto-thread or panel thread according to the configured permission' },
            { name: '/thread manage', body: 'Opens the control menu inside a thread created by a discussion panel' },
            { name: '/thread resolve', body: 'Marks a panel-created forum post as resolved' },
            { name: '/thread lock and /thread close', body: 'Prevents further replies or archives the thread straight from chat' },
            { name: '/thread slowmode seconds:<delay>', body: 'Sets or clears slowmode inside the thread (0 turns it off)' },
          ],
          links: [
            { href: '/en/blog/discord-suggestion-bot', label: 'Compare with a dedicated suggestions channel and voting buttons' },
          ],
        },
        {
          h2: 'Starter tag setup for support forums',
          body: 'For a #help or #support forum on a gaming, tool or developer server, a lean six-tag layout covers almost everything without clutter',
          items: [
            { title: 'Four user-selectable tags', body: 'Question, Bug, Setup and Guide, with Require tag enabled so every post starts categorized' },
            { title: 'Two moderated staff tags', body: 'Solved and Duplicate / Closed, applied by helpers before locking the thread' },
            { title: 'Three-line guidelines', body: '1. Search existing posts first. 2. Include your version and a screenshot. 3. One question per post' },
          ],
        },
      ],
      faq: [
        {
          q: 'Why can’t I see Forum as a channel type on Discord?',
          a: 'Forum channels require Community features to be enabled on your server. Turn on Community in Server Settings, and Forum will appear when creating a new channel',
        },
        {
          q: 'How many tags can a Discord forum channel have?',
          a: 'A forum channel can hold up to 20 tags in total (up to 20 characters per tag name), and each individual post can have up to 5 tags attached',
        },
        {
          q: 'How do I mark a Discord forum post as Solved?',
          a: 'Create a Solved tag and enable the moderated tag toggle so only staff can assign it, then add the tag and lock the post. If the forum post was opened through a Kotbo Discussion panel, /thread resolve or the Manage menu handles it directly',
        },
        {
          q: 'What is the difference between a forum channel and Kotbo auto-threads?',
          a: 'A forum channel displays card-style posts with titles and tags and requires Community mode. Kotbo’s Auto-threads run inside normal text channels (like #screenshots or #share-links) and open a thread automatically under messages matching your rules',
        },
        {
          q: 'Can you force a form before someone creates a Discord forum post?',
          a: 'Discord’s native guidelines are read-only text rather than structured inputs. With Kotbo’s free Discussion panels on the Channels page, members click a button, fill in your custom form fields, and Kotbo opens the forum post with the right tags',
        },
      ],
    },
  },
};
