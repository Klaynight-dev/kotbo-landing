/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'bloquer-liens-discord', en: 'block-links-discord' },
  date: '2027-02-21',
  author: 'Kotbo',
  modules: ['automod'],
  series: 'security',
  text: {
    fr: {
      title: 'Bloquer les liens sur Discord : invitations et liste blanche',
      h1: 'Comment bloquer les liens, invitations et domaines suspects sur Discord (avec liste blanche)',
      description:
        'Bloquer les liens sur Discord : limite de la permission Intégrer des liens, règles AutoMod natives avec liste blanche et filtres anti-arnaque de Kotbo.',
      lead: 'Laisser n’importe quel salon ouvert aux URL attire vite les publicités de serveurs concurrents et les liens de phishing. Couper la permission « Intégrer des liens » ne bloque que l’aperçu visuel, pas l’adresse elle-même. Voici comment bloquer les invitations Discord, les liens externes et les domaines suspects tout en laissant passer tes sites de confiance',
      tldr: 'Pour bloquer les liens sur Discord sans bot, crée une règle de mots-clés personnalisés dans l’AutoMod natif avec *http://* et *https://* et ajoute tes domaines sûrs en liste d’exceptions (100 maximum). Kotbo complète cette règle avec trois niveaux de sévérité, une liste de serveurs partenaires résolue par ID et des flux anti-phishing mis à jour toutes les 6 heures',
      sections: [
        {
          h2: 'Intégrer des liens ne bloque pas les URL',
          body: 'Beaucoup d’admins pensent bloquer les liens en décochant Intégrer des liens dans un salon. En réalité, cette permission masque uniquement la miniature d’aperçu générée par Discord : le lien reste cliquable dans le message',
          points: [
            'Décocher Intégrer des liens n’empêche ni de poster une invitation discord.gg, ni de diffuser un lien de phishing',
            'Pour supprimer ou bloquer un lien avant qu’il s’affiche, il faut passer par AutoMod ou un bot de modération',
            'Un blocage total sans exceptions casse vite l’usage normal : captures d’écran hébergées sur Discord, GIF Tenor ou liens vers un salon du même serveur',
          ],
        },
        {
          h2: 'Bloquer liens et invitations avec AutoMod',
          body: 'L’AutoMod natif de Discord (Paramètres du serveur > Configuration de sécurité > AutoMod) inclut jusqu’à 6 règles de mots-clés personnalisés. Chaque règle accepte jusqu’à 1 000 motifs (60 caractères maximum) et 100 entrées en liste d’exceptions',
          steps: [
            {
              title: 'Crée une règle de mots-clés personnalisés',
              body: 'Dans AutoMod, ouvre Configurer sous Règle de mots-clés personnalisés. Donne-lui un nom clair comme Blocage des liens',
            },
            {
              title: 'Ajoute les motifs d’URL et d’invitations',
              body: 'Saisis *http://*, *https://*, *discord.gg/* et *discord.com/invite/* dans les mots bloqués. Sans les astérisques, une URL collée à du texte passerait à travers',
            },
            {
              title: 'Remplis la liste blanche (Autoriser)',
              body: 'Ajoute tes domaines autorisés dans le champ Autoriser des mots ou phrases, par exemple *youtube.com/*, *github.com/* ou *tenor.com/*',
            },
            {
              title: 'Exempte tes salons de partage',
              body: 'Tu peux exempter jusqu’à 20 rôles et 50 salons par règle, comme #partage-liens ou #ressources, pour éviter de bloquer les membres utiles',
            },
          ],
        },
        {
          h2: 'Où l’AutoMod natif montre ses limites',
          body: 'Une règle de mots-clés statique arrête les URL classiques, mais elle reste aveugle face aux contournements courants et demande un entretien constant de la liste blanche',
          points: [
            'Aucune base de domaines de phishing : un lien d’arnaque sur un domaine neuf ou déguisé avec des caractères ressemblants passe si tu autorises les liens externes',
            'Impossible de distinguer le serveur visé par une invitation sans résoudre le code : avec une simple règle texte, autoriser un partenaire oblige à maintenir chaque code d’invitation à la main',
            'Les liens ou invitations cachés dans un embed, un bouton ou un message transféré depuis un autre serveur échappent aux règles simples',
            'L’AutoMod natif bloque tout le message ou le laisse passer, sans pouvoir masquer uniquement le lien dans une phrase utile',
          ],
          links: [
            { href: '/blog/automod-discord-anti-spam', label: 'Configurer l’ensemble des filtres AutoMod dans Kotbo' },
          ],
        },
        {
          h2: 'Les trois niveaux de liens dans Kotbo',
          body: 'Dans Protection > Filtres, le bloc Liens et invitations crée et synchronise la règle native Discord tout en gérant les exceptions internes propres à Discord selon trois niveaux',
          table: {
            caption: 'Niveaux du filtre de liens Kotbo (Sécurité > Filtres)',
            headers: ['Niveau', 'Ce qui est bloqué', 'Ce qui passe d’office'],
            rows: [
              ['0 · Invitations', 'Uniquement discord.gg/* et discord.com/invite/*', 'Tous les autres liens web, GIF et médias'],
              ['1 · Liens externes', 'Invitations et URL externes hors liste blanche', 'Liens internes Discord (salons, événements, CDN), Tenor, Giphy, Klipy et ta liste blanche'],
              ['2 · Tous les liens', 'Toutes les URL, y compris liens Discord et GIF', 'Uniquement les domaines ajoutés dans ta liste blanche'],
            ],
          },
          points: [
            'Chaque lien bloqué peut déclencher une suppression avec avertissement, une suppression silencieuse, ou une censure qui republie le message en masquant seulement le lien',
            'L’onglet Simulateur te laisse tester une phrase contenant un lien face à ta liste blanche avant d’enregistrer',
          ],
        },
        {
          h2: 'Invitations et domaines suspects',
          body: 'Au-delà du blocage générique d’URL, deux protections gratuites de Kotbo ciblent les vecteurs de raid et d’arnaque',
          items: [
            {
              title: 'Filtre Autres serveurs (blacklist ou whitelist)',
              body: 'Kotbo résout la cible réelle des invitations (y compris ptb., canary., les embeds, les boutons et les messages transférés) pour bloquer ou autoriser jusqu’à 25 serveurs par ID plutôt que par code jetable',
            },
            {
              title: 'Filtre anti-arnaque et domaines jumeaux',
              body: 'Activé avec /protection scam activer, il compare les domaines aux flux communautaires actualisés toutes les 6 heures et repère le punycode ou les lettres cyrilliques et grecques imitant Discord ou Steam',
            },
          ],
          commands: [
            {
              name: '/protection scam activer',
              body: 'Active le filtre anti-arnaque avec les options action (supprimer, avertir, timeout ou bannir), salon-alertes et images (Kotbo Vision)',
            },
            {
              name: '/protection status',
              body: 'Affiche l’état du filtre anti-arnaque, de Kotbo Vision et des protections actives sur le serveur',
            },
          ],
          links: [
            { href: '/blog/bloquer-arnaques-nitro-phishing-discord', label: 'Détailler la protection contre les faux Nitro et QR codes' },
            { href: '/fonctionnalites/automod-discord', label: 'Voir le module AutoMod complet de Kotbo' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment bloquer tous les liens sauf certains sur Discord ?',
          a: 'Dans l’AutoMod Discord, crée une règle de mots-clés avec *http://* et *https://*, puis ajoute tes domaines autorisés dans la liste d’exceptions (100 maximum). Dans Kotbo, active le filtre Liens au niveau 1 ou 2 et remplis ta liste blanche',
        },
        {
          q: 'Pourquoi les membres arrivent encore à poster des liens sans Intégrer des liens ?',
          a: 'La permission Intégrer des liens retire uniquement la carte d’aperçu sous le message. L’URL reste envoyée et cliquable tant qu’une règle AutoMod ne la bloque pas',
        },
        {
          q: 'Comment bloquer les invitations Discord sauf celle de mon serveur ?',
          a: 'Active le filtre d’invitations dans Kotbo : les invitations vers ton propre serveur passent toujours, et tu peux ajouter jusqu’à 25 serveurs partenaires en liste blanche ou bloquer les serveurs interdits',
        },
        {
          q: 'Les liens vers les GIF Tenor ou les salons Discord sont-ils bloqués ?',
          a: 'Au niveau 1 (Liens externes) de Kotbo, les liens vers tes salons, événements, pièces jointes CDN Discord et GIF (Tenor, Giphy, Klipy) passent d’office. Au niveau 2 (Tous les liens), ils sont bloqués sauf ajout en liste blanche',
        },
        {
          q: 'Comment bloquer un lien d’arnaque tout neuf absent des listes ?',
          a: 'Le filtre anti-arnaque de Kotbo vérifie aussi la ressemblance visuelle du domaine (punycode, homoglyphes, fautes volontaires) ainsi que la tournure des faux giveaways et fausses offres de recrutement',
        },
      ],
    },
    en: {
      title: 'Block Links on Discord: Invites, Scam Domains & Whitelist',
      h1: 'How to block links, Discord invites, and suspicious domains on Discord with a whitelist',
      description:
        'Block links on Discord: why Embed Links fails, setting up native AutoMod link whitelists, and Kotbo’s three link levels plus phishing feed protection.',
      lead: 'Leaving every channel open to URLs quickly attracts server ads and phishing links. Turning off Embed Links only hides link previews, it never stops members from posting the URL itself. Here is how to block Discord invites, unknown links, and scam domains while whitelisting the sites your community actually needs',
      tldr: 'To block links on Discord natively, create a Custom Keyword AutoMod rule blocking *http://* and *https://* and add up to 100 exceptions in its allow list. Kotbo expands on that rule with three strictness tiers, resolved server invite whitelists, and phishing feeds refreshed every 6 hours',
      sections: [
        {
          h2: 'Why Embed Links does not stop URLs',
          body: 'Many server owners disable Embed Links on a channel expecting links to disappear. That permission only strips the preview card below the message: the URL itself still posts and stays clickable',
          points: [
            'Removing Embed Links does not stop discord.gg invites or phishing URLs from landing in chat',
            'Blocking URLs before they appear requires Discord AutoMod or a moderation bot',
            'A blanket link ban without exceptions breaks normal chat fast, including Discord message links, uploaded media CDN links, and Tenor GIFs',
          ],
        },
        {
          h2: 'Block links natively with AutoMod',
          body: 'Discord’s built-in AutoMod (Server Settings > Safety Setup > AutoMod) supports up to 6 custom keyword rules per server, with up to 1,000 keywords (60 characters max each) and up to 100 entries in the allow list',
          steps: [
            {
              title: 'Create a custom keyword rule',
              body: 'Open AutoMod in Server Settings and click Set Up under Custom Keyword Rule. Name it clearly so staff recognize why a message was blocked',
            },
            {
              title: 'Add URL and invite patterns',
              body: 'Add *http://*, *https://*, *discord.gg/*, and *discord.com/invite/* to blocked keywords. Leading and trailing wildcards catch links attached to punctuation or surrounding text',
            },
            {
              title: 'Build your allow list',
              body: 'Enter trusted domains in the Allow words or phrases field, such as *youtube.com/*, *github.com/*, or *tenor.com/*',
            },
            {
              title: 'Exempt media or resource channels',
              body: 'Each rule allows up to 20 exempt roles and 50 exempt channels, which works well for staff roles or a dedicated #links channel',
            },
          ],
        },
        {
          h2: 'Where native link rules fall short',
          body: 'A static keyword filter blocks obvious URLs, yet leaves clear gaps on an active public server',
          points: [
            'No live phishing feed: if you allow normal web links, brand-new scam domains and lookalike URLs slip straight through',
            'No invite resolution: a plain text filter cannot inspect which server an invite code points to, so whitelisting a partner server breaks whenever they rotate invite codes',
            'Hidden links in embeds or forwarded messages: invites inside link buttons, embeds, or forwarded messages bypass basic message-content rules',
            'All-or-nothing blocking: native AutoMod blocks the entire message instead of redacting only the link inside a helpful reply',
          ],
          links: [
            { href: '/en/blog/discord-automod-anti-spam', label: 'How Kotbo’s full AutoMod filters work together' },
          ],
        },
        {
          h2: 'Three link tiers in Kotbo AutoMod',
          body: 'Under Protection > Filters, Kotbo’s Links filter syncs directly with Discord’s native AutoMod rule while giving you three preset strictness levels plus a whitelist',
          table: {
            caption: 'Kotbo link filter strictness levels',
            headers: ['Level', 'What gets blocked', 'What passes automatically'],
            rows: [
              ['0 · Invites', 'discord.gg/* and discord.com/invite/* only', 'All regular web links, Discord links, and GIFs'],
              ['1 · External links', 'Invites plus external URLs not on your whitelist', 'Discord channel/event/CDN links, Tenor, Giphy, Klipy, and your whitelist'],
              ['2 · All links', 'Every URL including internal Discord links and GIFs', 'Only domains listed on your whitelist'],
            ],
          },
          points: [
            'Choose Delete and warn, Delete silently, or Censor, which reposts the member’s message via webhook with only the link redacted',
            'Test sample messages in the built-in Rule Simulator tab against your draft whitelist before saving',
          ],
        },
        {
          h2: 'Invite resolution and scam domains',
          body: 'When you want external links open while blocking unknown servers and phishing, two free Kotbo protections cover what static keywords miss',
          items: [
            {
              title: 'Other-servers invite filter',
              body: 'Kotbo resolves invite targets across discord.gg, ptb/canary links, embeds, buttons, and forwarded messages, letting you whitelist or blacklist up to 25 servers by server ID',
            },
            {
              title: 'Anti-scam feed and lookalike check',
              body: 'Enabled with /protection scam enable, Kotbo checks URLs against community phishing feeds refreshed every 6 hours and flags punycode, Cyrillic/Greek homoglyphs, and brand impersonation',
            },
          ],
          commands: [
            {
              name: '/protection scam enable',
              body: 'Turns on the scam filter with action (delete, warn, timeout, or ban), alert-channel, and images (Kotbo Vision) options',
            },
            {
              name: '/protection status',
              body: 'Displays the current state of the scam filter, Kotbo Vision, and invite guard on your server',
            },
          ],
          links: [
            { href: '/en/blog/block-discord-fake-nitro-scams', label: 'How Kotbo stops fake Nitro links and scam QR codes' },
            { href: '/en/features/discord-automod', label: 'See Kotbo’s Discord AutoMod feature page' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I block all links on Discord except a whitelist?',
          a: 'In Discord AutoMod, create a Custom Keyword Rule with *http://* and *https://* blocked, then add trusted domains to the Allow list (up to 100 entries). With Kotbo, enable the Links filter at level 1 or 2 and list your allowed domains',
        },
        {
          q: 'Why can members still send links when Embed Links is off?',
          a: 'Embed Links only controls whether Discord generates a visual preview below the URL. To block the link text itself, you need an AutoMod keyword rule or a moderation bot',
        },
        {
          q: 'How do I block other Discord server invites but keep my own?',
          a: 'Enable Kotbo’s invite filter: invites to your own server always pass, and you can resolve and whitelist up to 25 partner servers by server ID',
        },
        {
          q: 'Does blocking links also block Tenor GIFs and Discord message links?',
          a: 'Yes if you block *https://* without exceptions. Kotbo’s level 1 (External links) automatically allows Discord channel, event, and attachment links plus Tenor, Giphy, and Klipy GIFs',
        },
        {
          q: 'How does Kotbo catch brand-new scam domains?',
          a: 'Alongside community phishing feeds updated every 6 hours, Kotbo checks for lookalike domains (homoglyphs, punycode, typosquatting) and common fake giveaway or recruitment wording',
        },
      ],
    },
  },
};
