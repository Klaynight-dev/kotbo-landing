/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'serveur-discord-roleplay', en: 'discord-roleplay-server' },
  date: '2027-04-01',
  author: 'Kotbo',
  modules: ['custom_forms', 'auto_thread', 'economy'],
  series: 'community',
  text: {
    fr: {
      title: 'Monter un serveur Discord RP : fiches, fils et économie',
      h1: 'Monter un serveur Discord roleplay : fiches personnage, fils de scènes et économie',
      description:
        'Monter un serveur Discord RP structuré : fiches personnage par formulaire web, scènes isolées dans des fils ou forums, et économie avec monnaie et boutique.',
      lead: 'Un serveur roleplay s’écroule souvent pour deux raisons : les fiches personnage s’entassent en vrac dans un salon impossible à relire, et deux scènes qui se jouent au même endroit finissent par se mélanger. Quelques réglages Discord combinés aux formulaires, fils et économie de Kotbo règlent ces deux goulets dès l’ouverture',
      tldr: 'Sépare strictement les salons HRP et In-RP, collecte les fiches personnage avec les Formulaires personnalisés Kotbo (connexion Discord et logique conditionnelle incluses), isole chaque scène dans un fil ou un post de forum via Auto-thread & salons, et gère la monnaie de ton univers avec Économie & RPG',
      sections: [
        {
          h2: 'Séparer le HRP, les fiches et les scènes',
          body: 'Avant de créer des dizaines de lieux, pose trois zones claires : l’accueil et le Hors-RP (règles, lore, fiches en validation), les lieux In-RP où se jouent les scènes, et l’espace staff. Côté Discord, rappelle-toi qu’un serveur plafonne à 500 salons et 1 000 fils actifs simultanés (les fils archivés ne comptent pas dans la limite)',
          points: [
            'Garde un salon #hrp dédié aux questions rapides pour éviter les parenthèses dans les salons de jeu',
            'Utilise un salon Forum (serveur Communauté requis) pour ranger les fiches validées, avec un tag par faction ou espèce',
            'Limite le nombre de lieux ouverts au lancement : dix lieux actifs valent mieux que quarante rues désertes',
          ],
          links: [
            { href: '/blog/salon-forum-discord', label: 'Structurer un salon forum avec tags et directives' },
          ],
        },
        {
          h2: 'Fiches personnage par formulaire web',
          body: 'Discord ne propose pas de créateur de formulaire complet pour les membres, et les pavés collés dans un salon dépassent vite la limite de 2 000 caractères par message. Avec le module Formulaires personnalisés de Kotbo (page Formulaires sur dash.kotbo.fr, jusqu’à 3 formulaires gratuits), tes joueurs remplissent une vraie fiche guidée en ligne',
          table: {
            caption: 'Modèle de fiche personnage RP prêt à copier dans l’éditeur Kotbo',
            headers: ['Champ du formulaire', 'Type dans Kotbo', 'Réglage conseillé'],
            rows: [
              ['Nom complet et surnom', 'Texte court', 'Obligatoire'],
              ['Faction / Espèce / Classe', 'Choix unique ou liste déroulante', 'Obligatoire, déclenche une logique conditionnelle vers la section dédiée'],
              ['Âge et apparence physique', 'Paragraphe', 'Obligatoire'],
              ['Histoire et objectifs', 'Paragraphe', 'Obligatoire, section séparée pour rester lisible'],
              ['Compétences / Pouvoirs', 'Cases à cocher ou grille', 'Section conditionnelle selon la faction choisie'],
              ['Disponibilités et style de RP', 'Liste déroulante (court, littéraire)', 'Facultatif, aide à former les premiers duos'],
            ],
          },
          links: [
            { href: '/blog/formulaire-candidature-discord', label: 'Créer un formulaire avec logique conditionnelle sur Kotbo' },
          ],
        },
        {
          h2: 'Valider les fiches sans perdre le fil',
          body: 'Active la connexion Discord obligatoire dans les réglages du formulaire pour que chaque soumission soit liée au vrai compte du joueur. Les réponses arrivent dans la liste dédiée du dashboard, loin du défilement du tchat. Une fois relue, copie le résumé validé dans ton forum #fiches-validees et attribue le rôle « Fiche validée » avec /role add pour ouvrir les salons In-RP',
        },
        {
          h2: 'Isoler chaque scène RP dans un fil',
          body: 'Quand deux groupes jouent dans #taverne au même moment, la lecture devient pénible. Le module Auto-thread & salons (gratuit dans Kotbo) propose deux façons propres d’isoler chaque scène sans multiplier les salons',
          steps: [
            { title: 'Option A : fils automatiques sur les messages d’ouverture', body: 'Dans Salons > Fils automatiques, règle un déclencheur sur #taverne ou #place-centrale (par exemple sur un mot-clé ou tous les messages hors fil) avec nommage automatique via {firstLine} ou {displayName} et archivage à 3 jours ou 1 semaine' },
            { title: 'Option B : panneau « Ouvrir une scène »', body: 'Dans Panneaux de discussion, pose un bouton qui demande le titre de la scène et les participants, puis ouvre un fil public ou privé dont l’auteur devient propriétaire' },
            { title: 'Gérer la scène depuis le tchat', body: 'Avec /fil fermer, /fil renommer, /fil ajouter ou /fil verrouiller, les joueurs ferment ou rangent leur scène terminée sans demander à un admin' },
          ],
        },
        {
          h2: 'Ajouter une économie adaptée à l’univers',
          body: 'Pour les serveurs RP qui gèrent des bourses, des commerces ou des licences, le module Économie & RPG de Kotbo (inclus dans Kotbo Plus) s’adapte sans coder. Dans l’onglet Configuration de la page Économie, renomme la monnaie par défaut (« KotboCoins ») avec le nom et l’emoji de ton univers (écus, crédits, capsules)',
          items: [
            { title: 'Revenus encadrés', body: 'Active /daily et /work pour les revenus de base ou coupe les jeux de hasard (/dice, /roulette, /rps, /guess) un par un si tu ne veux pas de gains aléatoires' },
            { title: 'Boutique avec validation staff', body: 'Crée des offres de type Prestation dans /boutique (titre foncier, objet rare, changement de rang) : le paiement est bloqué tant qu’un MJ ne valide pas la commande, et un refus rembourse le joueur' },
            { title: 'Échanges et marché entre joueurs', body: 'Autorise /give-coins avec un plafond par transfert, ou active le module Marché entre membres (/market) pour que les joueurs revendent leurs objets d’inventaire' },
          ],
          links: [
            { href: '/blog/bot-economie-discord', label: 'Configurer la monnaie, la boutique et éviter l’inflation' },
          ],
        },
      ],
      faq: [
        {
          q: 'Comment faire des fiches personnage sur un serveur Discord RP ?',
          a: 'Utilise un formulaire web avec logique conditionnelle plutôt qu’un long message dans un salon. Avec les Formulaires personnalisés Kotbo, tu exiges la connexion Discord pour identifier le joueur et tu relis chaque fiche dans une liste dédiée avant d’archiver la version validée dans un forum',
        },
        {
          q: 'Comment éviter que deux scènes RP se mélangent dans le même salon ?',
          a: 'Ouvre un fil par scène, soit via les Fils automatiques Kotbo sur chaque message d’ouverture, soit via un Panneau de discussion qui crée un fil nommé après un formulaire court. Les joueurs ferment leur fil avec /fil fermer une fois la scène terminée',
        },
        {
          q: 'Combien de fils actifs peut-on avoir sur un serveur Discord ?',
          a: 'Discord autorise jusqu’à 1 000 fils actifs simultanément (publics et privés confondus) par serveur. Dès qu’une scène archivée passe en inactif, elle ne compte plus dans ce plafond',
        },
        {
          q: 'Comment gérer l’argent RP sur Discord sans que les joueurs deviennent milliardaires ?',
          a: 'Renomme la monnaie dans Kotbo, commence avec des gains /daily bas, coupe les jeux de hasard si nécessaire, plafonne les transferts /give-coins et ajoute des dépenses récurrentes en boutique comme des abonnements ou des prestations validées par le staff',
        },
      ],
    },
    en: {
      title: 'Discord Roleplay Server Setup: Forms, Threads & Economy',
      h1: 'How to build a Discord roleplay server: character sheets, scene threads and economy',
      description:
        'Set up a Discord roleplay server cleanly: web character sheet forms with conditional logic, isolated scene threads or forums, and a custom server economy.',
      lead: 'Roleplay servers usually bog down in two spots: character sheets pile up inside a single messy text channel, and two scenes playing in the same location talk over each other. Pairing Discord’s Forums and threads with Kotbo’s forms, thread panels and economy solves both from day one',
      tldr: 'Keep OOC and IC channels strictly apart, collect character sheets through Kotbo Custom forms with Discord login and branching sections, isolate every scene inside a thread or Forum post using Auto-threads & channels, and run your setting’s currency through Economy & RPG',
      sections: [
        {
          h2: 'Separate OOC, sheets and RP locations',
          body: 'Before building thirty city districts, map three clean zones: welcome and OOC channels (lore, rules, sheet review), active IC locations, and staff backstage. Keep Discord’s hard caps in mind: 500 channels total and 1,000 concurrent active threads per server (archived threads do not count toward that cap)',
          points: [
            'Keep an #ooc-chat channel next to your IC category so side chatter stays out of ongoing scenes',
            'Use a Discord Forum channel (requires Community mode) to archive approved sheets with tags per faction, species or class',
            'Launch with eight to ten active locations rather than forty empty rooms',
          ],
          links: [
            { href: '/en/blog/discord-forum-channel', label: 'Configure Discord Forum tags and rules cleanly' },
          ],
        },
        {
          h2: 'Character sheets via web forms',
          body: 'Discord has no built-in form builder for players, and pasting a multi-part bio into chat quickly hits the 2,000-character message limit. Kotbo’s Custom forms module (Forms page on dash.kotbo.fr, up to 3 forms free) lets players submit structured sheets on a clean web page',
          table: {
            caption: 'RP character sheet blueprint for Kotbo’s form builder',
            headers: ['Form field', 'Kotbo field type', 'Recommended setup'],
            rows: [
              ['Character name & alias', 'Short text', 'Required'],
              ['Faction / Species / Class', 'Single choice or dropdown', 'Required, drives conditional logic to branch to matching questions'],
              ['Age & appearance', 'Paragraph', 'Required'],
              ['Backstory & goals', 'Paragraph', 'Required, placed in its own section for easy reading'],
              ['Abilities or skills', 'Checkboxes or grid', 'Conditional section shown only for the chosen faction'],
              ['Posting pace & timezone', 'Dropdown (short, multi-para)', 'Optional, helps players match scene partners'],
            ],
          },
          links: [
            { href: '/en/blog/discord-application-form-bot', label: 'Build forms with conditional logic in Kotbo' },
          ],
        },
        {
          h2: 'Reviewing sheets without losing track',
          body: 'Turn on Discord login required in the form settings so every submission ties straight to the player’s Discord account. Staff review incoming sheets in the Forms submissions list rather than scrolling through chat. Once approved, post the final sheet in your #approved-sheets Forum and grant the “Verified Character” role via /role add so the player can access IC channels',
        },
        {
          h2: 'Keep every scene in its own thread',
          body: 'When two pairs roleplay inside #tavern at the same time, the timeline turns unreadable. Kotbo’s Channels module (free) gives you two ways to split scenes automatically',
          steps: [
            { title: 'Option A: auto-threads on scene starters', body: 'Under Channels > Auto threads, attach a rule to #tavern or #town-square so opening posts spawn a thread named from {firstLine} or {displayName}, with auto-archive set to 3 days or 1 week' },
            { title: 'Option B: “Start a Scene” button panel', body: 'Under Discussion panels, place a button that pops a quick form (scene title, participants) and opens a public or private thread owned by the player' },
            { title: 'Let players manage closed scenes', body: 'With /thread close, /thread rename, /thread add and /thread lock, players wrap up finished scenes without waiting for a moderator' },
          ],
        },
        {
          h2: 'Run an in-universe currency and shop',
          body: 'If your setting tracks gold, credits or rations, Kotbo’s Economy & RPG module (included in Kotbo Plus) handles it without custom code. Under Economy > Configuration, rename the default currency (“KotboCoins”) and assign an emoji that fits your world',
          items: [
            { title: 'Controlled income', body: 'Enable /daily and /work for steady income, and toggle off gambling games (/dice, /roulette, /rps, /guess) individually if they do not fit your lore' },
            { title: 'GM-approved shop services', body: 'Create Service items in /shop for property deeds, rare gear or rank upgrades: Kotbo holds the order for staff approval and refunds the player if denied' },
            { title: 'Player trading and market', body: 'Allow capped /give-coins transfers or turn on the Member market (/market) so characters can auction inventory items' },
          ],
          links: [
            { href: '/en/blog/discord-economy-bot', label: 'Set up a Discord economy, shop and inflation caps' },
          ],
        },
      ],
      faq: [
        {
          q: 'How do I handle character sheets on a Discord RP server?',
          a: 'Use a structured web form instead of long chat messages. Kotbo Custom forms let you require Discord login, branch questions by faction with conditional logic, and review submissions in one list before archiving approved sheets in a Forum channel',
        },
        {
          q: 'How do I stop two RP scenes from clashing in one channel?',
          a: 'Split each scene into a thread using Kotbo Auto-threads on opening messages or a Discussion panel button that creates a named thread after a short prompt. Players close finished scenes with /thread close',
        },
        {
          q: 'How many active threads can a Discord roleplay server have?',
          a: 'Discord caps active threads at 1,000 per server across public and private threads. Archived scenes drop out of that active count automatically',
        },
        {
          q: 'How do I keep a Discord RP economy balanced?',
          a: 'Keep /daily payouts modest, disable coin-flipping games if needed, cap /give-coins transfers, and add ongoing sinks like timed roles or GM-approved shop services',
        },
      ],
    },
  },
};
