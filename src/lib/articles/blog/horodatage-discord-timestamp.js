/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'horodatage-discord-timestamp', en: 'discord-timestamp-format' },
  date: '2027-01-15',
  author: 'Kotbo',
  modules: ['embed_builder'],
  series: 'discord',
  text: {
    fr: {
      title: 'Horodatage Discord : syntaxe <t:unix:R> et tous les formats',
      h1: 'Horodatage Discord : utiliser <t:unix:R> et tous les styles de date automatiques',
      description:
        'Comment écrire un horodatage Discord dynamique (<t:unix:R>) : les 7 formats de date et d’heure automatiques, exemples à copier et outil gratuit.',
      lead: 'Annoncer « rendez-vous samedi à 21 h » crée toujours un décalage entre membres en France, au Québec ou en Afrique de l’Ouest. Avec l’horodatage natif de Discord (<t:unix:R>), chaque lecteur voit la date et l’heure converties dans son propre fuseau horaire et sa propre langue, sans aucun bot requis',
      tldr: 'La balise <t:SECONDES_UNIX:STYLE> transforme n’importe quel timestamp Unix en date locale automatique pour chaque membre. Utilise :R pour un compte à rebours dynamique (« dans 2 heures »), :F pour la date et l’heure complètes, ou :t pour l’heure courte, dans un message, une bio ou un embed Kotbo',
      sections: [
        {
          h2: 'Comment fonctionne la balise <t:unix:R>',
          body: 'Un horodatage Discord s’écrit entre chevrons avec la lettre t en minuscule, le timestamp Unix en secondes, puis une lettre de style après deux-points. Si tu ne mets pas la lettre de style (<t:1800000000>), Discord applique le format :f par défaut. L’avantage vient du fonctionnement côté client : ton message stocke une seconde UTC fixe, et l’application Discord de chaque membre l’affiche selon l’horloge et la langue de son appareil',
          points: [
            'La lettre t en début de balise est obligatoire en minuscule (<t:...>, pas <T:...>) ; en revanche la lettre de style à la fin est sensible à la casse (:f et :F donnent deux rendus différents)',
            'Le timestamp doit être en secondes (10 chiffres pour les années actuelles), jamais en millisecondes (13 chiffres)',
            'Si le membre change la langue de son client Discord, les noms de jours, de mois et le format 12 h / 24 h suivent automatiquement',
          ],
        },
        {
          h2: 'Les 7 styles d’horodatage Discord',
          body: 'Discord propose sept styles standards couvrant l’heure seule, la date seule, la date complète et le décompte relatif en temps réel',
          table: {
            caption: 'Liste complète des styles d’horodatage Discord',
            headers: ['Code', 'Style', 'Exemple à copier', 'Rendu typique (FR)'],
            rows: [
              [':t', 'Heure courte', '<t:1798747200:t>', '21:00'],
              [':T', 'Heure avec secondes', '<t:1798747200:T>', '21:00:00'],
              [':d', 'Date courte', '<t:1798747200:d>', '31/12/2026'],
              [':D', 'Date longue', '<t:1798747200:D>', '31 décembre 2026'],
              [':f', 'Date longue et heure courte (défaut)', '<t:1798747200:f>', '31 décembre 2026 21:00'],
              [':F', 'Date et heure complètes', '<t:1798747200:F>', 'jeudi 31 décembre 2026 21:00'],
              [':R', 'Relatif (compte à rebours)', '<t:1798747200:R>', 'dans 4 jours / il y a 2 heures'],
            ],
          },
          links: [
            { href: '/outils/timestamp-discord', label: 'Générer et copier un timestamp avec notre outil gratuit' },
          ],
        },
        {
          h2: 'Obtenir le bon timestamp Unix',
          body: 'Tu n’as pas besoin de calculer des secondes depuis le 1er janvier 1970 à la main. La méthode la plus rapide consiste à utiliser un générateur dans ton navigateur, qui part de ton heure locale pour éviter toute erreur de décalage UTC',
          steps: [
            {
              title: 'Ouvre le générateur de timestamp',
              body: 'Choisis ta date et ton heure locales ou clique sur un raccourci (+1 heure, demain 21 h, +7 jours)',
            },
            {
              title: 'Copie la variante adaptée',
              body: 'Associe souvent deux formats sur la même ligne, par exemple « Début le <t:1798747200:F> (<t:1798747200:R>) » pour donner à la fois l’heure exacte et le décompte',
            },
            {
              title: 'Colle le code dans Discord',
              body: 'Discord transforme instantanément la balise dès l’envoi du message ; avant d’envoyer, tu vois le code brut dans la zone de saisie',
            },
          ],
        },
        {
          h2: 'Où coller un timestamp sur Discord',
          body: 'La syntaxe <t:unix:style> marche presque partout où Discord accepte du texte, mais pas dans tous les champs système',
          items: [
            {
              title: 'Messages, fils et forums',
              body: 'Fonctionne dans tous les salons textuels, les fils de discussion et les posts de forum, y compris dans une liste ou en gras (**<t:1798747200:R>**)',
            },
            {
              title: 'Embeds et webhooks',
              body: 'Fonctionne dans la description et dans les champs (fields) d’un embed. En revanche, le titre et le pied de page (footer) d’un embed affichent la balise brute sans la convertir',
            },
            {
              title: 'Profil et bio de serveur',
              body: 'Fonctionne dans la section « À propos de moi » du profil utilisateur, ce qui est pratique pour afficher une date de disponibilité ou de retour',
            },
            {
              title: 'Champs qui ne convertissent pas',
              body: 'Les noms de salons, les noms de rôles, les titres d’embed et les libellés de boutons n’interprètent pas <t:...>',
            },
          ],
          links: [
            { href: '/blog/mise-en-forme-texte-discord', label: 'Combiner timestamps, titres et liens masqués en Markdown' },
          ],
        },
        {
          h2: 'Convertir une date avec Kotbo',
          body: 'Si tu es déjà dans Discord et que tu veux convertir une date ou créer une annonce sans ouvrir un nouvel onglet, Kotbo intègre une commande dédiée et prend en charge les timestamps dans ses modules de publication',
          commands: [
            {
              name: '/epoch value:<timestamp ou YYYY-MM-DD>',
              body: 'Convertit un timestamp Unix en date lisible ou une date YYYY-MM-DD en balise <t:...:F> prête à copier. Sans option, /epoch renvoie le timestamp Unix actuel',
            },
            {
              name: '/say titre:<titre> message:<texte>',
              body: 'Publie ton annonce avec des balises <t:unix:R> directement dans un embed ou un message du bot',
            },
          ],
          points: [
            'Dans le module Créateur d’embeds (Messages enrichis sur dash.kotbo.fr), colle tes balises <t:unix:R> dans la description ou les champs, puis complète avec le champ Timestamp natif du pied de page si besoin',
            'Pour tes annonces récurrentes dans Tâches planifiées, pense à régler le fuseau horaire du serveur via /setup afin que les heures d’envoi suivent ton fuseau local',
          ],
          links: [
            { href: '/blog/creer-embed-discord', label: 'Préparer une annonce avec le créateur d’embeds Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment faire un compte à rebours en direct sur Discord ?',
          a: 'Utilise le format relatif :R, par exemple <t:1798747200:R>. Discord affiche « dans 3 jours », puis « dans 2 heures », puis « il y a 5 minutes » automatiquement sans modifier le message',
        },
        {
          q: 'Pourquoi mon horodatage Discord affiche la mauvaise date ou reste en texte brut ?',
          a: 'Deux causes fréquentes : le nombre est en millisecondes (13 chiffres au lieu de 10) ce qui projette la date en l’an 58000, ou tu as collé la balise dans un titre d’embed ou un footer où Discord ne les convertit pas',
        },
        {
          q: 'Quel format d’horodatage utiliser par défaut sans lettre à la fin ?',
          a: 'Si tu écris <t:1798747200> sans lettre de style, Discord applique automatiquement le style :f (date longue et heure courte)',
        },
        {
          q: 'Les membres voient-ils vraiment l’heure dans leur propre fuseau horaire ?',
          a: 'Oui. Le nombre Unix correspond à un instant universel en UTC, et chaque application Discord le traduit automatiquement selon le fuseau horaire et la langue de l’appareil du lecteur',
        },
      ],
    },
    en: {
      title: 'Discord Timestamp Format: <t:unix:R> & All 7 Styles',
      h1: 'Discord timestamp format: how <t:unix:R> and automatic local dates work',
      description:
        'Learn the Discord timestamp format (<t:unix:R>) with all 7 date and time styles, copyable countdown tags, common mistakes and a free generator.',
      lead: 'Writing “event starts Saturday at 8 PM” always creates confusion across time zones. With Discord’s built-in timestamp syntax (<t:unix:R>), every member sees the date and time converted automatically to their own local clock and language, with no bot required',
      tldr: 'Wrap Unix seconds in <t:UNIX_SECONDS:STYLE> to render dynamic dates in Discord. Use :R for a live countdown (“in 2 hours”), :F for the full weekday, date and time, or :t for a short clock time inside messages, bios, or Kotbo embeds',
      sections: [
        {
          h2: 'How <t:unix:R> adjusts to every timezone',
          body: 'A Discord timestamp starts with <t:, followed by a Unix epoch timestamp in seconds, an optional colon and single-letter style code, and a closing >. If you omit the style letter (<t:1800000000>), Discord defaults to :f. Because the timestamp stores a fixed UTC second, each member’s Discord client converts it to their device’s timezone and locale automatically',
          points: [
            'The leading t must be lowercase (<t:...>, not <T:>), while the trailing style letter is case-sensitive (:f and :F produce different outputs)',
            'Always pass Unix seconds (10 digits for current years), never JavaScript milliseconds (13 digits)',
            'Month names, weekday names, and 12-hour vs 24-hour clocks follow each reader’s Discord language settings',
          ],
        },
        {
          h2: 'All 7 Discord timestamp styles',
          body: 'Discord supports seven core timestamp styles covering short times, dates, combined date-time formats, and live relative countdowns',
          table: {
            caption: 'All seven Discord timestamp format codes',
            headers: ['Style', 'Name', 'Copyable tag', 'Example output (EN)'],
            rows: [
              [':t', 'Short Time', '<t:1798747200:t>', '9:00 PM'],
              [':T', 'Medium Time', '<t:1798747200:T>', '9:00:00 PM'],
              [':d', 'Short Date', '<t:1798747200:d>', '12/31/2026'],
              [':D', 'Long Date', '<t:1798747200:D>', 'December 31, 2026'],
              [':f', 'Long Date, Short Time (default)', '<t:1798747200:f>', 'December 31, 2026 at 9:00 PM'],
              [':F', 'Full Date, Short Time', '<t:1798747200:F>', 'Thursday, December 31, 2026 at 9:00 PM'],
              [':R', 'Relative Time', '<t:1798747200:R>', 'in 4 days / 2 hours ago'],
            ],
          },
          links: [
            { href: '/en/tools/discord-timestamp-generator', label: 'Build and copy timestamps in our free Discord Timestamp Generator' },
          ],
        },
        {
          h2: 'Getting the right Unix seconds',
          body: 'You never need to calculate seconds since January 1, 1970 by hand. Using a browser-based generator reads your local timezone directly so you avoid daylight-saving or UTC offset math',
          steps: [
            {
              title: 'Pick your local date and time',
              body: 'Select the date and clock time in your browser or use a quick preset (+1 hour, Tomorrow 9 PM, +7 days)',
            },
            {
              title: 'Pair full date with relative time',
              body: 'Combining two tags on one line, such as “Starts <t:1798747200:F> (<t:1798747200:R>)”, gives readers both the exact calendar date and a live countdown',
            },
            {
              title: 'Paste straight into Discord',
              body: 'The compose box shows the raw tag while typing and renders the local timestamp as soon as you hit Enter',
            },
          ],
        },
        {
          h2: 'Where Discord timestamps work',
          body: 'Dynamic <t:unix:style> tags work in most chat surfaces, though a few Discord UI fields still render raw text',
          items: [
            {
              title: 'Messages, threads and forum posts',
              body: 'Works in every text channel, thread, and forum post, including inside lists or bold formatting (**<t:1798747200:R>**)',
            },
            {
              title: 'Embed descriptions and fields',
              body: 'Renders inside embed descriptions and field values. Embed titles and footers do not parse <t:...> tags and display them as raw text',
            },
            {
              title: 'User bio and server profiles',
              body: 'Works inside the About Me bio field, useful for listing stream schedules or staff time-off return dates',
            },
            {
              title: 'Places that ignore timestamps',
              body: 'Channel names, role names, button labels, and embed titles print the raw code without converting it',
            },
          ],
          links: [
            { href: '/en/blog/discord-text-formatting', label: 'Combine timestamps with headers and masked links in Markdown' },
          ],
        },
        {
          h2: 'Converting dates inside Discord',
          body: 'If you are already inside Discord and want a Unix tag quickly without switching tabs, Kotbo includes a slash command and renders timestamps inside its publishing tools',
          commands: [
            {
              name: '/epoch value:<timestamp or YYYY-MM-DD>',
              body: 'Converts Unix seconds to a Discord date tag or converts a YYYY-MM-DD date into <t:...:F>. Run /epoch with no option to grab the current Unix timestamp',
            },
            {
              name: '/say',
              body: 'Publishes an announcement containing <t:unix:R> tags in any text channel as plain text or an embed',
            },
          ],
          points: [
            'In Kotbo’s Rich messages page (Embed builder on dash.kotbo.fr), paste <t:unix:R> inside descriptions or fields, and toggle the built-in footer timestamp when needed',
            'When scheduling repeating posts under Scheduled tasks, set your server time zone in /setup so scheduled hours align with your local clock',
          ],
          links: [
            { href: '/en/blog/discord-embed-builder', label: 'Build and edit Discord embeds visually with Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do you make a live countdown in Discord?',
          a: 'Use the :R relative style, such as <t:1798747200:R>. Discord updates it automatically from “in 3 days” to “in 2 hours” and “5 minutes ago” without editing the message',
        },
        {
          q: 'Why does my Discord timestamp show a weird year or stay as raw text?',
          a: 'A 13-digit millisecond timestamp pushes the date tens of thousands of years into the future, so divide by 1,000 for 10-digit seconds. If it stays raw text, check that you did not place it in an embed title, footer, or channel name',
        },
        {
          q: 'What happens if I leave out the style letter in <t:unix>?',
          a: 'Discord defaults to the :f format, displaying the long date and short time in each reader’s local format',
        },
        {
          q: 'Do Discord timestamps automatically adjust for daylight saving time?',
          a: 'Yes, for a fixed Unix second in the future, each reader’s device calculates whether daylight saving applies in their timezone on that exact date',
        },
      ],
    },
  },
};
