/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'blog-serveur-discord', en: 'discord-server-blog' },
  date: '2027-04-02',
  author: 'Kotbo',
  modules: ['site_blog'],
  series: 'growth',
  text: {
    fr: {
      title: 'Blog pour serveur Discord : annonces longues et flux RSS',
      h1: 'Créer un blog pour ton serveur Discord : annonces longues, RSS et synchro auto',
      description:
        'Publier les annonces longues d’un serveur Discord sur un blog web : limites d’un salon Discord, articles synchronisés, flux RSS, commentaires et SEO avec Kotbo.',
      lead: 'Une annonce de mise à jour, un bilan de saison ou un patch note détaillé dépasse vite les 2 000 caractères de Discord. Couper le texte en trois messages cassés et le laisser glisser dans le fil d’un salon #annonces rend la lecture pénible, et personne à l’extérieur du serveur ne peut le lire ou le retrouver sur Google. Le module Blog du site de Kotbo publie tes articles sur le web, avec flux RSS et synchronisation depuis Discord',
      tldr: 'Discord propose des salons d’annonces suivables entre serveurs, mais plafonne à 2 000 caractères (4 000 avec Nitro) sans page web ni flux RSS. Avec Kotbo Plus (5 € HT/mois ou 30 € HT/an), le Blog du site publie des articles datés sous /s/ton-serveur/blog avec flux RSS, commentaires modérés et reprise automatique de tes salons d’annonces Discord',
      sections: [
        {
          h2: 'Limites des salons d’annonces Discord',
          body: 'Les salons d’annonces rendent service pour une brève info avec ping de rôle, puis montrent vite leurs limites sur les textes longs',
          points: [
            'Un message classique est limité à 2 000 caractères (4 000 avec Nitro), sans mise en page d’article ni intertitres clairs au-delà des titres H1 à H3',
            'Une annonce importante postée en fin d’après-midi disparaît sous les annonces suivantes sans page dédiée par sujet',
            'Il faut déjà avoir un compte Discord et rejoindre le serveur pour consulter l’historique d’un serveur classique',
            'Aucun flux RSS natif ni lien permanent lisible sur un blog ou dans les résultats Google',
          ],
          links: [
            { href: '/blog/annonces-actualites-rss-discord', label: 'Diffuser des actualités et notes de version par salon et RSS' },
          ],
        },
        {
          h2: 'Les options natives de Discord',
          body: 'Sans sortir de Discord, deux mécanismes natifs existent déjà pour diffuser des nouvelles propres',
          items: [
            { title: 'Salon d’annonces (serveur Communauté)', body: 'Les autres serveurs peuvent suivre le salon et recevoir tes messages publiés, mais uniquement s’ils restent dans le format court de Discord' },
            { title: 'Salon forum pour les devlogs', body: 'Chaque mise à jour reçoit son propre sujet avec étiquettes, mais la lecture reste enfermée dans l’application Discord' },
          ],
        },
        {
          h2: 'Le blog communautaire de Kotbo',
          body: 'Inclus dans Kotbo Plus (5 € HT/mois ou 30 € HT/an), le Blog du site s’ajoute à ton Site communautaire sous dash.kotbo.fr/s/ton-serveur/blog',
          items: [
            { title: 'Éditeur d’article complet', body: 'Image de couverture, résumé (généré sur les 220 premiers caractères s’il reste vide), jusqu’à 10 étiquettes, temps de lecture estimé, navigation article précédent et suivant' },
            { title: 'Référencement et flux RSS', body: 'Chaque article public reçoit sa propre adresse, des données structurées BlogPosting, son entrée dans sitemap.xml et une place dans le flux RSS /s/ton-serveur/rss.xml (30 derniers articles)' },
            { title: 'Brouillons, aperçu et programmation', body: 'Prépare tes notes de version à l’avance, partage un lien d’aperçu privé (noindex), programme la publication jusqu’à 366 jours avant et garde jusqu’à 100 révisions par billet' },
            { title: 'Annonce Discord automatique à la parution', body: 'Choisis un salon dans Réglages pour poster une alerte automatique sur Discord dès qu’un nouvel article public écrit sur le dashboard sort' },
          ],
          links: [
            { href: '/blog/creer-site-serveur-discord', label: 'Découvrir tout le Site communautaire de Kotbo' },
            { href: '/blog/wiki-serveur-discord', label: 'Compléter le blog par un wiki indexé et la commande /wiki' },
          ],
        },
        {
          h2: 'Transformer #annonces en blog auto',
          body: 'Si ton équipe préfère continuer à écrire directement sur Discord, l’option Site automatique recopie tes salons d’annonces vers le blog sans double saisie',
          steps: [
            { title: 'Coche les salons surveillés', body: 'Dans Site communautaire, Réglages, puis Site automatique, active Annonces Discord vers blog et coche jusqu’à 10 salons sources' },
            { title: 'Règle la longueur minimale et l’étiquette', body: 'Fixe un seuil (80 caractères par défaut, réglable de 0 à 2 000) pour éviter qu’un court message devienne un article, et choisis l’étiquette posée automatiquement (annonce par défaut)' },
            { title: 'Laisse Kotbo convertir et copier l’image', body: 'Les mentions @membre, #salon, @rôle et dates deviennent du texte lisible, @everyone et @here sont retirés, et la première image est copiée sur le site pour ne jamais expirer avec le CDN Discord' },
            { title: 'Modifie ou supprime sur Discord', body: 'Si tu édites le message d’origine sur Discord, l’article du blog se met à jour ; si tu le supprimes, il est dépublié' },
          ],
          points: [
            'Tu peux aussi activer le Résumé de la semaine à un jour et une heure choisis (heure de Paris) pour publier un bilan automatique : messages, heures vocales, arrivées, membres actifs, nouveautés, forum et votes',
          ],
        },
        {
          h2: 'Exemple d’annonce prête pour le blog',
          body: 'Quand un message posté dans un salon surveillé commence par un titre Markdown (# ou **gras**) ou une première ligne de moins de 100 caractères, Kotbo l’utilise comme titre d’article et garde la suite comme corps',
          table: {
            caption: 'Correspondance entre le message Discord et l’article généré sur le blog',
            headers: ['Partie du message Discord', 'Rendu sur le blog Kotbo'],
            rows: [
              ['# Mise à jour de printemps : refonte des clans', 'Titre de l’article et slug URL généré automatiquement'],
              ['Image ou bannière jointe au message', 'Image de couverture stockée durablement sur le site'],
              ['Corps avec listes, liens et horodatages <t:...>', 'Texte mis en forme et dates converties en clair'],
              ['Mentions @everyone ou @here en fin de message', 'Retirées automatiquement de la version web publique'],
            ],
          },
        },
        {
          h2: 'Rédacteurs, commentaires et visibilité',
          body: 'Chaque article se règle indépendamment selon ton public, et les commentaires des lecteurs sont filtrés avant affichage si besoin',
          items: [
            { title: 'Rédacteurs sans accès admin', body: 'Désigne jusqu’à 25 rôles Discord comme rédacteurs du blog : ils créent et publient leurs billets depuis leur espace sans voir les réglages du serveur' },
            { title: 'Commentaires filtrés automatiquement', body: 'Les membres connectés avec Discord peuvent commenter (2 000 caractères max). Kotbo retient automatiquement les liens d’arnaque, textes suspects et messages toxiques (AegisAI) dans une file d’attente sous Contenu puis Commentaires' },
            { title: 'Visibilité au choix par article', body: 'Publie en Public (indexé sur Google), Membres du serveur, Rôles précis ou Staff uniquement selon la sensibilité de l’annonce' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment créer un blog lié à un serveur Discord ?',
          a: 'Discord ne fournit pas de blog web. Avec Kotbo Plus, active le Site communautaire et le Blog du site : tu rédiges tes articles dans un éditeur visuel sous /s/ton-serveur/blog ou tu relies tes salons d’annonces Discord pour publier automatiquement',
        },
        {
          q: 'Le blog Kotbo génère-t-il un flux RSS ?',
          a: 'Oui. Chaque site publié expose un flux RSS 2.0 à l’adresse /s/ton-serveur/rss.xml contenant les 30 derniers articles publics du blog',
        },
        {
          q: 'Que se passe-t-il si une annonce vient de Discord avec une image ?',
          a: 'Kotbo copie la première image jointe ou intégrée dans l’espace fichiers du site, ce qui évite que la couverture casse quand les liens temporaires du CDN Discord expirent',
        },
        {
          q: 'Peut-on modérer ou désactiver les commentaires sur le blog ?',
          a: 'Oui. Les commentaires se coupent par défaut dans les réglages ou article par article. Quand ils sont actifs, seuls les membres connectés via Discord commentent, et les messages suspects attendent validation dans l’onglet Commentaires',
        },
        {
          q: 'Si j’édite une annonce sur Discord, l’article du blog change-t-il ?',
          a: 'Oui, pour les articles créés automatiquement par Annonces Discord vers blog : toute modification du message met l’article à jour, et sa suppression le dépublie',
        },
      ],
    },
    en: {
      title: 'Discord Server Blog: Long Announcements & RSS Feed',
      h1: 'Run a blog for your Discord server with synced announcements and RSS',
      description:
        'Publish long Discord server announcements on a real web blog: native channel limits, automatic Discord-to-blog sync, RSS feed, moderated comments and Kotbo SEO.',
      lead: 'Patch notes, season recaps, and major updates outgrow Discord’s 2,000-character message cap fast. Splitting an update across three messages in #announcements makes it awkward to read, and anyone outside Discord cannot browse or search it on Google. Kotbo’s Website blog module gives your server dated web posts, an RSS feed and automatic sync from your Discord announcement channels',
      tldr: 'Discord announcement channels let other servers follow short updates, but still cap messages at 2,000 characters (4,000 with Nitro) with no public blog or RSS feed. Included in Kotbo Plus (€5/mo excl. VAT or €30/year), the Website blog publishes articles at /s/your-server/blog with RSS, moderated comments and automatic Discord-to-blog sync',
      sections: [
        {
          h2: 'Where Discord announcement channels stop',
          body: 'An announcement channel works fine for quick pings, then runs into practical limits as soon as your updates carry real detail',
          points: [
            'Messages cap at 2,000 characters (4,000 with Nitro), forcing multi-part posts with no article covers or clean archive pages',
            'Important updates scroll away under newer posts instead of keeping their own permalink by topic or tag',
            'Readers outside your community cannot browse past updates on standard servers without joining Discord first',
            'There is no native RSS feed or BlogPosting metadata for search engines',
          ],
          links: [
            { href: '/en/blog/discord-announcements-rss-feed', label: 'Write structured Discord news and RSS feeds from the dashboard' },
          ],
        },
        {
          h2: 'What Discord offers natively',
          body: 'Inside Discord itself, two built-in channel types cover basic community updates',
          items: [
            { title: 'Announcement channels (Community servers)', body: 'Other servers can follow your channel to cross-post short announcements automatically, subject to Discord’s message limits' },
            { title: 'Forum channels for devlogs', body: 'Each update gets its own tagged thread, though every post still lives behind Discord login' },
          ],
        },
        {
          h2: 'How Kotbo’s server blog works',
          body: 'Included in Kotbo Plus (€5/mo excl. VAT or €2.50/mo billed yearly), Website blog sits inside your Community website at dash.kotbo.fr/s/your-server/blog',
          items: [
            { title: 'Full article editor', body: 'Add a cover image, excerpt (auto-filled from the first 220 characters if left blank), up to 10 tags, reading time estimate and previous/next article links' },
            { title: 'Search indexing and RSS', body: 'Public posts get clean URLs, BlogPosting JSON-LD, sitemap.xml entries and an automatic RSS 2.0 feed at /s/your-server/rss.xml (latest 30 public posts)' },
            { title: 'Drafts, previews and history', body: 'Share a private noindex preview link with staff, schedule posts up to 366 days ahead and keep up to 100 revision snapshots per article' },
            { title: 'Discord publish pings', body: 'Pick an announcement channel in Website Settings to notify Discord automatically whenever a manually authored public post goes live' },
          ],
          links: [
            { href: '/en/blog/website-for-discord-server', label: 'Build a full Discord server website with Kotbo' },
            { href: '/en/blog/discord-server-wiki', label: 'Pair your blog with an indexed server wiki and /wiki' },
          ],
        },
        {
          h2: 'Auto-syncing #announcements to the blog',
          body: 'If your team prefers posting directly inside Discord, Automatic site mirrors chosen announcement channels onto your blog with zero duplicate work',
          steps: [
            { title: 'Select watched channels', body: 'In Community website, Settings, Automatic site, toggle Discord announcements to blog and check up to 10 Discord channels' },
            { title: 'Set minimum length and tag', body: 'Keep short chat messages out using the minimum character threshold (80 by default, up to 2,000) and assign a default tag such as announcement' },
            { title: 'Convert Discord formatting cleanly', body: 'Kotbo turns @member, #channel, @role and Discord timestamps into readable text, strips @everyone and @here, and copies the first image to site storage so expiring Discord CDN links never break covers' },
            { title: 'Keep edits and deletes in sync', body: 'Editing the source Discord message updates the blog post; deleting it in Discord unpublishes the web copy' },
          ],
          points: [
            'You can also schedule an automated Weekly recap at a chosen weekday and hour (Paris time) covering message counts, voice hours, joins, top active members, changelog updates, forum topics and top voters',
          ],
        },
        {
          h2: 'Announcement template ready for sync',
          body: 'When a watched Discord message opens with a Markdown heading (# Title), bold first line (**Title**), or a short opening line up to 100 characters, Kotbo uses it as the article title and turns the rest into the body',
          table: {
            caption: 'How a Discord announcement maps to a Kotbo blog article',
            headers: ['Discord message element', 'Result on your Kotbo blog'],
            rows: [
              ['# Spring Update: Clan Rework', 'Article title and URL slug generated automatically'],
              ['First attached or embedded image', 'Stored permanently as the article cover image'],
              ['Body text, lists and <t:...> timestamps', 'Formatted article body with readable dates'],
              ['@everyone or @here ping at the bottom', 'Stripped from the public web post automatically'],
            ],
          },
        },
        {
          h2: 'Writers, comments and visibility',
          body: 'You decide who can write, who can read each post, and how reader comments are screened before showing up',
          items: [
            { title: 'Dedicated blog writers', body: 'Assign up to 25 Discord roles under blog editors so contributors can draft and publish articles without full dashboard admin permissions' },
            { title: 'Filtered reader comments', body: 'Signed-in Discord members can post comments up to 2,000 characters. Scam links, scam text and toxic messages flagged by AegisAI wait in the Comments moderation queue until staff approves or hides them' },
            { title: 'Per-post access control', body: 'Publish posts as Public (indexed by Google), Server members, Specific roles, or Staff only depending on who the update is for' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I create a blog for my Discord server?',
          a: 'Discord has no native web blog. With Kotbo Plus, enable Community website and Website blog to write long articles in the visual editor at /s/your-server/blog or auto-sync posts straight from Discord announcement channels',
        },
        {
          q: 'Does Kotbo’s server blog include an RSS feed?',
          a: 'Yes. Every published community website serves a public RSS 2.0 feed at /s/your-server/rss.xml containing the 30 most recent public blog articles',
        },
        {
          q: 'Do Discord image links expire on synced blog posts?',
          a: 'No. When syncing an announcement from Discord, Kotbo copies the first attached or embedded image into site storage so covers stay online even after Discord CDN links expire',
        },
        {
          q: 'Can I turn off or moderate blog comments?',
          a: 'Yes. You can toggle comments off globally or per post. When enabled, only Discord-authenticated visitors can comment, and flagged messages sit in the dashboard Comments queue for approval',
        },
        {
          q: 'What happens if I edit or delete a synced announcement on Discord?',
          a: 'Posts created automatically by Discord announcements to blog stay linked to the source message: editing it updates the blog article, and deleting it unpublishes the post',
        },
      ],
    },
  },
};
