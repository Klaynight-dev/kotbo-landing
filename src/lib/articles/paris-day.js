/** La date en France, AAAA-MM-JJ : les billets datés se publient sur elle, pas sur l'UTC. */
export const parisDay = (now = new Date()) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(now);
