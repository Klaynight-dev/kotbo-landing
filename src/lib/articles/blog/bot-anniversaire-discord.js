/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'bot-anniversaire-discord', en: 'discord-birthday-bot' },
  date: '2027-01-10',
  author: 'Kotbo',
  modules: ['birthdays'],
  series: 'community',
  text: {
    fr: {
      title: 'Bot anniversaire Discord : rôle 24 h et calendrier',
      h1: 'Bot anniversaire sur Discord : fêter le jour J sans demander l’année',
      description:
        'Configurer un bot anniversaire Discord : enregistrement jour et mois sans année, annonce groupée, rôle temporaire 24 heures et calendrier mensuel sur Kotbo.',
      lead: 'Souhaiter l’anniversaire d’un membre anime un serveur, à condition de ne pas collecter d’informations sensibles ni d’oublier de retirer le rôle le lendemain. Discord n’offre aucune fonction d’anniversaire intégrée, et un tableur staff finit toujours abandonné. Voici comment configurer un module respectueux de la vie privée avec Kotbo',
      tldr: 'Discord n’a pas d’outil d’anniversaire natif. Le module Anniversaires de Kotbo (en bêta, inclus dans l’offre Plus) demande uniquement le jour et le mois via /anniversaire definir ou un panneau à bouton, attribue un rôle pendant 24 heures, poste une annonce avec bouton de vœux et publie un calendrier mensuel optionnel',
      sections: [
        {
          h2: 'Ce que Discord fait sans bot',
          body: 'Rien du tout. Discord demande la date de naissance à la création du compte pour vérifier l’âge légal, mais cette date n’est jamais partagée aux serveurs ni aux bots. Aucun salon, profil serveur ou rôle automatique ne réagit le jour de l’anniversaire d’un membre',
          points: [
            'Impossible de noter la date sur la fiche serveur d’un membre de façon structurée',
            'Aucun rôle temporaire automatique qui disparaît au bout de 24 heures',
            'Aucun rappel la veille pour que le staff prépare un message ou un petit lot',
            'Tenir un fil ou un message épinglé à la main demande de retirer les membres qui quittent le serveur et d’éditer le calendrier chaque mois',
          ],
        },
        {
          h2: 'Jour et mois sans année de naissance',
          body: 'La règle la plus saine consiste à ne jamais demander l’année de naissance. Le jour et le mois suffisent pour fêter un membre sans exposer l’âge des mineurs. Dans Kotbo, le module Anniversaires (en bêta, inclus dans l’offre Plus à 5 €/mois HT ou 2,50 €/mois à l’an) ne demande jamais l’année, et personne ne peut enregistrer la date d’un autre membre',
          commands: [
            {
              name: '/anniversaire definir jour:<1-31> mois:<1-12>',
              body: 'Enregistre ta date sur le serveur. L’option facultative visible indique si le jour et le mois peuvent apparaître dans le calendrier public du serveur',
            },
            {
              name: '/anniversaire voir',
              body: 'Affiche la date que tu as enregistrée et rappelle si ton anniversaire apparaît dans le calendrier ou reste visible uniquement de toi et du staff',
            },
            {
              name: '/anniversaire retirer',
              body: 'Efface immédiatement ta date de la base du serveur et marque le calendrier à actualiser',
            },
          ],
          links: [
            { href: '/blog/verification-age-discord-admins', label: 'Ce que les admins doivent savoir sur l’âge sur Discord' },
          ],
        },
        {
          h2: 'Annonce, bouton et rôle 24 heures',
          body: 'Sur dash.kotbo.fr, page Anniversaires, tu règles une fois pour toutes ce qui se passe le jour J, dans le fuseau horaire du serveur. Le bot vérifie les dates à fêter chaque jour à l’heure pleine que tu choisis, et groupe les membres nés le même jour dans une seule annonce',
          items: [
            {
              title: 'Variantes d’annonce et mentions ciblées',
              body: 'Écris un message principal avec {user}, {nom} et {serveur}, puis ajoute jusqu’à dix variantes pour éviter la même phrase chaque matin. Un texte séparé ({users}) gère les jours où plusieurs membres sont fêtés ensemble',
            },
            {
              title: 'Bouton de vœux avec compteur',
              body: 'Chaque annonce porte un bouton « Souhaiter un bon anniversaire » actif pendant sept jours. Chaque membre ne clique qu’une fois, le compteur monte en direct et la personne fêtée ne peut pas voter pour elle-même',
            },
            {
              title: 'Rôle temporaire 24 heures',
              body: 'Désigne un rôle existant ou crée le rôle @Anniversaire en un clic depuis le dashboard. Kotbo l’attribue à l’heure de l’annonce et le retire automatiquement 24 heures plus tard, à condition que le rôle de Kotbo soit placé au-dessus dans Discord',
            },
            {
              title: 'Cadeau automatique en pièces ou XP',
              body: 'Si les modules Économie ou Niveaux tournent sur le serveur, tu peux verser un bonus automatique de pièces ou d’XP le jour J, sans intervention manuelle',
            },
          ],
          links: [
            { href: '/blog/systeme-niveaux-xp-discord', label: 'Relier l’XP d’anniversaire au système de niveaux' },
          ],
        },
        {
          h2: 'Calendrier mensuel et rappel staff',
          body: 'Au-delà de l’annonce du matin, l’onglet Inscription et calendrier évite les oublis et garde la liste lisible sans ping intempestif',
          points: [
            'Panneau permanent d’inscription : publie depuis le dashboard un message avec bouton « Enregistrer mon anniversaire ». Un clic ouvre un formulaire Discord pour saisir le jour, le mois et l’accord calendrier sans retenir de commande',
            'Calendrier mensuel mis à jour chaque jour : Kotbo génère une grille image avec les avatars sur les cases du mois et la liste texte dessous pour les lecteurs d’écran, uniquement pour les membres qui ont coché oui',
            'Rappel staff la veille : dans un salon réservé à l’équipe, Kotbo liste à l’heure de l’annonce les membres fêtés le lendemain, sans envoyer de notification aux concernés',
            'Oubli automatique au départ : si un membre quitte le serveur, sa date d’anniversaire est effacée automatiquement au passage du balayage',
          ],
        },
        {
          h2: 'Modèle de panneau et réglages conseillés',
          body: 'Voici une configuration complète prête à reprendre sur un serveur communautaire de taille moyenne, ainsi qu’un exemple de texte pour le panneau permanent dans #anniversaires',
          table: {
            caption: 'Réglages conseillés pour démarrer le module Anniversaires',
            headers: ['Réglage', 'Valeur conseillée', 'Pourquoi ce choix'],
            rows: [
              ['Heure d’annonce', '09:00 (heure serveur)', 'Évite les pings à minuit tout en lançant l’ambiance le matin'],
              ['Bouton de vœux', 'Activé', 'Garde un salon propre au lieu de trente messages « HB » à la suite'],
              ['Rôle 24 h', '@Anniversaire (couleur douce)', 'Met le membre en avant dans la liste sans toucher aux permissions'],
              ['Cadeau XP / pièces', '250 XP ou 100 pièces', 'Reste symbolique pour éviter les faux changements de date'],
              ['Calendrier public', 'Opt-in uniquement', 'Respecte les membres qui veulent rester discrets'],
            ],
          },
          steps: [
            {
              title: 'Panneau à copier dans #anniversaires',
              body: 'Enregistre ton jour et ton mois pour recevoir le rôle @Anniversaire pendant 24 h le jour J. L’année de naissance n’est jamais demandée, et tu choisis si ta date apparaît sur le calendrier du mois',
            },
            {
              title: 'Vérification anti-abus incluse',
              body: 'Si un membre déjà fêté cette année change sa date avec /anniversaire definir pour tenter de toucher deux fois le cadeau ou le rôle, Kotbo conserve la trace de la fête de l’année en cours et ignore le second passage',
            },
          ],
          links: [
            { href: '/blog/rendre-serveur-discord-actif', label: 'Autres rituels simples pour garder un serveur actif' },
          ],
        },
      ],
      faq: [
        {
          q: 'Le bot anniversaire demande-t-il l’année de naissance ou l’âge ?',
          a: 'Non. Seuls le jour et le mois sont enregistrés dans Kotbo, et aucune commande ne demande l’année de naissance',
        },
        {
          q: 'Que se passe-t-il pour les personnes nées le 29 février ?',
          a: 'Les années non bissextiles, Kotbo fête automatiquement les anniversaires du 29 février le 1er mars',
        },
        {
          q: 'Le module Anniversaires de Kotbo est-il gratuit ?',
          a: 'Non, le module Anniversaires (actuellement en bêta) fait partie de l’offre Kotbo Plus, à 5 € HT par mois ou 2,50 € HT par mois en facturation annuelle',
        },
        {
          q: 'Un membre peut-il changer sa date pour fêter son anniversaire deux fois ?',
          a: 'Non. Kotbo garde en mémoire la dernière année fêtée : modifier sa date après avoir déjà été célébré cette année ne déclenche pas une seconde annonce ni un second cadeau',
        },
        {
          q: 'Pourquoi le rôle d’anniversaire ne s’ajoute-t-il pas ?',
          a: 'Vérifie dans Paramètres du serveur > Rôles que le rôle de Kotbo se trouve au-dessus du rôle @Anniversaire, sinon Discord bloque l’attribution et le retrait',
        },
      ],
    },
    en: {
      title: 'Discord Birthday Bot: 24h Role & Monthly Calendar',
      h1: 'Discord birthday bot: celebrate members without storing birth years',
      description:
        'Set up a Discord birthday bot with day and month only, a 24-hour birthday role, wish counter buttons, staff reminders and an opt-in monthly calendar.',
      lead: 'Birthday shout-outs give a community an easy daily anchor, provided you do not collect birth years or forget to strip the birthday role the next morning. Discord has no built-in birthday feature, and spreadsheets maintained by moderators quickly fall out of date. Here is how Discord handles birthdays on its own and how Kotbo automates them cleanly',
      tldr: 'Discord has no native birthday system. Kotbo’s Birthdays module (in beta, included with Kotbo Plus) stores only the day and month via /birthday set or a button form, assigns a temporary 24-hour role, posts announcements with a wish counter button, and maintains an opt-in monthly calendar',
      sections: [
        {
          h2: 'What Discord offers natively',
          body: 'Nothing. Discord collects your date of birth at sign-up for age verification, but that information is never exposed to server admins or bots. There is no server birthday field, no automatic birthday ping and no temporary 24-hour role out of the box',
          points: [
            'No structured way for members to share just their day and month on a server profile',
            'No automatic role that disappears after 24 hours without manual cleanup',
            'No staff reminder the day before an active member or moderator’s birthday',
            'Manually pinned threads leave departed members behind unless moderators prune them by hand',
          ],
        },
        {
          h2: 'Day and month only, zero birth year',
          body: 'Asking for a birth year on a community server creates unnecessary privacy risk, especially on servers with younger members. Day and month are all a bot needs. Kotbo’s Birthdays module (currently in beta and included in Kotbo Plus at €5/month excl. VAT or €2.50/month billed yearly) never asks for a year, and only the member themselves can save, view or erase their date',
          commands: [
            {
              name: '/birthday set day:<1-31> month:<1-12>',
              body: 'Saves your birthday on the server. The optional visible flag controls whether your day and month appear on the public server calendar',
            },
            {
              name: '/birthday show',
              body: 'Displays your saved date and current calendar visibility setting privately',
            },
            {
              name: '/birthday remove',
              body: 'Deletes your birthday from the server immediately and refreshes the monthly calendar',
            },
          ],
          links: [
            { href: '/en/blog/discord-age-verification-for-admins', label: 'How Discord handles age checks without exposing dates to admins' },
          ],
        },
        {
          h2: 'Announcements, wishes and 24h role',
          body: 'In dash.kotbo.fr under Birthdays, you configure the celebration once using your server’s timezone. Every day at the full hour you pick, Kotbo celebrates due members in a single announcement or grouped batch',
          items: [
            {
              title: 'Rotating templates and group batches',
              body: 'Write a main announcement with {user}, {nom} and {serveur}, plus up to ten extra variants picked at random so announcements stay fresh. A separate group template ({users}) handles days when multiple members share a birthday',
            },
            {
              title: 'Interactive wish counter button',
              body: 'Announcements can include a “Wish a happy birthday” button that stays active for seven days. Each member can wish once, the counter updates live on the button, and birthday members cannot wish themselves',
            },
            {
              title: 'Automatic 24-hour birthday role',
              body: 'Pick an existing role or create a @Birthday role in one click from the dashboard. Kotbo grants it at announcement time and removes it 24 hours later, as long as Kotbo’s role sits above it in Discord’s role list',
            },
            {
              title: 'Optional XP or coin gift',
              body: 'If Kotbo’s Leveling or Economy modules are active, you can automatically grant bonus XP or coins on a member’s birthday',
            },
          ],
          links: [
            { href: '/en/blog/discord-leveling-system-bot', label: 'Pair birthday XP gifts with Discord leveling' },
          ],
        },
        {
          h2: 'Opt-in calendar and staff reminders',
          body: 'Two settings in the Sign-up and calendar tab handle discovery and privacy without cluttering general chat',
          points: [
            'Permanent signup panel: post a button message from the dashboard so members click “Save my birthday” and fill out a Discord modal without memorizing any slash command',
            'Daily-refreshed monthly calendar: Kotbo renders a visual calendar grid with member avatars alongside an accessible text list underneath, showing only members who opted in',
            'Day-before staff reminder: send a quiet list of tomorrow’s birthdays to a private staff channel at announcement time without pinging the members',
            'Automatic cleanup on leave: when a member leaves the server, their stored birthday is automatically forgotten',
          ],
        },
        {
          h2: 'Recommended setup and copyable panel',
          body: 'Use this baseline configuration on most community servers, along with a short panel prompt for your #birthdays channel',
          table: {
            caption: 'Recommended starting settings for the Birthdays module',
            headers: ['Setting', 'Suggested value', 'Why it works'],
            rows: [
              ['Announcement hour', '09:00 server time', 'Avoids midnight pings while kicking off morning chat'],
              ['Wish button', 'Enabled', 'Keeps the channel clean instead of thirty separate “HBD” replies'],
              ['24h role', '@Birthday (subtle accent color)', 'Highlights birthday members in the member list with zero extra permissions'],
              ['XP or coin gift', '250 XP or 100 coins', 'Fun bonus without motivating fake date changes'],
              ['Monthly calendar', 'Opt-in only', 'Lets private members celebrate on the day without listing their date ahead'],
            ],
          },
          steps: [
            {
              title: 'Copyable signup panel message',
              body: 'Click below to save your birthday (day and month only, no birth year). You’ll get the @Birthday role for 24 hours on the day, and you decide whether your date appears on our monthly calendar',
            },
            {
              title: 'Built-in anti-double-claim protection',
              body: 'If a member already celebrated this year changes their birthday with /birthday set to try claiming the role or bonus twice, Kotbo keeps the current celebration year on record and skips a second reward',
            },
          ],
          links: [
            { href: '/en/blog/make-discord-server-active', label: 'More simple rituals to keep a Discord server active' },
          ],
        },
      ],
      faq: [
        {
          q: 'Does a Discord birthday bot need my birth year?',
          a: 'No. Kotbo only stores day and month, never asks for a birth year, and lets each member delete their date anytime with /birthday remove',
        },
        {
          q: 'How are February 29 birthdays handled?',
          a: 'In non-leap years, Kotbo automatically celebrates February 29 birthdays on March 1',
        },
        {
          q: 'Is Kotbo’s Birthdays module free?',
          a: 'No, the Birthdays module (currently in beta) is part of Kotbo Plus at €5/month excl. VAT, or €2.50/month billed yearly',
        },
        {
          q: 'Can someone change their birthday to get rewards twice in one year?',
          a: 'No. Kotbo records the last year a member was celebrated, so editing a birthday after it already triggered this year will not re-award the role, coins or XP',
        },
        {
          q: 'Why isn’t the 24-hour birthday role being assigned?',
          a: 'Open Server Settings > Roles and drag Kotbo’s role strictly above the @Birthday role, otherwise Discord refuses role additions and removals',
        },
      ],
    },
  },
};
