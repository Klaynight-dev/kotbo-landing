/**
 * Les guides du blog, dans l'ordre où l'index les montre : les recherches
 * les plus tapées d'abord. Un fichier par guide, qui répond à une recherche
 * précise (son `title` et son `h1`) ; chaque commande citée se vérifie dans
 * `apps/bot/src/commands` du dépôt produit, sous son nom dans chaque langue
 * (`apps/bot/messages/{fr,en}.json`).
 */
import equilibrerClansDiscord from './equilibrer-clans-discord.js';
import ideesNomsRolesClansDiscord from './idees-noms-roles-clans-discord.js';
import guerreDeClansDiscord from './guerre-de-clans-discord.js';
import partagerCodeDiscord from './partager-code-discord.js';
import defiCodeQuotidienDiscord from './defi-code-quotidien-discord.js';
import communauteDiscordMarque from './communaute-discord-marque.js';
import blogServeurDiscord from './blog-serveur-discord.js';
import serveurDiscordRoleplay from './serveur-discord-roleplay.js';
import suiviActiviteStaffDiscord from './suivi-activite-staff-discord.js';
import configurerServeurDiscordGaming from './configurer-serveur-discord-gaming.js';
import pseudoDiscordDehoist from './pseudo-discord-dehoist.js';
import wikiServeurDiscord from './wiki-serveur-discord.js';
import notificationsReseauxSociauxDiscord from './notifications-reseaux-sociaux-discord.js';
import moderationFuseauxHorairesDiscord from './moderation-fuseaux-horaires-discord.js';
import poissonAvrilDiscord from './poisson-avril-discord.js';
import modeLentDiscord from './mode-lent-discord.js';
import automatisationDiscordSansCode from './automatisation-discord-sans-code.js';
import serveurDiscordStreamer from './serveur-discord-streamer.js';
import restaurerSalonSupprimeDiscord from './restaurer-salon-supprime-discord.js';
import supprimerMessagesDiscord from './supprimer-messages-discord.js';
import boostServeurDiscord from './boost-serveur-discord.js';
import accesDashboardStaffDiscord from './acces-dashboard-staff-discord.js';
import decouverteServeurDiscord from './decouverte-serveur-discord.js';
import salonsMortsDiscord from './salons-morts-discord.js';
import messageDepartDiscord from './message-depart-discord.js';
import filtrerImagesNsfwDiscord from './filtrer-images-nsfw-discord.js';
import webhookDiscord from './webhook-discord.js';
import promotionStaffDiscord from './promotion-staff-discord.js';
import recompenseQuotidienneDiscord from './recompense-quotidienne-discord.js';
import analyserStatistiquesServeurDiscord from './analyser-statistiques-serveur-discord.js';
import _2faModerationDiscord from './2fa-moderation-discord.js';
import modererVocalDiscord from './moderer-vocal-discord.js';
import boutiqueDiscord from './boutique-discord.js';
import disciplineStaffDiscord from './discipline-staff-discord.js';
import niveauVerificationDiscord from './niveau-verification-discord.js';
import dropsDiscord from './drops-discord.js';
import sondageDiscord from './sondage-discord.js';
import spamMentionsDiscord from './spam-mentions-discord.js';
import serveurStaffDiscord from './serveur-staff-discord.js';
import promouvoirServeurDiscord from './promouvoir-serveur-discord.js';
import evenementsPlanifiesDiscord from './evenements-planifies-discord.js';
import quetesDiscord from './quetes-discord.js';
import motsInterditsDiscord from './mots-interdits-discord.js';
import formerNouveauxModerateursDiscord from './former-nouveaux-moderateurs-discord.js';
import autoroleDiscord from './autorole-discord.js';
import saisonsClassementDiscord from './saisons-classement-discord.js';
import bloquerLiensDiscord from './bloquer-liens-discord.js';
import salonForumDiscord from './salon-forum-discord.js';
import reunionStaffDiscord from './reunion-staff-discord.js';
import systemePrestigeDiscord from './systeme-prestige-discord.js';
import permissionAdministrateurBotDiscord from './permission-administrateur-bot-discord.js';
import programmerMessageDiscord from './programmer-message-discord.js';
import doublesComptesVotesDiscord from './doubles-comptes-votes-discord.js';
import meilleurBotModerationDiscord from './meilleur-bot-moderation-discord.js';
import ideesEvenementsDiscord from './idees-evenements-discord.js';
import serveurCommunautaireDiscord from './serveur-communautaire-discord.js';
import evaluationStaffDiscord from './evaluation-staff-discord.js';
import signalerContournementBanDiscord from './signaler-contournement-ban-discord.js';
import protegerMineursServeurDiscord from './proteger-mineurs-serveur-discord.js';
import ideesSalonsDiscord from './idees-salons-discord.js';
import classementDiscord from './classement-discord.js';
import arnaqueFauxJeuDiscord from './arnaque-faux-jeu-discord.js';
import historiqueSanctionsMembreDiscord from './historique-sanctions-membre-discord.js';
import tailleBanniereIconeDiscord from './taille-banniere-icone-discord.js';
import saintValentinServeurDiscord from './saint-valentin-serveur-discord.js';
import absencesStaffDiscord from './absences-staff-discord.js';
import faussesInvitationsDiscord from './fausses-invitations-discord.js';
import ideesRolesDiscord from './idees-roles-discord.js';
import imageBienvenueDiscord from './image-bienvenue-discord.js';
import fauxStaffDiscordArnaque from './faux-staff-discord-arnaque.js';
import comptesDormantsDiscord from './comptes-dormants-discord.js';
import onboardingDiscord from './onboarding-discord.js';
import devenirModerateurDiscord from './devenir-moderateur-discord.js';
import timeoutDiscord from './timeout-discord.js';
import meilleursBotsDiscord from './meilleurs-bots-discord.js';
import recompensesNiveauxRolesDiscord from './recompenses-niveaux-roles-discord.js';
import hierarchieRolesDiscord from './hierarchie-roles-discord.js';
import debannirQuelquUnDiscord from './debannir-quelqu-un-discord.js';
import tokenGrabberDiscord from './token-grabber-discord.js';
import ajouterBotDiscordServeur from './ajouter-bot-discord-serveur.js';
import doubleCompteVpnDetectionDiscord from './double-compte-vpn-detection-discord.js';
import guideModerateurDiscord from './guide-moderateur-discord.js';
import carteRangDiscordPersonnalisee from './carte-rang-discord-personnalisee.js';
import horodatageDiscordTimestamp from './horodatage-discord-timestamp.js';
import doublesComptesAutorisesDiscord from './doubles-comptes-autorises-discord.js';
import arnaqueQrCodeDiscord from './arnaque-qr-code-discord.js';
import permissionsDiscordExpliquees from './permissions-discord-expliquees.js';
import banIpDiscord from './ban-ip-discord.js';
import botAnniversaireDiscord from './bot-anniversaire-discord.js';
import rolesStaffDiscordListe from './roles-staff-discord-liste.js';
import verifierAgeCompteDiscord from './verifier-age-compte-discord.js';
import miseEnFormeTexteDiscord from './mise-en-forme-texte-discord.js';
import commentReconnaitreDoubleCompteDiscord from './comment-reconnaitre-double-compte-discord.js';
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
import modelesAegisaiKotoxi from './modeles-aegisai-kotoxi.js';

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
  equilibrerClansDiscord,
  ideesNomsRolesClansDiscord,
  guerreDeClansDiscord,
  partagerCodeDiscord,
  defiCodeQuotidienDiscord,
  communauteDiscordMarque,
  blogServeurDiscord,
  serveurDiscordRoleplay,
  suiviActiviteStaffDiscord,
  configurerServeurDiscordGaming,
  pseudoDiscordDehoist,
  wikiServeurDiscord,
  notificationsReseauxSociauxDiscord,
  moderationFuseauxHorairesDiscord,
  poissonAvrilDiscord,
  modeLentDiscord,
  automatisationDiscordSansCode,
  serveurDiscordStreamer,
  restaurerSalonSupprimeDiscord,
  supprimerMessagesDiscord,
  boostServeurDiscord,
  accesDashboardStaffDiscord,
  decouverteServeurDiscord,
  salonsMortsDiscord,
  messageDepartDiscord,
  filtrerImagesNsfwDiscord,
  webhookDiscord,
  promotionStaffDiscord,
  recompenseQuotidienneDiscord,
  analyserStatistiquesServeurDiscord,
  _2faModerationDiscord,
  modererVocalDiscord,
  boutiqueDiscord,
  disciplineStaffDiscord,
  niveauVerificationDiscord,
  dropsDiscord,
  sondageDiscord,
  spamMentionsDiscord,
  serveurStaffDiscord,
  promouvoirServeurDiscord,
  evenementsPlanifiesDiscord,
  quetesDiscord,
  motsInterditsDiscord,
  formerNouveauxModerateursDiscord,
  autoroleDiscord,
  saisonsClassementDiscord,
  bloquerLiensDiscord,
  salonForumDiscord,
  reunionStaffDiscord,
  systemePrestigeDiscord,
  permissionAdministrateurBotDiscord,
  programmerMessageDiscord,
  doublesComptesVotesDiscord,
  meilleurBotModerationDiscord,
  ideesEvenementsDiscord,
  serveurCommunautaireDiscord,
  evaluationStaffDiscord,
  signalerContournementBanDiscord,
  protegerMineursServeurDiscord,
  ideesSalonsDiscord,
  classementDiscord,
  arnaqueFauxJeuDiscord,
  historiqueSanctionsMembreDiscord,
  tailleBanniereIconeDiscord,
  saintValentinServeurDiscord,
  absencesStaffDiscord,
  faussesInvitationsDiscord,
  ideesRolesDiscord,
  imageBienvenueDiscord,
  fauxStaffDiscordArnaque,
  comptesDormantsDiscord,
  onboardingDiscord,
  devenirModerateurDiscord,
  timeoutDiscord,
  meilleursBotsDiscord,
  recompensesNiveauxRolesDiscord,
  hierarchieRolesDiscord,
  debannirQuelquUnDiscord,
  tokenGrabberDiscord,
  ajouterBotDiscordServeur,
  doubleCompteVpnDetectionDiscord,
  guideModerateurDiscord,
  carteRangDiscordPersonnalisee,
  horodatageDiscordTimestamp,
  doublesComptesAutorisesDiscord,
  arnaqueQrCodeDiscord,
  permissionsDiscordExpliquees,
  banIpDiscord,
  botAnniversaireDiscord,
  rolesStaffDiscordListe,
  verifierAgeCompteDiscord,
  miseEnFormeTexteDiscord,
  commentReconnaitreDoubleCompteDiscord,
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
  modelesAegisaiKotoxi,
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
