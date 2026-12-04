/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'programmer-message-discord', en: 'schedule-discord-message' },
  date: '2027-02-16',
  author: 'Kotbo',
  modules: ['campaigns'],
  series: 'discord',
  text: {
    fr: {
      title: 'Programmer un message Discord : natif vs bot et campagnes',
      h1: 'Programmer un message sur Discord : fonction native, récurrence et campagnes',
      description:
        'Comment programmer un message Discord : limites de la fonction native (nov. 2026), envois récurrents et campagnes multi-étapes avec Kotbo.',
      lead: 'Pour annoncer une maintenance, lancer un événement le soir ou rappeler les règles chaque lundi, programmer tes messages évite d’attendre devant ton clavier. Discord a ajouté les messages programmés natifs en novembre 2026, mais l’outil reste conçu pour un envoi personnel ponctuel. Voici comment l’utiliser, où il s’arrête, et comment prendre le relais avec Kotbo',
      tldr: 'Depuis novembre 2026, Discord programme un message ponctuel jusqu’à 7 jours à l’avance via le bouton +, avec une limite d’un envoi en attente sans Nitro (25 avec Nitro) et sans récurrence. Pour des rappels récurrents, des embeds ou des campagnes multi-étapes, utilise Tâches planifiées et Campagnes dans Kotbo.',
      sections: [
        {
          h2: 'Messages programmés natifs Discord',
          body: 'La fonction native marche dans les salons texte et les messages privés, sur ordinateur comme sur mobile, si ton compte a reçu le déploiement',
          steps: [
            { title: 'Écris ton message', body: 'Tape le texte dans la barre du salon ou de la conversation, comme pour un envoi immédiat' },
            { title: 'Ouvre le menu +', body: 'Clique sur le bouton + à gauche du champ de saisie puis choisis l’option d’envoi différé' },
            { title: 'Fixe la date et l’heure', body: 'Sélectionne le créneau voulu dans les 7 jours qui viennent et valide' },
            { title: 'Modifie ou annule depuis la boîte de réception', body: 'Sur ordinateur, ouvre la Boîte de réception en haut à droite puis l’onglet Programmés. Sur mobile, passe par Notifications puis Messages programmés pour modifier le texte, envoyer plus tôt ou annuler' },
          ],
        },
        {
          h2: 'Les limites du système natif',
          body: 'Dès que tu gères un serveur avec une équipe, quatre limites techniques bloquent vite l’outil intégré de Discord',
          points: [
            'Un seul message en attente sans Nitro : les comptes gratuits sont limités à 1 envoi programmé actif à la fois, contre 25 avec un abonnement Nitro',
            'Horizon court : tu ne peux pas planifier une annonce plusieurs semaines ou mois à l’avance, la fenêtre s’arrête à environ 7 jours',
            'Aucune récurrence : impossible de répéter un message chaque matin, chaque lundi ou chaque premier du mois',
            'Lié à ton compte personnel : le message part sous ton pseudo, sans embed mis en page, et aucun autre administrateur ne peut le voir ou l’annuler si tu es absent',
          ],
        },
        {
          h2: 'Natif, Tâches planifiées ou Campagnes',
          body: 'Choisis l’outil selon ton besoin : un dépannage personnel, un message récurrent de salon ou une séquence d’annonces suivie',
          table: {
            caption: 'Comparaison entre messages programmés Discord, Tâches planifiées Kotbo et Campagnes Kotbo',
            headers: ['Critère', 'Discord natif (nov. 2026)', 'Tâches planifiées Kotbo', 'Campagnes Kotbo'],
            rows: [
              ['Offre requise', 'Gratuit (1 max) / Nitro (25 max)', 'Gratuit (2 tâches) / Plus (illimité)', 'Kotbo Plus'],
              ['Récurrence (cron)', 'Non, envoi unique', 'Oui (heure, jour, semaine, mois, cron ou une fois)', 'Séquence autour d’une date pivot'],
              ['Gestion par le staff', 'Non, privé par compte', 'Oui, partagé sur le dashboard', 'Oui, partagé sur le dashboard'],
              ['Embeds et variables', 'Texte simple uniquement', 'Texte et embed (titre, couleur, image)', 'Texte, embed et variables ({server}, {user})'],
              ['Ciblage et MP', 'Un salon ou un MP manuel', 'Un salon choisi', 'Audience filtrée (rôles, niveau, ancienneté, inactifs) en salon ou MP'],
            ],
          },
          links: [
            { href: '/blog/creer-embed-discord', label: 'Créer un embed Discord propre avant de le programmer' },
            { href: '/outils/embed-discord', label: 'Tester ton embed dans l’éditeur en ligne' },
          ],
        },
        {
          h2: 'Programmer un message récurrent',
          body: 'Dans Kotbo, la page Tâches planifiées (sous Réglages sur dash.kotbo.fr) propose le type Message programmé. Deux tâches sont incluses gratuitement sans limite de durée, et l’offre Plus lève ce plafond',
          steps: [
            { title: 'Crée une planification', body: 'Clique sur Nouvelle planification, donne un nom clair et choisis le type Message programmé' },
            { title: 'Choisis le salon et la fréquence', body: 'Sélectionne le salon cible puis une fréquence (horaire, quotidienne, hebdomadaire, mensuelle) ou une expression cron. Coche Envoyer une seule fois pour un envoi unique' },
            { title: 'Rédige le message ou l’embed', body: 'Saisis ton texte, ajoute si besoin un embed (titre, description, couleur hexadécimale, image HTTPS) et indique si les mentions doivent notifier' },
            { title: 'Rappel rapide avec /reminder', body: 'Pour un pense-bête dans un salon où tu peux écrire ou en MP, utilise /reminder create avec un délai comme 2h ou une date précise' },
          ],
        },
        {
          h2: 'Lancer une campagne multi-étapes',
          body: 'Quand un événement ou une relance demande plusieurs messages espacés dans le temps, le module Campagnes (inclus dans Kotbo Plus) enchaîne tes étapes avant ou après une date pivot',
          items: [
            { title: 'Chronologie autour d’un pivot', body: 'Chaque étape porte un décalage en minutes par rapport au départ, par exemple J-3 pour annoncer l’ouverture, J0 pour le lancement et J+1 pour remercier' },
            { title: 'Salon, serveurs partenaires ou MP', body: 'Chaque étape part soit en salon (y compris sur d’autres serveurs où Kotbo est présent avec ce même salon), soit en message privé à l’audience filtrée, dans la limite de 2 000 MP par étape' },
            { title: 'Ciblage avec aperçu avant envoi', body: 'Filtre l’audience par rôles inclus, rôles exclus, niveau minimum, ancienneté et jours d’inactivité, puis affiche le compteur exact de membres visés avant de planifier' },
            { title: 'Suivi des envois et arrivées', body: 'Une fois partie, la campagne affiche les envois réussis, les échecs, les réactions sur le salon d’origine et, avec un code d’invitation associé, les arrivées attribuées à ce code' },
          ],
          links: [
            { href: '/blog/horodatage-discord-timestamp', label: 'Ajouter un compte à rebours dynamique avec les timestamps Discord' },
          ],
        },
        {
          h2: 'Bonnes pratiques avant d’envoyer',
          body: 'Une annonce partie trop tôt ou dans le mauvais fuseau oblige tout le staff à corriger derrière. Vérifie quatre points avant de valider',
          points: [
            'Contrôle le fuseau horaire du serveur dans les paramètres Kotbo pour éviter un décalage d’une ou deux heures',
            'Remplace les heures fixes en texte (« à 21 h ») par un timestamp Discord pour que chaque membre voie son heure locale',
            'Pour une campagne en MP, vérifie toujours l’aperçu d’audience et impose des filtres précis pour ne pas prévenir des membres hors sujet',
            'Sur les messages en salon de Campagnes, Kotbo coupe les mentions de masse par défaut pour éviter les pings accidentels sur @everyone',
          ],
        },
      ],
      faq: [
        {
          q: 'Comment programmer un message sur Discord sans bot ?',
          a: 'Écris ton message, clique sur le bouton + à gauche de la barre de saisie, choisis l’option d’envoi différé puis sélectionne la date et l’heure. Tu retrouves ensuite le message dans ta Boîte de réception, onglet Programmés',
        },
        {
          q: 'Pourquoi je ne vois pas l’option pour programmer un message sur Discord ?',
          a: 'La fonction lancée en novembre 2026 est déployée progressivement par vagues de comptes. Si elle n’apparaît pas encore sur ton client ou si tu as besoin de récurrence et de travail en équipe, passe par un bot comme Kotbo',
        },
        {
          q: 'Combien de messages peut-on programmer nativement sur Discord ?',
          a: 'Un compte Discord gratuit est limité à 1 message programmé en attente à la fois, et un compte Nitro monte à 25 messages, jusqu’à environ 7 jours à l’avance',
        },
        {
          q: 'Comment envoyer un message automatique tous les jours ou chaque semaine sur Discord ?',
          a: 'L’outil natif de Discord ne gère pas la récurrence. Dans Kotbo, ouvre Réglages puis Tâches planifiées, crée une tâche Message programmé et choisis une fréquence quotidienne, hebdomadaire ou une expression cron',
        },
        {
          q: 'Comment programmer une série d’annonces ou de relances ciblées avec Kotbo ?',
          a: 'Le module Campagnes (offre Kotbo Plus) sert à définir une date pivot, plusieurs étapes avant ou après ce départ, des filtres d’audience (rôles, niveau, ancienneté, inactivité) et le suivi des réactions ou arrivées sur un code d’invitation',
        },
      ],
    },
    en: {
      title: 'How to Schedule a Message on Discord: Native vs Bot',
      h1: 'How to schedule a message on Discord: native tool, recurring posts and campaigns',
      description:
        'How to schedule a Discord message: using Discord’s native scheduler (Nov 2026), its limits, recurring channel posts and multi-step campaigns with Kotbo.',
      lead: 'Scheduling messages saves you from sitting at your keyboard at midnight to post a maintenance notice or kick off a weekend event. Discord rolled out native scheduled messages in November 2026, yet it works like a personal reminder rather than a server tool. Here is how to use Discord’s built-in option, where it stops, and when Kotbo’s Schedules and Campaigns fit better',
      tldr: 'Discord’s native scheduler (Nov 2026) lets you queue one-off messages up to 7 days ahead from the + menu, capped at 1 pending message without Nitro (25 with Nitro) and no recurring schedules. For recurring announcements, embeds or targeted multi-step sequences, use Kotbo’s Schedules and Campaigns.',
      sections: [
        {
          h2: 'Discord’s native scheduled messages',
          body: 'When your account has the rollout, you can schedule messages directly in server channels and DMs from desktop or mobile',
          steps: [
            { title: 'Write your message', body: 'Type the text in the chat box just like a regular post' },
            { title: 'Open the + menu', body: 'Click the + button on the left of the message bar and pick the schedule or send later option' },
            { title: 'Pick date and time', body: 'Choose when the message should go out within the 7-day window and confirm' },
            { title: 'Edit or cancel from Inbox', body: 'On desktop, open the Inbox icon in the top-right corner and switch to the Scheduled tab. On mobile, open Notifications then Scheduled Messages to edit, send immediately or cancel' },
          ],
        },
        {
          h2: 'Limits of the built-in scheduler',
          body: 'For a solo DM reminder, Discord’s tool does the job. For a community team running server announcements, four constraints get in the way fast',
          points: [
            'Strict queue cap: free Discord accounts can only hold 1 pending scheduled message at a time, while Nitro subscribers can queue up to 25',
            'Short planning horizon: messages can only be scheduled roughly 7 days in advance',
            'One-off posts only: there is no built-in way to repeat a post every Monday, daily or once a month',
            'Tied to your personal account: the post sends from your user profile without embed styling, and other moderators cannot view, edit or cancel it if you are away',
          ],
        },
        {
          h2: 'Native, Scheduled tasks or Campaigns',
          body: 'Pick the right tool based on whether you need a quick personal delay, a repeating channel announcement or a tracked rollout',
          table: {
            caption: 'Comparing Discord native scheduled messages, Kotbo Scheduled tasks and Kotbo Campaigns',
            headers: ['Criteria', 'Discord native (Nov 2026)', 'Kotbo Scheduled tasks', 'Kotbo Campaigns'],
            rows: [
              ['Plan needed', 'Free (1 queued) / Nitro (25)', 'Free (2 tasks) / Plus (unlimited)', 'Kotbo Plus'],
              ['Recurrence', 'One-time only', 'Hourly, daily, weekly, monthly, cron or run-once', 'Multi-step timeline around a pivot date'],
              ['Shared with staff', 'No, private to your account', 'Yes, visible in the dashboard', 'Yes, visible in the dashboard'],
              ['Embeds & variables', 'Plain text only', 'Text and embed (title, color, image)', 'Text, embed and variables ({server}, {user})'],
              ['Audience targeting', 'Single channel or manual DM', 'Single target channel', 'Filtered by roles, level, tenure or inactivity (channel or DM)'],
            ],
          },
          links: [
            { href: '/en/blog/discord-embed-builder', label: 'Build a clean Discord embed before scheduling it' },
            { href: '/en/tools/discord-embed-builder', label: 'Preview your embed in the online builder' },
          ],
        },
        {
          h2: 'Schedule a recurring announcement',
          body: 'In Kotbo, the Scheduled tasks page (under Settings on dash.kotbo.fr) includes a Scheduled message task type. Two scheduled tasks are included on the Free plan with no time limit, and Kotbo Plus lifts the cap',
          steps: [
            { title: 'Create a schedule', body: 'Click New schedule, give it a clear internal name and select Scheduled message as the task type' },
            { title: 'Set channel and frequency', body: 'Pick the target channel, choose a preset frequency (hourly, daily, weekly, monthly) or a custom cron expression, or tick Send only once for a single future post' },
            { title: 'Add text or an embed', body: 'Write the message, attach an optional embed with title, description, color and HTTPS image URL, and choose whether mentions should ping' },
            { title: 'Quick slash reminders', body: 'For fast personal or channel reminders straight from chat, /reminder create accepts relative delays like 2h or an exact date and time' },
          ],
        },
        {
          h2: 'Run a multi-step Discord campaign',
          body: 'When a server launch, tournament or member win-back needs several timed messages, Kotbo’s Campaigns module (included in Kotbo Plus) groups the whole sequence around one pivot date and time',
          items: [
            { title: 'Timeline around a pivot', body: 'Set each step in minutes before or after launch, for example a teaser 3 days out, the main post at launch and a follow-up the next day' },
            { title: 'Channel, partner servers or DMs', body: 'Steps can post to a channel (including extra partner server IDs where Kotbo is present and shares that channel ID) or send DMs to a filtered audience, capped at 2,000 DMs per step' },
            { title: 'Live audience count first', body: 'Filter members by included roles, excluded roles, minimum level, server tenure in days and days inactive, then preview the exact member count before scheduling' },
            { title: 'Delivery and join tracking', body: 'Track delivered and failed counts per step, reaction counts on your main server’s channel posts, and server joins tied to an invite code if you attach one' },
          ],
          links: [
            { href: '/en/blog/discord-timestamp-format', label: 'Add dynamic countdowns with Discord timestamps' },
          ],
        },
        {
          h2: 'Checklist before scheduling posts',
          body: 'A mis-timed announcement forces staff to clean up behind it. Run through four quick checks before saving',
          points: [
            'Check your server timezone in Kotbo settings so scheduled posts do not fire an hour early or late',
            'Use Discord timestamps instead of fixed clock times in the copy so every member reads their local time',
            'Always preview the audience count before scheduling a DM step, and set clear filters instead of messaging everyone',
            'Channel steps in Kotbo Campaigns disable mass mentions by default so broad announcements never trigger accidental @everyone pings',
          ],
        },
      ],
      faq: [
        {
          q: 'Can you schedule a message on Discord without a bot?',
          a: 'Yes, if your account has Discord’s native scheduled messages rollout. Type your message, click the + button next to the chat bar, choose the schedule option and pick a time. You can view or edit it from your Inbox under Scheduled',
        },
        {
          q: 'Why can’t I see the schedule message option on Discord?',
          a: 'Discord rolled out native scheduled messages in stages starting in November 2026, so some accounts receive it later than others. If it is missing or you need shared team access, use a bot like Kotbo',
        },
        {
          q: 'How many messages can you schedule natively on Discord?',
          a: 'Free Discord accounts can hold 1 pending scheduled message at a time, while Nitro users can queue up to 25, up to roughly 7 days ahead',
        },
        {
          q: 'How do I send a recurring daily or weekly message on Discord?',
          a: 'Discord’s native scheduler only sends one-time messages. In Kotbo, open Scheduled tasks under Settings, choose the Scheduled message type and set a daily, weekly, monthly or custom cron frequency',
        },
        {
          q: 'How do Kotbo Campaigns differ from a single scheduled message?',
          a: 'Campaigns (included in Kotbo Plus) chain multiple channel or DM steps around a pivot date, filter recipients by roles, level, tenure or inactivity, and report deliveries, reactions and attributed invite joins',
        },
      ],
    },
  },
};
