/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'compte-discord-pirate-faux-concours', en: 'hacked-discord-account-fake-giveaway' },
  date: '2026-11-30',
  author: 'Kotbo',
  modules: ['raid_protection'],
  series: 'security',
  text: {
    fr: {
      title: 'Compte Discord piraté : le faux concours MrBeast',
      h1: 'Compte Discord piraté et faux concours MrBeast : que faire',
      description:
        'Compte Discord piraté qui spamme un faux concours MrBeast ? Les gestes pour reprendre le compte, prévenir tes contacts et protéger ton serveur.',
      lead: 'Un ami poste soudain un concours MrBeast, un casino ou un cadeau en crypto dans tous les salons : son compte a très probablement été volé. Bitdefender a décrit cette campagne en juillet 2026. Voici quoi faire, côté victime et côté serveur',
      sections: [
        {
          h2: 'Comment les comptes sont volés',
          body: 'Ces messages viennent de vrais comptes, pas de faux profils. Selon Bitdefender, beaucoup d’attaques partent d’un logiciel malveillant qui dérobe le jeton de session Discord, ce qui permet de contourner le mot de passe et parfois la double authentification',
          points: [
            'Un « jeu à tester » ou un fichier envoyé par un contact',
            'Un faux concours qui demande de se connecter ou de connecter un portefeuille',
            'Un QR code présenté comme un cadeau : dans Discord, il sert à ouvrir une session',
          ],
        },
        {
          h2: 'C’est ton compte : dans cet ordre',
          body: 'Agis depuis un appareil sain si possible',
          steps: [
            { title: 'Analyse ton ordinateur', body: 'Si un logiciel malveillant est encore là, changer le mot de passe ne suffit pas' },
            { title: 'Change ton mot de passe Discord', body: 'Un mot de passe neuf, utilisé nulle part ailleurs' },
            { title: 'Sécurise ta boîte mail', body: 'Celui qui contrôle l’e-mail peut reprendre le compte' },
            { title: 'Active la double authentification', body: 'De préférence avec une application d’authentification' },
            { title: 'Retire les sessions et applications inconnues', body: 'Dans les paramètres utilisateur, vérifie les appareils connectés et les applications autorisées' },
            { title: 'Préviens tes contacts', body: 'Dis-leur de ne rien ouvrir de ce que tu as envoyé' },
          ],
        },
        {
          h2: 'C’est un membre de ton serveur',
          body: 'Un bannissement punit la victime. Un timeout arrête le spam et laisse le temps de la contacter',
          points: [
            'Mets le compte en timeout et supprime les messages',
            'Préviens le membre par un autre canal que Discord si tu le peux',
            'Si le compte a des droits de staff, retire ses rôles tout de suite',
            'Lève la sanction une fois le compte repris',
          ],
        },
        {
          h2: 'Filtrer avant que quelqu’un clique',
          body: 'Ces campagnes passent souvent par des images, que les filtres de mots ne lisent pas. Kotbo Vision compare chaque image aux arnaques déjà confirmées, lit les QR codes et le texte écrit dans l’image. Tape /protection scam activer et choisis l’action Supprimer + timeout',
        },
      ],
      faq: [
        { q: 'Mon ami envoie un lien MrBeast, est-ce lui ?', a: 'Presque sûrement non. N’ouvre rien et préviens-le par un autre moyen' },
        { q: 'Changer de mot de passe suffit-il ?', a: 'Pas si ton ordinateur est infecté. Analyse-le, puis change le mot de passe et retire les sessions inconnues' },
        { q: 'La double authentification protège-t-elle de tout ?', a: 'Non. Un jeton de session volé peut la contourner. Elle reste indispensable, surtout pour le staff' },
      ],
    },
    en: {
      title: 'Hacked Discord account: the fake MrBeast giveaway',
      h1: 'Hacked Discord account and fake MrBeast giveaway: what to do',
      description:
        'A hacked Discord account spamming a fake MrBeast giveaway? Steps to recover the account, warn your contacts and protect your server.',
      lead: 'A friend suddenly posts a MrBeast giveaway, a casino or a crypto gift in every channel: their account was most likely stolen. Bitdefender described this campaign in July 2026. Here is what to do, as the victim and as the server staff',
      sections: [
        {
          h2: 'How accounts get stolen',
          body: 'These messages come from real accounts, not fake ones. According to Bitdefender, many attacks start with malware that steals the Discord session token, which can bypass the password and sometimes two-factor authentication',
          points: [
            'A “game to test” or a file sent by a contact',
            'A fake giveaway asking you to log in or connect a wallet',
            'A QR code presented as a gift: in Discord, it opens a session',
          ],
        },
        {
          h2: 'If it is your account: in this order',
          body: 'Work from a clean device if you can',
          steps: [
            { title: 'Scan your computer', body: 'If malware is still there, changing the password is not enough' },
            { title: 'Change your Discord password', body: 'A new one, used nowhere else' },
            { title: 'Secure your email', body: 'Whoever controls the email can take the account back' },
            { title: 'Turn on two-factor authentication', body: 'Preferably with an authenticator app' },
            { title: 'Remove unknown sessions and apps', body: 'In user settings, check connected devices and authorized apps' },
            { title: 'Warn your contacts', body: 'Tell them not to open anything you sent' },
          ],
        },
        {
          h2: 'If it is a member of your server',
          body: 'A ban punishes the victim. A timeout stops the spam and leaves time to reach them',
          points: [
            'Time the account out and delete the messages',
            'Reach the member outside Discord if you can',
            'If the account has staff permissions, remove its roles right away',
            'Lift the sanction once the account is recovered',
          ],
        },
        {
          h2: 'Filter before anyone clicks',
          body: 'These campaigns often use images, which word filters do not read. Kotbo Vision compares every image to confirmed scams, and reads QR codes and text written in the image. Type /protection scam activer and pick the Delete + timeout action',
        },
      ],
      faq: [
        { q: 'My friend sends a MrBeast link, is it really them?', a: 'Almost certainly not. Open nothing and warn them another way' },
        { q: 'Is changing the password enough?', a: 'Not if your computer is infected. Scan it, then change the password and remove unknown sessions' },
        { q: 'Does two-factor authentication stop everything?', a: 'No. A stolen session token can bypass it. It is still essential, especially for staff' },
      ],
    },
  },
};
