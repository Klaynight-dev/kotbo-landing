/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'verification-age-discord-admins', en: 'discord-age-verification-for-admins' },
  date: '2026-12-29',
  author: 'Kotbo',
  modules: ['security_verification'],
  series: 'security',
  text: {
    fr: {
      title: 'Vérification d’âge Discord : le guide des admins',
      h1: 'Vérification d’âge sur Discord : ce que les admins doivent savoir',
      description:
        'Vérification d’âge Discord depuis septembre 2026 : tranches d’âge, accès aux serveurs et salons restreints, méthodes proposées et réponses à donner aux membres.',
      lead: 'Discord a commencé le déploiement de sa vérification d’âge le 23 septembre 2026. Tes membres posent des questions quand un salon disparaît : voici de quoi leur répondre',
      sections: [
        {
          h2: 'Comment Discord classe les comptes',
          body: 'Un modèle estime la tranche d’âge à partir de signaux du compte : les serveurs et jeux auxquels il est lié, son activité générale et son ancienneté. Discord indique qu’il ne regarde ni les messages ni les appels, et que plus de 90 % des utilisateurs n’auront rien à confirmer. D’après Discord, ce modèle n’est pas disponible au Royaume-Uni ni en Australie',
        },
        {
          h2: 'Ce qui change pour tes membres',
          body: 'Trois situations',
          items: [
            { title: 'Adulte', body: 'Rien ne change' },
            { title: 'Adolescent (13 à 17 ans)', body: 'Pas d’accès aux serveurs, salons et commandes de bots réservés aux adultes. Les images sensibles sont floutées ou bloquées, et les messages d’inconnus passent par les demandes de message' },
            { title: 'Âge non confirmé', body: 'Les mêmes protections, avec des différences sur la visibilité du profil' },
          ],
        },
        {
          h2: 'Confirmer son âge',
          body: 'La tranche d’âge se consulte dans User Settings > Account Status. Les méthodes annoncées sont la carte bancaire, les boutiques d’applications Apple et Google, Google Wallet pour certains passeports, un selfie vidéo, une pièce d’identité et AgeKey. Leur disponibilité varie selon le pays',
        },
        {
          h2: 'Ce que tu peux faire en tant qu’admin',
          body: 'Tu ne peux pas modifier la tranche d’âge d’un membre',
          steps: [
            { title: 'Fais le tri dans tes salons', body: 'Ne marque comme réservé aux adultes que ce qui doit l’être' },
            { title: 'Pense aux salons spoiler', body: 'Discord les propose pour les sujets qui ne relèvent pas d’un contenu adulte' },
            { title: 'Écris une réponse type', body: 'Où vérifier sa tranche d’âge, et le rappel que le staff ne demande jamais de pièce d’identité' },
          ],
        },
        {
          h2: 'Attention aux faux vérificateurs',
          body: 'Personne dans ton équipe ne doit réclamer de document, de code de connexion ou de scan de QR code. La vérification d’arrivée d’un bot, comme le captcha de Kotbo, sert à bloquer les robots : elle ne vérifie pas l’âge',
        },
      ],
      faq: [
        { q: 'Un admin peut-il voir l’âge d’un membre ?', a: 'Non. Discord indique que la tranche d’âge n’apparaît ni sur le profil ni pour les autres membres' },
        { q: 'Pourquoi un membre ne voit-il plus un salon ?', a: 'Si le salon est réservé aux adultes et que son compte est classé adolescent ou non confirmé, il n’y a plus accès' },
        { q: 'Un bot Discord peut-il vérifier l’âge ?', a: 'Ne demande pas de pièce d’identité par bot ou en message privé. Renvoie vers les réglages de Discord' },
      ],
    },
    en: {
      title: 'Discord age verification: a guide for admins',
      h1: 'Discord age verification: what admins need to know',
      description:
        'Discord age verification since September 2026: age groups, access to restricted servers and channels, available methods and answers for members.',
      lead: 'Discord started rolling out age verification on September 23, 2026. Members ask questions when a channel disappears: here is how to answer them',
      sections: [
        {
          h2: 'How Discord groups accounts',
          body: 'A model estimates the age group from account signals: the servers and games it is connected to, general activity and account history. Discord says it does not look at messages or calls, and that more than 90% of users will not have to confirm anything. According to Discord, the model is not available in the UK and Australia',
        },
        {
          h2: 'What changes for your members',
          body: 'Three cases',
          items: [
            { title: 'Adult', body: 'Nothing changes' },
            { title: 'Teen (13 to 17)', body: 'No access to age-restricted servers, channels and bot commands. Sensitive images are blurred or blocked, and messages from non-friends go to message requests' },
            { title: 'Unconfirmed', body: 'The same protections, with differences in profile visibility' },
          ],
        },
        {
          h2: 'Confirming an age',
          body: 'The age group shows in User Settings > Account Status. Announced methods are credit card, the Apple and Google app stores, Google Wallet for some passports, a video selfie, an ID scan and AgeKey. Availability depends on the country',
        },
        {
          h2: 'What you can do as an admin',
          body: 'You cannot change a member’s age group',
          steps: [
            { title: 'Sort your channels', body: 'Only mark as age-restricted what must be' },
            { title: 'Consider spoiler channels', body: 'Discord offers them for topics that are not adult content' },
            { title: 'Write a standard answer', body: 'Where to check the age group, and a reminder that staff never ask for ID' },
          ],
        },
        {
          h2: 'Beware of fake verifiers',
          body: 'Nobody on your team should ask for a document, a login code or a QR code scan. A bot’s join verification, such as Kotbo’s captcha, blocks automated accounts: it does not check age',
        },
      ],
      faq: [
        { q: 'Can an admin see a member’s age?', a: 'No. Discord says the age group is not shown on the profile or to other members' },
        { q: 'Why can a member no longer see a channel?', a: 'If the channel is age-restricted and their account is classed as teen or unconfirmed, access is gone' },
        { q: 'Can a Discord bot verify age?', a: 'Do not collect ID through a bot or direct messages. Send people to Discord’s settings' },
      ],
    },
  },
};
