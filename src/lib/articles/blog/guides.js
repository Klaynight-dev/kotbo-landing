/**
 * Les guides du blog, dans l'ordre où l'index les montre : les recherches
 * les plus tapées d'abord. Un fichier par guide, qui répond à une recherche
 * précise (son `title` et son `h1`) ; chaque commande citée se vérifie dans
 * `apps/bot/src/commands` du dépôt produit, sous son nom dans chaque langue
 * (`apps/bot/messages/{fr,en}.json`).
 */
import faireUnGiveawayDiscord from './faire-un-giveaway-discord.js';
import messageBienvenueDiscord from './message-bienvenue-discord.js';
import protegerServeurDiscordRaid from './proteger-serveur-discord-raid.js';
import roleReactionDiscord from './role-reaction-discord.js';
import sanctionsDiscordWarnMuteBan from './sanctions-discord-warn-mute-ban.js';
import verificationCaptchaDiscord from './verification-captcha-discord.js';
import bloquerArnaquesNitroPhishingDiscord from './bloquer-arnaques-nitro-phishing-discord.js';
import rendreServeurDiscordActif from './rendre-serveur-discord-actif.js';
import botEconomieDiscord from './bot-economie-discord.js';
import notificationTwitchYoutubeDiscord from './notification-twitch-youtube-discord.js';
import salonVocalTemporaireDiscord from './salon-vocal-temporaire-discord.js';
import statistiquesServeurDiscord from './statistiques-serveur-discord.js';
import creerEmbedDiscord from './creer-embed-discord.js';
import recrutementStaffDiscord from './recrutement-staff-discord.js';
import appelBanDiscordFormulaireUnban from './appel-ban-discord-formulaire-unban.js';
import salonSuggestionDiscord from './salon-suggestion-discord.js';
import gererServeurDiscordIa from './gerer-serveur-discord-ia.js';
import creerSiteServeurDiscord from './creer-site-serveur-discord.js';
import trackerInvitationsDiscord from './tracker-invitations-discord.js';
import rappelBumpDisboard from './rappel-bump-disboard.js';
import partenariatServeurDiscord from './partenariat-serveur-discord.js';
import relierServeursDiscord from './relier-serveurs-discord.js';
import systemeClanDiscord from './systeme-clan-discord.js';
import systemeReputationDiscord from './systeme-reputation-discord.js';
import starboardDiscord from './starboard-discord.js';
import botTicketDiscord from './bot-ticket-discord.js';
import systemeNiveauxXpDiscord from './systeme-niveaux-xp-discord.js';
import automodDiscordAntiSpam from './automod-discord-anti-spam.js';
import salonLogsDiscord from './salon-logs-discord.js';
import reglementServeurDiscord from './reglement-serveur-discord.js';
import sauvegardeServeurDiscord from './sauvegarde-serveur-discord.js';
import quizEvenementDiscord from './quiz-evenement-discord.js';
import confessionAnonymeDiscord from './confession-anonyme-discord.js';
import jeuxSalonFunDiscord from './jeux-salon-fun-discord.js';
import formulaireCandidatureDiscord from './formulaire-candidature-discord.js';
import detecterDoublesComptesDiscord from './detecter-doubles-comptes-discord.js';
import annoncesActualitesRssDiscord from './annonces-actualites-rss-discord.js';
import contournementBanDiscord from './contournement-ban-discord.js';
import choisirBotDetectionDoublesComptesDiscord from './choisir-bot-detection-doubles-comptes-discord.js';
import securiserServeurDiscordChecklist from './securiser-serveur-discord-checklist.js';
import moderationIaDiscordAegisai from './moderation-ia-discord-aegisai.js';
import apiModerationIaBotDiscord from './api-moderation-ia-bot-discord.js';

import unSeulBotDiscordToutEnUn from './un-seul-bot-discord-tout-en-un.js';
import verificationAgeDiscordAdmins from './verification-age-discord-admins.js';
import eviterEpuisementStaffDiscord from './eviter-epuisement-staff-discord.js';
import garderSesMembresDiscord from './garder-ses-membres-discord.js';
import bilanAnnuelServeurDiscord from './bilan-annuel-serveur-discord.js';
import quitterMee6SansPerdreNiveaux from './quitter-mee6-sans-perdre-niveaux.js';
import antiNukeDiscordCompteStaffPirate from './anti-nuke-discord-compte-staff-pirate.js';
import giveawayDiscordSansTriche from './giveaway-discord-sans-triche.js';
import compteDiscordPirateFauxConcours from './compte-discord-pirate-faux-concours.js';
import messagesDiscordSurGoogle from './messages-discord-sur-google.js';

/** @type {import('../blog.js').BlogPost[]} */
export const GUIDES = [
  unSeulBotDiscordToutEnUn,
  verificationAgeDiscordAdmins,
  eviterEpuisementStaffDiscord,
  garderSesMembresDiscord,
  bilanAnnuelServeurDiscord,
  quitterMee6SansPerdreNiveaux,
  antiNukeDiscordCompteStaffPirate,
  giveawayDiscordSansTriche,
  compteDiscordPirateFauxConcours,
  messagesDiscordSurGoogle,
  faireUnGiveawayDiscord,
  botTicketDiscord,
  systemeNiveauxXpDiscord,
  automodDiscordAntiSpam,
  moderationIaDiscordAegisai,
  apiModerationIaBotDiscord,
  messageBienvenueDiscord,
  protegerServeurDiscordRaid,
  securiserServeurDiscordChecklist,
  roleReactionDiscord,
  sanctionsDiscordWarnMuteBan,
  verificationCaptchaDiscord,
  bloquerArnaquesNitroPhishingDiscord,
  rendreServeurDiscordActif,
  botEconomieDiscord,
  notificationTwitchYoutubeDiscord,
  salonVocalTemporaireDiscord,
  statistiquesServeurDiscord,
  creerEmbedDiscord,
  recrutementStaffDiscord,
  appelBanDiscordFormulaireUnban,
  salonSuggestionDiscord,
  gererServeurDiscordIa,
  creerSiteServeurDiscord,
  trackerInvitationsDiscord,
  rappelBumpDisboard,
  partenariatServeurDiscord,
  relierServeursDiscord,
  systemeClanDiscord,
  systemeReputationDiscord,
  starboardDiscord,
  salonLogsDiscord,
  reglementServeurDiscord,
  sauvegardeServeurDiscord,
  quizEvenementDiscord,
  confessionAnonymeDiscord,
  jeuxSalonFunDiscord,
  formulaireCandidatureDiscord,
  detecterDoublesComptesDiscord,
  contournementBanDiscord,
  choisirBotDetectionDoublesComptesDiscord,
  annoncesActualitesRssDiscord,
];
