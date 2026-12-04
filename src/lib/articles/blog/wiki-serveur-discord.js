/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'wiki-serveur-discord', en: 'discord-server-wiki' },
  date: '2027-03-28',
  author: 'Kotbo',
  modules: ['site_wiki'],
  series: 'growth',
  text: {
    fr: {
      title: 'Wiki pour serveur Discord : doc indexée et commande /wiki',
      h1: 'Créer un wiki pour ton serveur Discord : arborescence web et commande /wiki',
      description:
        'Publier la documentation d’un serveur Discord sur un wiki web : limites des salons Discord, arborescence, recherche Google et commande /wiki dans Kotbo.',
      lead: 'Les serveurs Discord finissent tous par entasser leurs guides dans un salon en lecture seule, des messages épinglés ou un salon forum. Tant qu’il y a quatre pages, ça tient. Passé vingt guides, modifier un paragraphe au milieu d’un bloc de 2 000 caractères devient pénible et personne ne trouve rien depuis Google. Le module Wiki du site de Kotbo publie une vraie documentation liée au serveur et interrogeable par /wiki',
      tldr: 'Discord n’a pas de wiki intégré : tu peux seulement empiler des messages épinglés ou un salon forum interne. Avec Kotbo Plus (5 € HT/mois ou 30 € HT/an), le module Wiki du site crée une documentation hiérarchique sous /s/ton-serveur/wiki, indexée dans sitemap.xml, éditable à plusieurs et reliée à la commande /wiki dans Discord',
      sections: [
        {
          h2: 'Pourquoi un salon Discord ne suffit pas',
          body: 'Un salon d’information répond au besoin immédiat, puis montre vite ses limites dès que la communauté grandit ou accueille de nouveaux joueurs',
          points: [
            'Chaque message Discord plafonne à 2 000 caractères (4 000 avec Nitro) : un guide complet se découpe en morceaux difficiles à insérer ou réordonner',
            'Un visiteur qui cherche une réponse sur Google ne tombe jamais sur un salon privé ou un guide enfoui dans un fil',
            'Il n’existe ni arborescence par sous-pages, ni sommaire automatique, ni historique de révisions pour annuler une erreur',
            'Donner à un rédacteur bénévole le droit de modifier ces guides oblige souvent à lui ouvrir la gestion du salon sur Discord',
          ],
          links: [
            { href: '/blog/messages-discord-sur-google', label: 'Ce que Google voit (ou non) de tes salons Discord' },
          ],
        },
        {
          h2: 'Les options natives dans Discord',
          body: 'Sans outil externe, deux méthodes fonctionnent à l’intérieur de Discord pour ranger la documentation',
          items: [
            { title: 'Salon texte en lecture seule avec sommaire', body: 'Coupe @everyone en écriture, découpe chaque rubrique dans un fil séparé, puis publie un message d’index avec les liens des fils en haut du salon' },
            { title: 'Salon forum dédié (serveur Communauté)', body: 'Crée un forum #wiki avec des tags par thème, verrouille les posts après publication et restreins l’ouverture de sujets au staff ou aux rédacteurs' },
          ],
          links: [
            { href: '/blog/salon-forum-discord', label: 'Configurer un salon forum Discord avec tags et directives' },
          ],
        },
        {
          h2: 'Le wiki communautaire dans Kotbo',
          body: 'Inclus dans Kotbo Plus (5 € HT/mois ou 30 € HT/an), le module Wiki du site s’active avec le Site communautaire et publie tes pages sous dash.kotbo.fr/s/ton-serveur/wiki',
          items: [
            { title: 'Arborescence et sous-pages', body: 'Range tes fiches par parent et enfant sur plusieurs niveaux (jusqu’à 2 000 pages wiki) et réordonne-les d’un clic' },
            { title: 'Éditeur visuel collaboratif', body: 'Tape / pour ajouter titres, tableaux, encadrés d’alerte, blocs de code, listes de tâches, images ou vidéos. Plusieurs rédacteurs peuvent écrire ensemble en direct' },
            { title: 'Sommaire et recherche intégrée', body: 'Dès qu’une page contient trois sous-titres, un sommaire apparaît en marge. Toutes les pages publiques entrent dans le moteur de recherche du site et dans sitemap.xml pour Google' },
            { title: 'Étiquettes et métadonnées SEO', body: 'Ajoute jusqu’à 10 étiquettes par page, un résumé (400 caractères max), un titre SEO (70 caractères) et une méta-description (200 caractères)' },
          ],
          links: [
            { href: '/blog/creer-site-serveur-discord', label: 'Mettre en ligne le site complet de ton serveur avec Kotbo' },
          ],
        },
        {
          h2: 'Retrouver une page avec /wiki',
          body: 'Une fois le site publié, les membres n’ont pas à quitter Discord pour envoyer un guide à quelqu’un qui pose une question en tchat',
          commands: [
            { name: '/wiki page:<titre ou mots-clés>', body: 'Propose en autocomplétion les pages publiques du wiki, affiche un embed avec résumé et bouton Ouvrir sur le site, ou renvoie jusqu’à 5 résultats en recherche plein texte' },
          ],
          points: [
            'Seules les pages réglées sur Public remontent dans /wiki : aucune page réservée au staff ou à un rôle n’est exposée par erreur dans un salon public',
            'Tu peux aussi choisir un salon Discord d’annonce dans Réglages pour prévenir automatiquement quand une page publique du wiki paraît',
          ],
        },
        {
          h2: 'Exemple de plan de wiki à copier',
          body: 'Cette arborescence couvre la majorité des serveurs communautaires, RPG, jeux multijoueurs ou outils techniques, avec le bon niveau de visibilité sur chaque branche',
          table: {
            caption: 'Structure de départ recommandée pour un wiki de serveur Discord',
            headers: ['Page racine', 'Sous-pages', 'Visibilité', 'Étiquettes'],
            rows: [
              ['Bien démarrer', 'Créer son profil, Rôles et salons, FAQ', 'Public', 'debutant, guide'],
              ['Règlement détaillé', 'Exemples de sanctions, Appels de ban', 'Public', 'regles, moderation'],
              ['Mécaniques du serveur', 'Niveaux XP, Clans, Boutique /shop', 'Public', 'systemes, xp'],
              ['Événements et tournois', 'Calendrier, Barème des récompenses', 'Membres connectés', 'evenements'],
              ['Manuel du staff', 'Procédures tickets, Modèles de réponse', 'Staff', 'interne, staff'],
            ],
          },
        },
        {
          h2: 'Droits, historique et visibilité',
          body: 'Tu gardes le contrôle sur qui lit chaque page, qui écrit et ce qui part en ligne, sans donner accès à la modération du serveur',
          steps: [
            { title: 'Choisis la visibilité par page', body: 'Règle chaque fiche en Public (indexée sur Google), Membres du serveur connectés via Discord, Rôles précis, ou Staff uniquement' },
            { title: 'Délègue à des rédacteurs', body: 'Désigne jusqu’à 25 rôles rédacteurs wiki dans les réglages du site : ils rédigent depuis leur espace sans accéder aux autres modules du dashboard' },
            { title: 'Relis avant de publier', body: 'Le brouillon reste séparé de la version en ligne ; partage un lien d’aperçu privé (non indexé) ou programme la parution jusqu’à 366 jours à l’avance' },
            { title: 'Reviens en arrière si besoin', body: 'Chaque publication enregistre une version dans l’historique (jusqu’à 100 révisions conservées par page) restaurable en un clic' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment créer un wiki pour son serveur Discord ?',
          a: 'Discord n’ayant pas de module wiki natif, passe par un forum interne ou un wiki web relié au bot. Avec Kotbo Plus, active le Site communautaire et le Wiki du site, rédige tes pages en arborescence et publie en un clic',
        },
        {
          q: 'Les pages du wiki Kotbo sont-elles indexées par Google ?',
          a: 'Oui pour toutes les pages réglées en visibilité Public une fois le site publié : Kotbo génère du HTML lisible et les ajoute au fichier sitemap.xml. Les pages réservées aux membres, à des rôles ou au staff portent noindex',
        },
        {
          q: 'Comment fonctionne la commande /wiki sur Discord ?',
          a: 'Tape /wiki puis choisis une page dans l’autocomplétion ou saisis des mots-clés dans l’option page. Kotbo affiche soit la fiche choisie avec un bouton vers le site, soit jusqu’à 5 résultats publics correspondants',
        },
        {
          q: 'Peut-on laisser des membres écrire dans le wiki sans leur donner l’accès admin ?',
          a: 'Oui. Dans Site communautaire puis Réglages, sélectionne jusqu’à 25 rôles Discord autorisés à éditer le wiki. Ces membres modifient uniquement les pages du wiki sans voir les sanctions, tickets ou logs',
        },
        {
          q: 'Une page réservée au staff peut-elle fuiter via /wiki ou la recherche ?',
          a: 'Non. La commande /wiki, la recherche anonyme, le menu et le plan du site filtrent strictement sur la visibilité Public. Les pages Membres, Rôles ou Staff exigent une connexion Discord et vérifient les rôles en direct',
        },
      ],
    },
    en: {
      title: 'Discord Server Wiki: Indexed Docs & /wiki Command',
      h1: 'Create a wiki for your Discord server with web pages and /wiki search',
      description:
        'Build a searchable Discord server wiki: limits of read-only channels, page trees, Google indexing, role-based access and the /wiki slash command in Kotbo.',
      lead: 'Most Discord communities start their documentation in a read-only #info channel, a stack of pinned messages, or a forum channel. That works for three or four guides, then falls apart when you have twenty interconnected pages to update or share outside the server. Kotbo’s Website wiki module gives your server a structured web knowledge base tied straight to /wiki on Discord',
      tldr: 'Discord has no native wiki feature beyond pinned messages and forum channels. Included in Kotbo Plus (€5/mo excl. VAT or €30/year), the Website wiki module publishes a nested page tree under /s/your-server/wiki with Google sitemap indexing, role-based visibility, collaborative editing and the /wiki command in chat',
      sections: [
        {
          h2: 'Why info channels break down over time',
          body: 'Channel-based documentation works early on, then creates friction for both staff and newcomers as guides grow',
          points: [
            'Standard Discord messages cap at 2,000 characters (4,000 with Nitro), forcing long guides across multiple messages that are painful to edit in the middle',
            'Nothing in a private or unindexed channel shows up on Google when players or users search for an answer',
            'There is no nested subpage tree, automatic table of contents, or revision history to roll back an accidental edit',
            'Letting volunteers update docs inside Discord usually means handing out Manage Messages or Manage Channels permissions',
          ],
          links: [
            { href: '/en/blog/discord-messages-on-google', label: 'How Discord web pages and Google indexing work' },
          ],
        },
        {
          h2: 'What Discord offers out of the box',
          body: 'If you want to keep everything inside Discord without an external site, two native setups cover basic documentation',
          items: [
            { title: 'Locked text channel with a thread index', body: 'Remove Send Messages for @everyone, split each guide into a separate thread, and keep one pinned index message linking to every thread' },
            { title: 'Community forum channel as a knowledge base', body: 'Create a #wiki forum channel with topic tags, restrict who can create posts, and lock finished guides so replies stay clean' },
          ],
          links: [
            { href: '/en/blog/discord-forum-channel', label: 'Set up a Discord forum channel with tags and guidelines' },
          ],
        },
        {
          h2: 'Inside Kotbo’s server wiki',
          body: 'Part of Kotbo Plus (€5/mo excl. VAT or €2.50/mo billed yearly), the Website wiki module lives alongside your Community website at dash.kotbo.fr/s/your-server/wiki',
          items: [
            { title: 'Nested page tree', body: 'Organize guides under nested parent and child pages (up to 2,000 wiki pages) and reorder siblings with one click' },
            { title: 'Collaborative block editor', body: 'Type / to insert headings, callouts, code blocks, tables, checklists, images or video embeds, with live multi-user editing for your team' },
            { title: 'Table of contents and search', body: 'Any wiki page with three or more headings automatically gets a sidebar table of contents, full-text site search and inclusion in sitemap.xml' },
            { title: 'Tags and SEO fields', body: 'Add up to 10 tags per page, an excerpt (up to 400 chars), a custom SEO title (70 chars) and meta description (200 chars)' },
          ],
          links: [
            { href: '/en/blog/website-for-discord-server', label: 'Launch your full Discord server website with Kotbo' },
          ],
        },
        {
          h2: 'Pulling up guides in chat with /wiki',
          body: 'Members and moderators do not need to leave Discord to share the right guide when a question comes up in support or general chat',
          commands: [
            { name: '/wiki page:<title or keywords>', body: 'Autocompletes published public wiki pages and posts an embed with an excerpt and an Open on the website button, or returns up to 5 full-text matches' },
          ],
          points: [
            'Only pages set to Public ever appear in /wiki autocomplete or search results, so staff-only handbooks stay hidden',
            'You can optionally bind a Discord channel in site settings to announce whenever a new public wiki page is published',
          ],
        },
        {
          h2: 'Starter wiki structure to copy',
          body: 'Use this five-section layout as a starting template for gaming communities, SaaS products or mod teams',
          table: {
            caption: 'Recommended page tree and visibility setup for a Discord server wiki',
            headers: ['Root page', 'Subpages', 'Visibility', 'Tags'],
            rows: [
              ['Getting started', 'Profile setup, Channel tour, FAQ', 'Public', 'onboarding, faq'],
              ['Server rules & appeals', 'Sanction examples, How ban appeals work', 'Public', 'rules, safety'],
              ['Server systems', 'XP & leveling, Clans, Shop guide', 'Public', 'systems, xp'],
              ['Events & tournaments', 'Monthly schedule, Prize rules', 'Server members', 'events'],
              ['Staff handbook', 'Ticket triage, Escalation steps', 'Staff only', 'internal, staff'],
            ],
          },
        },
        {
          h2: 'Visibility, writers and version history',
          body: 'Every wiki page carries its own access rule, draft workflow and rollback history',
          steps: [
            { title: 'Set page visibility', body: 'Mark each page Public (indexed by search engines), Server members (Discord login required), Specific roles, or Staff only' },
            { title: 'Assign wiki writer roles', body: 'Pick up to 25 Discord roles in Website Settings so trusted writers can edit wiki pages without accessing moderation or server config' },
            { title: 'Preview or schedule releases', body: 'Draft edits stay separate from the live page; generate a private noindex preview link or schedule publication up to 366 days ahead' },
            { title: 'Restore past revisions', body: 'Every publish saves a snapshot (up to 100 revisions per page) so you can inspect or restore an earlier version anytime' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I make a wiki for my Discord server?',
          a: 'Discord has no native wiki tool beyond forum channels and pinned messages. With Kotbo Plus, enable Community website and Website wiki, build your page tree in the editor and publish it under /s/your-server/wiki',
        },
        {
          q: 'Will search engines index my Kotbo server wiki?',
          a: 'Yes for pages set to Public visibility once your site is published: Kotbo renders server-side HTML and lists public wiki pages in sitemap.xml. Member, role and staff pages stay noindex',
        },
        {
          q: 'How does the /wiki command work on Discord?',
          a: 'Run /wiki and pick a page from autocomplete or enter keywords in the page option. Kotbo replies with an embed linking straight to that page, or up to 5 public search matches',
        },
        {
          q: 'Can community helpers edit the wiki without full dashboard access?',
          a: 'Yes. In Website Settings, add up to 25 Discord roles under wiki editors. Members with those roles can write and publish wiki pages without access to tickets, bans or logs',
        },
        {
          q: 'Can restricted staff wiki pages leak in /wiki search?',
          a: 'No. The /wiki command, anonymous site search and sitemap only query Public pages. Restricted pages check Discord login and current server roles on every request',
        },
      ],
    },
  },
};
