/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'anti-nuke-discord-compte-staff-pirate', en: 'discord-anti-nuke-compromised-staff' },
  date: '2026-12-08',
  author: 'Kotbo',
  modules: ['raid_protection'],
  series: 'security',
  text: {
    fr: {
      title: 'Anti-nuke Discord : stopper un compte staff piraté',
      h1: 'Anti-nuke Discord : limiter les dégâts d’un compte staff piraté',
      description:
        'Anti-nuke Discord : permissions, double authentification, validation des administrateurs et retrait d’urgence des droits quand les suppressions s’enchaînent.',
      lead: 'Le raid le plus destructeur vient de l’intérieur : un compte de modérateur volé supprime les salons et bannit les membres en quelques secondes. Aucun captcha ne l’arrête. Il faut limiter ce qu’un seul compte peut faire',
      sections: [
        {
          h2: 'Réduire ce qui peut être volé',
          body: 'La protection commence dans les réglages de Discord',
          points: [
            'Réserve Administrateur à une ou deux personnes',
            'Donne à chaque rôle de staff les seules permissions qu’il utilise',
            'Exige la double authentification pour les actions de modération',
            'Retire les bots et les webhooks dont personne ne se sert',
          ],
        },
        {
          h2: 'Faire valider les droits d’administrateur',
          body: 'Dans Kotbo, la page Validation des admins empêche qu’une personne reçoive les droits d’administrateur sans accord : si quelqu’un les donne directement dans Discord, Kotbo annule le changement. Le propriétaire peut désigner des rôles autorisés à valider les demandes',
        },
        {
          h2: 'Couper un compte qui s’emballe',
          body: 'Sur la même page, le retrait d’urgence enlève les droits d’administrateur à qui enchaîne les suppressions ou les bannissements en peu de temps',
          steps: [
            { title: 'Règle la limite courte', body: 'Un nombre d’actions sur quelques secondes, pour attraper un script' },
            { title: 'Règle la limite longue', body: 'Un nombre d’actions sur une durée plus large, pour un saccage à la main' },
            { title: 'Choisis le salon des alertes', body: 'Il reçoit les demandes et les alertes' },
            { title: 'Place le rôle de Kotbo en haut', body: 'Au-dessus des rôles administrateur, sinon il ne pourra rien annuler' },
          ],
        },
        {
          h2: 'Pendant l’incident',
          body: 'Shield serre toutes les protections d’un coup, du niveau 5 (tout va bien) au niveau 1, qui verrouille le serveur. Il ne défait ensuite que ce qu’il a activé lui-même',
          commands: [
            { name: '/shield niveau', body: 'Change le niveau d’alerte du serveur' },
            { name: '/shield statut', body: 'Affiche le niveau actuel et ce qu’il applique' },
            { name: '/shield panneau', body: 'Publie le panneau de contrôle dans un salon réservé à l’équipe' },
          ],
        },
        {
          h2: 'Après l’incident',
          body: 'Retire les accès du compte compromis, vérifie les webhooks et les applications ajoutées, relis le journal d’audit, puis restaure à partir d’une sauvegarde faite avant l’attaque',
        },
      ],
      faq: [
        { q: 'Un bot anti-nuke peut-il tout empêcher ?', a: 'Non. Il agit après les premières actions et ne peut rien contre le propriétaire ni contre un rôle placé au-dessus du sien' },
        { q: 'Shield se déclenche-t-il seul ?', a: 'Non, le niveau ne change jamais sans qu’un membre de l’équipe le demande' },
        { q: 'Que faire sans sauvegarde ?', a: 'Recrée les salons à partir du journal d’audit, puis mets une sauvegarde en place pour la suite' },
      ],
    },
    en: {
      title: 'Discord anti-nuke: stop a compromised staff account',
      h1: 'Discord anti-nuke: limit the damage of a compromised staff account',
      description:
        'Discord anti-nuke: permissions, two-factor authentication, admin approval and emergency removal of rights when deletions pile up.',
      lead: 'The most destructive raid comes from inside: a stolen moderator account deletes channels and bans members within seconds. No captcha stops it. You need to limit what a single account can do',
      sections: [
        {
          h2: 'Reduce what can be stolen',
          body: 'Protection starts in Discord’s own settings',
          points: [
            'Keep Administrator for one or two people',
            'Give each staff role only the permissions it uses',
            'Require two-factor authentication for moderation actions',
            'Remove bots and webhooks nobody uses',
          ],
        },
        {
          h2: 'Require approval for admin rights',
          body: 'In Kotbo, the admin approval page prevents anyone from getting administrator rights without consent: if someone grants them directly in Discord, Kotbo reverts the change. The owner can pick roles allowed to approve requests',
        },
        {
          h2: 'Cut off an account that goes wild',
          body: 'On the same page, emergency removal takes administrator rights away from anyone chaining deletions or bans in a short time',
          steps: [
            { title: 'Set the short limit', body: 'A number of actions within seconds, to catch a script' },
            { title: 'Set the long limit', body: 'A number of actions over a wider window, for manual vandalism' },
            { title: 'Pick the alert channel', body: 'It receives requests and alerts' },
            { title: 'Move the Kotbo role up', body: 'Above administrator roles, otherwise it cannot revert anything' },
          ],
        },
        {
          h2: 'During the incident',
          body: 'Shield tightens every protection at once, from level 5 (all good) to level 1, which locks the server. Afterwards it only undoes what it turned on itself',
          commands: [
            { name: '/shield set', body: 'Changes the server danger level' },
            { name: '/shield status', body: 'Shows the current level and what it applies' },
            { name: '/shield panel', body: 'Posts the control panel in a staff-only channel' },
          ],
        },
        {
          h2: 'After the incident',
          body: 'Revoke the compromised account’s access, check added webhooks and apps, read the audit log, then restore from a backup made before the attack',
        },
      ],
      faq: [
        { q: 'Can an anti-nuke bot stop everything?', a: 'No. It acts after the first actions and can do nothing against the owner or a role above its own' },
        { q: 'Does Shield trigger by itself?', a: 'No, the level never changes unless a staff member asks' },
        { q: 'What if I have no backup?', a: 'Rebuild channels from the audit log, then set up backups for next time' },
      ],
    },
  },
};
