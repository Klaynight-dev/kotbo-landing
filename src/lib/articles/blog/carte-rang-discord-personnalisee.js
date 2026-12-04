/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'carte-rang-discord-personnalisee', en: 'custom-discord-rank-card' },
  date: '2027-01-16',
  author: 'Kotbo',
  modules: ['leveling'],
  series: 'community',
  text: {
    fr: {
      title: 'Carte de rang Discord personnalisée : guide complet',
      h1: 'Personnaliser une carte de rang Discord avec /rank et le dashboard Kotbo',
      description:
        'Personnaliser sa carte de rang Discord gratuitement : fonds, polices, cadres d’avatar, motifs, barre d’XP, emojis et badges de succès avec Kotbo.',
      lead: 'Sur un serveur avec un système d’XP, la carte /rank devient vite la carte de visite des membres actifs. Quand tout le monde reçoit exactement le même rectangle sombre, plus personne ne la regarde passé le niveau 10. Voici comment Discord gère (ou non) les profils de progression, et tout ce que tes membres peuvent modifier gratuitement sur leur carte de rang Kotbo',
      tldr: 'Discord n’a ni XP ni carte de rang native. Avec Kotbo (gratuit), chaque membre tape /rank puis clique sur « Modifier ma carte » vers dash.kotbo.fr/me pour personnaliser gratuitement son fond (16 dégradés), sa police (8 choix), son cadre d’avatar (8 styles), son motif, sa barre d’XP, jusqu’à 3 emojis et 3 badges de succès',
      sections: [
        {
          h2: 'Discord ne propose pas de carte de rang',
          body: 'Sur Discord, un membre peut personnaliser son profil global ou serveur avec Nitro (bannière, thème, décoration d’avatar), mais la plateforme ne compte aucune XP et ne génère aucune carte de niveau. Sans bot, personne ne voit son classement ni ce qu’il manque pour passer au palier suivant. Avec Kotbo, la génération de carte de rang et sa personnalisation sont incluses gratuitement dans le module Leveling & XP',
          points: [
            'L’XP, le niveau et la position au classement restent propres à chaque serveur',
            'L’apparence de la carte de rang suit ton compte Discord sur tous les serveurs équipés de Kotbo',
            'La pastille de statut affichée sur l’avatar respecte le choix de confidentialité de présence du membre',
          ],
          links: [
            { href: '/blog/systeme-niveaux-xp-discord', label: 'Mettre en place le module Niveaux & XP sur ton serveur' },
          ],
        },
        {
          h2: 'Ouvrir et éditer sa carte avec /rank',
          body: 'Tout membre peut afficher sa progression ou celle d’un autre joueur dans le salon, puis ouvrir l’éditeur visuel sans autorisation spéciale du staff',
          commands: [
            {
              name: '/rank',
              body: 'Génère ta carte de rang au format PNG (934×282) avec ton niveau, ton classement serveur, l’XP en cours et l’XP restante avant le prochain palier. Un bouton « Modifier ma carte » mène directement à dash.kotbo.fr/me',
            },
            {
              name: '/rank membre:<membre>',
              body: 'Affiche la carte de rang d’un autre membre du serveur, sans le bouton d’édition personnel',
            },
          ],
          steps: [
            {
              title: 'Lance /rank sur Discord',
              body: 'Vérifie que le module Leveling & XP est activé sur le serveur, puis clique sur « Modifier ma carte » sous ton image',
            },
            {
              title: 'Règle tes options avec aperçu en direct',
              body: 'Sur dash.kotbo.fr/me, chaque clic met à jour l’aperçu réel généré par le bot avec ton pseudo et ta progression sur le serveur sélectionné',
            },
            {
              title: 'Enregistre une fois pour tous tes serveurs',
              body: 'La mise à jour s’applique dès le prochain /rank, avec au plus une minute de cache entre le dashboard et le bot',
            },
          ],
        },
        {
          h2: 'Fonds, polices, cadres et barre d’XP',
          body: 'Kotbo utilise des dégradés vectoriels et des polices embarquées plutôt que des URL d’images externes, ce qui garantit un rendu net à chaque taille, zéro lien cassé et aucune image à modérer pour le staff',
          items: [
            {
              title: '16 fonds dégradés',
              body: 'Dix fonds ouverts dès le départ (Kotbo, Minuit, Coucher de soleil, Forêt, Cramoisi, Aurore, Or, Monochrome, Océan, Bonbon) et six fonds débloqués par des succès comme Sommet (niveau 100) ou Champion (premier d’un serveur d’au moins 10 membres)',
            },
            {
              title: '8 polices pour le pseudo',
              body: 'Par défaut (DejaVu Sans, qui couvre aussi cyrillique et diacritiques rares), Lato, Poppins, Barlow, Kanit, PT Serif, Arvo et Space Mono. L’aperçu affiche chaque nom dans sa vraie police',
            },
            {
              title: '8 cadres d’avatar et 7 motifs de fond',
              body: 'Quatre cadres ouverts à tous (Classique, Double anneau, Segments, Halo) plus Lauriers (niveau 50), Prisme, Couronne et Radar ; sept options de motif dont Aucun, Grille, Points, Diagonales, Hexagones, Constellation et Circuit',
            },
            {
              title: '3 styles de barre d’XP',
              body: 'Choisis entre barre Pleine, Segmentée ou Rayée, assortie automatiquement au dégradé d’accent du fond sélectionné',
            },
          ],
          links: [
            { href: '/outils/courbe-xp-discord', label: 'Simuler la courbe d’XP avec le calculateur Kotbo' },
          ],
        },
        {
          h2: 'Succès, badges et titre sous le pseudo',
          body: 'En plus des éléments purement visuels, la page recense 16 succès débloqués automatiquement par ton activité ou attribués par l’équipe Kotbo. Chaque succès débloqué donne accès à de nouveaux éléments de décor, à des badges et à un titre coloré',
          points: [
            'Jusqu’à 3 badges affichés au-dessus de la barre de progression, dans l’ordre où tu les sélectionnes',
            'Un titre au choix sous le pseudo à la place du @pseudo classique, teinté selon le palier du succès (bronze, argent, or ou Kotbo)',
            'Jusqu’à 3 emojis à choisir parmi un catalogue fixe de 20 icônes Twemoji (🔥, ⚡, 🎮, 🌙, 🦊…) placées à droite du titre ou du pseudo',
            'Des paliers de serveur accessibles à tous les membres : Habitué (niveau 25), Vétéran (niveau 50), Légende (niveau 100), Numéro un, Apprécié (50 points de réputation), Étoile (10 messages sur un starboard) et Aventurier (50 quêtes)',
          ],
        },
        {
          h2: 'Exemple de configuration lisible',
          body: 'Empiler motif dense, police lourde, trois emojis et trois badges peut charger la carte si les contrastes ne suivent pas. Voici trois combinaisons testées qui restent lisibles dans Discord sur mobile comme sur ordinateur',
          table: {
            caption: 'Trois combinaisons équilibrées pour une carte de rang /rank',
            headers: ['Profil', 'Fond + motif', 'Police + barre', 'Détails'],
            rows: [
              ['Sobre et net', 'Monochrome + Grille', 'Barlow + Pleine', 'Cadre Classique, aucun emoji, 1 badge max'],
              ['Serveur gaming', 'Aurore + Hexagones', 'Kanit + Segmentée', 'Cadre Segments, emojis 🎮 ⚡, titre Habitué'],
              ['Vétéran du serveur', 'Minuit + Constellation', 'Poppins + Rayée', 'Cadre Lauriers (niv. 50), badges Vétéran + Étoile'],
            ],
          },
          links: [
            { href: '/blog/quitter-mee6-sans-perdre-niveaux', label: 'Migrer depuis MEE6 ou DraftBot sans perdre ses niveaux' },
          ],
        },
      ],
      faq: [
        {
          q: 'La personnalisation de la carte de rang est-elle payante sur Kotbo ?',
          a: 'Non. Le module Leveling & XP et l’éditeur de carte de rang sur dash.kotbo.fr/me sont entièrement gratuits, contrairement à d’autres bots qui réservent la carte à un abonnement',
        },
        {
          q: 'Peut-on mettre une image de fond personnalisée via URL ?',
          a: 'Non. Pour garantir la netteté et éviter la modération d’images importées par les membres, la carte utilise un catalogue de 16 fonds dégradés et 7 motifs tracés côté serveur',
        },
        {
          q: 'Ma carte change-t-elle sur tous mes serveurs ?',
          a: 'Oui. Le style choisi sur dash.kotbo.fr/me te suit sur tous les serveurs qui utilisent Kotbo, tandis que ton niveau, ton XP et ton rang restent propres à chaque serveur',
        },
        {
          q: 'Comment débloquer le cadre Lauriers ou le fond Sommet ?',
          a: 'Le cadre Lauriers se débloque au niveau 50 sur un serveur, et le fond Sommet au niveau 100. La progression de chaque succès apparaît directement sous sa carte dans dash.kotbo.fr/me',
        },
        {
          q: 'Pourquoi mon changement ne s’affiche-t-il pas tout de suite sur Discord ?',
          a: 'Après avoir cliqué sur Enregistrer la carte, le bot garde un cache de 60 secondes maximum. Relance /rank après une minute si l’ancienne carte apparaît encore',
        },
      ],
    },
    en: {
      title: 'Custom Discord Rank Card: Backgrounds, Fonts & Badges',
      h1: 'How to customize a Discord rank card with backgrounds, fonts and badges',
      description:
        'Customize your Discord rank card for free: pick backgrounds, fonts, avatar frames, patterns, XP bar styles, emojis and earned badges with Kotbo.',
      lead: 'On an active Discord server, the /rank card quickly becomes how members show off their progress. When everyone gets the exact same plain dark rectangle, people stop running the command after level 10. Here is what Discord supports natively, and how members can customize their own rank card for free in Kotbo',
      tldr: 'Discord has no built-in XP or rank card. With Kotbo’s free Leveling module, members run /rank and click “Edit my card” to open dash.kotbo.fr/me, where they pick from 16 gradient backgrounds, 8 username fonts, 8 avatar frames, 7 patterns, 3 XP bar styles, up to 3 curated emojis and up to 3 achievement badges',
      sections: [
        {
          h2: 'Why Discord has no native rank card',
          body: 'Discord lets Nitro subscribers decorate their profile with banners and avatar frames, yet Discord never tracks XP, levels or server activity rankings. Generating a visual progress bar and rank card always comes from a bot. In Kotbo, both the Leveling & XP module and rank card customization are completely free for every member',
          points: [
            'Level, XP and server rank stay isolated per server',
            'Your chosen card style follows your Discord account across every server running Kotbo',
            'The online status dot respects your server presence privacy choice',
          ],
          links: [
            { href: '/en/blog/discord-leveling-system-bot', label: 'Set up the free Leveling & XP module on your server' },
          ],
        },
        {
          h2: 'Viewing and editing your card',
          body: 'Any server member can check their progress or someone else’s in chat, then jump straight into the visual card customizer without asking staff for permissions',
          commands: [
            {
              name: '/rank',
              body: 'Renders your 934×282 PNG rank card showing current level, server rank, progress bar and remaining XP to the next level, with an “Edit my card” button linking to dash.kotbo.fr/me',
            },
            {
              name: '/rank (with optional membre option)',
              body: 'Displays another member’s rank card on the server without showing a personal edit button',
            },
          ],
          steps: [
            {
              title: 'Run /rank in Discord',
              body: 'Once Leveling & XP is enabled on the server, click the “Edit my card” button below your own rank card',
            },
            {
              title: 'Tweak options with live bot preview',
              body: 'On dash.kotbo.fr/me, each change triggers a real preview rendered by the bot using your display name and progress on the selected server',
            },
            {
              title: 'Save once for every server',
              body: 'Your design applies across all servers using Kotbo within at most a 60-second cache window',
            },
          ],
        },
        {
          h2: 'Backgrounds, fonts, frames and bars',
          body: 'Instead of letting members upload external image URLs that break or need staff moderation, Kotbo paints every background, pattern and frame directly on the bot canvas so cards stay sharp on desktop and mobile',
          items: [
            {
              title: '16 gradient backgrounds',
              body: 'Ten presets are open immediately (Kotbo, Midnight, Sunset, Forest, Crimson, Aurora, Gold, Monochrome, Ocean, Candy) and six open through achievements such as Summit (level 100) and Champion (#1 on a 10+ member server)',
            },
            {
              title: '8 username fonts',
              body: 'Default (DejaVu Sans, covering non-Latin scripts and rare diacritics), Lato, Poppins, Barlow, Kanit, PT Serif, Arvo and Space Mono, each previewed in its own typeface',
            },
            {
              title: '8 avatar frames and 7 background patterns',
              body: 'Four open frames (Classic, Double ring, Segments, Glow) plus Laurels (level 50), Prism, Crown and Radar; seven pattern options including None, Grid, Dots, Diagonals, Hexagons, Constellation and Circuit',
            },
            {
              title: '3 XP progress bar styles',
              body: 'Switch between Solid, Segmented or Striped bars, automatically tinted to match your chosen background’s accent gradient',
            },
          ],
          links: [
            { href: '/en/tools/discord-xp-calculator', label: 'Preview level pacing with the Discord XP calculator' },
          ],
        },
        {
          h2: 'Badges, titles and curated emojis',
          body: 'Kotbo tracks 16 achievements across server activity and community milestones. Earning an achievement opens new cosmetics and lets you display proof right on your card',
          points: [
            'Up to 3 achievement badges pinned above your XP bar in the order you pick',
            'One earned title placed under your display name in place of your @username, colored by achievement tier',
            'Up to 3 emojis chosen from a curated set of 20 Twemoji icons (🔥, ⚡, 🎮, 🌙, 🦊 and more) rendered cleanly next to your handle or title',
            'Member milestones you can earn on any server: Regular (level 25), Veteran (level 50), Legend (level 100), Number one, Appreciated (50 reputation), Star (10 starboard messages) and Adventurer (50 quests)',
          ],
        },
        {
          h2: 'Example setups that stay easy to read',
          body: 'Combining heavy patterns, serif type, three emojis and three badges can crowd smaller phone screens. These three preset combinations keep contrast clear in Discord',
          table: {
            caption: 'Three clean rank card presets to try',
            headers: ['Style', 'Background + pattern', 'Font + bar', 'Accents'],
            rows: [
              ['Minimalist', 'Monochrome + Grid', 'Barlow + Solid', 'Classic frame, no emojis, 1 badge max'],
              ['Gaming community', 'Aurora + Hexagons', 'Kanit + Segmented', 'Segments frame, 🎮 ⚡ emojis, Regular title'],
              ['Server veteran', 'Midnight + Constellation', 'Poppins + Striped', 'Laurels frame (lvl 50), Veteran + Star badges'],
            ],
          },
          links: [
            { href: '/en/blog/leave-mee6-keep-levels', label: 'Import MEE6 or DraftBot levels without resetting XP' },
          ],
        },
      ],
      faq: [
        {
          q: 'Is rank card customization free in Kotbo?',
          a: 'Yes. Leveling & XP and the full rank card customizer on dash.kotbo.fr/me are free for all servers and members',
        },
        {
          q: 'Can members upload a custom background image URL?',
          a: 'No. Kotbo uses 16 built-in gradient backgrounds and 7 canvas patterns so cards never break, stay crisp at 934×282 and never require staff image moderation',
        },
        {
          q: 'Does my rank card carry over across servers?',
          a: 'Yes. Your customization on dash.kotbo.fr/me applies across every server running Kotbo, while your level, XP and rank stay separate per server',
        },
        {
          q: 'How do I get the Laurels frame or Summit background?',
          a: 'Reach level 50 on a server to earn Laurels, and level 100 for Summit. Live progress counters for each achievement appear directly inside dash.kotbo.fr/me',
        },
        {
          q: 'Why didn’t my card update right after saving?',
          a: 'Kotbo caches rank card preferences for up to 60 seconds after saving. Wait a minute and run /rank again if you still see the previous look',
        },
      ],
    },
  },
};
