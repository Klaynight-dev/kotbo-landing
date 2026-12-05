/** @type {import('../blog.js').BlogPost} */
export default {
  slug: { fr: 'modeles-aegisai-kotoxi', en: 'aegisai-models-kotoxi' },
  date: '2026-12-05',
  author: 'Kotbo',
  /** Aucun module dédié à l'API externe : settings. */
  modules: ['settings'],
  text: {
    fr: {
      title: 'Kotoxi, Kotoxi Fast, Kotémote, Kotopic : les modèles AegisAI',
      h1: 'Les modèles AegisAI by Kotbo : Kotoxi Fast répond en environ 5 µs',
      description:
        'Kotoxi Fast, Kotoxi, Kotémote et Kotopic : les modèles d’AegisAI by Kotbo, et la cascade qui n’appelle le modèle ONNX qu’en cas de doute sur un message.',
      lead: 'Les modèles d’AegisAI by Kotbo ont désormais un nom : Kotoxi, Kotoxi Fast, Kotémote et Kotopic. Et pour la toxicité, ils travaillent en cascade : le plus rapide passe d’abord, le plus avancé n’intervient que s’il y a un doute',
      sections: [
        {
          h2: 'Quatre modèles, quatre rôles',
          body: 'Chaque modèle a un travail précis',
          items: [
            { title: 'Kotoxi Fast', body: 'Un modèle n-gram qui juge la toxicité en environ 5 µs' },
            { title: 'Kotoxi', body: 'Un modèle de traitement du langage (NLP) au format ONNX, plus avancé, qui tranche les cas douteux' },
            { title: 'Kotémote', body: 'Le modèle ONNX qui reconnaît l’émotion dominante d’un message' },
            { title: 'Kotopic', body: 'La détection du sujet d’un message. Il n’a pas encore de route dans l’API publique' },
          ],
        },
        {
          h2: 'Comment marche la cascade',
          body: 'Tous les messages n’ont pas besoin du même effort',
          steps: [
            { title: 'Kotoxi Fast lit le message', body: 'Il passe en premier sur chaque analyse de toxicité' },
            { title: 'S’il est sûr, c’est fini', body: 'Sa réponse est retenue, en environ 5 µs' },
            { title: 'S’il doute, il appelle Kotoxi', body: 'Le modèle ONNX reprend le message. C’est un peu plus long, mais l’analyse est plus poussée' },
          ],
        },
        {
          h2: 'Ce que ça change pour ton bot',
          body: 'La bascule se fait côté API',
          points: [
            'Aucun paramètre à ajouter : tu appelles les routes de toxicité comme avant',
            'Les ~5 µs sont le temps de réponse du modèle : une requête HTTP complète ajoute le trajet réseau',
            'La documentation de l’API est sur kotbo.fr/docs/aide/aegisai-api',
          ],
        },
      ],
      faq: [
        { q: 'Quelle différence entre Kotoxi et Kotoxi Fast ?', a: 'Kotoxi Fast est un modèle n-gram qui répond en environ 5 µs. Kotoxi est un modèle NLP au format ONNX, plus avancé et un peu plus lent, appelé quand Kotoxi Fast doute' },
        { q: 'Dois-je choisir le modèle dans ma requête ?', a: 'Non. La cascade est automatique' },
        { q: 'Kotopic est-il disponible dans l’API ?', a: 'Pas encore : aucune route publique ne l’expose pour le moment' },
      ],
    },
    en: {
      title: 'Kotoxi, Kotoxi Fast, Kotémote, Kotopic: the AegisAI models',
      h1: 'The AegisAI by Kotbo models: Kotoxi Fast answers in about 5 µs',
      description:
        'Kotoxi Fast, Kotoxi, Kotémote and Kotopic: the AegisAI by Kotbo models, and the cascade that only calls the ONNX model when a message is in doubt.',
      lead: 'The AegisAI by Kotbo models now have names: Kotoxi, Kotoxi Fast, Kotémote and Kotopic. For toxicity they work as a cascade: the fastest goes first, and the more advanced one only steps in when in doubt',
      sections: [
        {
          h2: 'Four models, four roles',
          body: 'Each model has a precise job',
          items: [
            { title: 'Kotoxi Fast', body: 'An n-gram model that scores toxicity in about 5 µs' },
            { title: 'Kotoxi', body: 'A more advanced natural language processing (NLP) model in ONNX format that settles doubtful cases' },
            { title: 'Kotémote', body: 'The ONNX model that recognises the dominant emotion of a message' },
            { title: 'Kotopic', body: 'Topic detection for a message. It has no public API route yet' },
          ],
        },
        {
          h2: 'How the cascade works',
          body: 'Not every message needs the same effort',
          steps: [
            { title: 'Kotoxi Fast reads the message', body: 'It goes first on every toxicity analysis' },
            { title: 'If it is confident, that is it', body: 'Its answer is kept, in about 5 µs' },
            { title: 'If in doubt, it calls Kotoxi', body: 'The ONNX model takes the message over. It takes a bit longer for a deeper analysis' },
          ],
        },
        {
          h2: 'What it means for your bot',
          body: 'The switch happens on the API side',
          points: [
            'No new parameter: call the toxicity routes as before',
            'The ~5 µs figure is the model response time: a full HTTP request adds the network round trip',
            'The API documentation lives at kotbo.fr/docs/en/aide/aegisai-api',
          ],
        },
      ],
      faq: [
        { q: 'What is the difference between Kotoxi and Kotoxi Fast?', a: 'Kotoxi Fast is an n-gram model answering in about 5 µs. Kotoxi is a more advanced and slightly slower NLP model in ONNX format, called when Kotoxi Fast is in doubt' },
        { q: 'Do I need to pick a model in my request?', a: 'No. The cascade is automatic' },
        { q: 'Is Kotopic available in the API?', a: 'Not yet: no public route exposes it for now' },
      ],
    },
  },
};
