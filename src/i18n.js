import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const en = {
  demo: 'Demo: Astrale Soft is a fictional company. Use made-up details only. Everything is deleted every night.',
  loading: 'Loading…', retry: 'Try again', close: 'Close', save: 'Save', cancel: 'Cancel', saved: 'Saved.',
  nav: { home: 'Home', leave: 'My leave', team: 'Team', rules: 'Company rules', assistant: 'Assistant', approvals: 'Approvals', staff: 'Staff', activity: 'Activity' },
  role: { employee: 'Employee', manager: 'Manager', hr: 'HR', viewAs: 'View as' },
  start: {
    title: 'A simple HR app for a small company', intro: 'Choose who you want to be. You get your own private copy of the company, and you can change person at any time.',
    employee: 'Maya, a developer. Ask for leave and read the company rules.', manager: 'Dev, head of a team. Approve or refuse leave.',
    hr: 'Kiran, in HR. Manage staff, leave and company rules.', go: 'Start as {{role}}', busy: 'Preparing your company…', ended: 'Your demo has ended. Start a new one below.',
  },
  home: { hello: 'Hello, {{name}}', left: '{{count}} day left', left_other: '{{count}} days left', of: 'of {{total}} in {{year}}', waitingDays: '{{count}} waiting for a decision', ask: 'Ask for leave', decide: '{{count}} request to decide', decide_other: '{{count}} requests to decide', next: 'Your next leave', none: 'You have no leave planned.', manager: 'Manager: {{name}}' },
  kind: { annual: 'Annual leave', sick: 'Sick leave' },
  status: { pending: 'Waiting', approved: 'Approved', refused: 'Refused', cancelled: 'Cancelled' },
  leave: {
    ask: 'Ask for leave', type: 'Type', first: 'First day', last: 'Last day', note: 'Note (optional)', noteHelp: 'Only your manager and HR can read this.',
    send: 'Send request', sent: 'Your request was sent.', days: '{{count}} working day', days_other: '{{count}} working days', after: '{{count}} day left after this', after_other: '{{count}} days left after this',
    away: 'Also away in your team', nobody: 'No one else in your team is away.', holidays: 'Holidays, not counted', mine: 'My requests', none: 'No requests yet.', cancel: 'Cancel request', sure: 'Cancel this request?', by: 'Decided by {{name}}',
  },
  team: { title: 'Team calendar', intro: 'Approved leave in {{dept}}. Reasons are private.', weekend: 'Weekend', holiday: 'Holiday', away: 'Away', prev: 'Previous month', next: 'Next month', nobody: 'No one is away this month.', legend: 'Colours' },
  rules: { search: 'Search the rules', none: 'No rules match your search.', edit: 'Edit', heading: 'Heading', text: 'Text', pageTitle: 'Page title' },
  approvals: { none: 'Nothing to decide. All done!', approve: 'Approve', refuse: 'Refuse', comment: 'Comment (optional)', left: 'Days left if approved: {{count}}', done: { approved: 'Approved.', refused: 'Refused.' } },
  staff: { add: 'Add a person', name: 'Name', firstName: 'First name', lastName: 'Last name', email: 'Email (must end in @example.com)', job: 'Job', department: 'Department', manager: 'Manager', startDate: 'First day at work', annual: 'Annual days', carried: 'Carried days', sick: 'Sick days', left: 'Annual days left', edit: 'Edit', inactive: 'Left the company', deactivate: 'Mark as left', reactivate: 'Mark as working here', search: 'Find a person', sure: 'Mark this person as having left?' },
  activity: { title: 'Activity', intro: 'Who changed what, newest first.', none: 'Nothing yet.', leave_requested: 'asked for leave', leave_approved: 'approved leave', leave_refused: 'refused leave', leave_cancelled: 'cancelled leave', staff_added: 'added a person', staff_changed: 'changed a person', policy_changed: 'changed a company rule' },
  assistant: {
    intro: 'Ask about company rules or your own leave.', notice: 'Your question, the company rules and today’s date go to an AI. Your records do not. It can make mistakes, so check the answer.', off: 'The assistant uses a free AI that runs on the developer’s laptop, so you can’t use it online. Watch it in this video. Every other page works here.', video: 'Video of the assistant (about 1 minute 30, no sound)', videoText: 'The video shows the real assistant at real speed. It has no sound: the captions explain each step. Maya asks about her leave and a company rule, prepares a request and sends it. A trick is refused. Her manager approves the leave.',
    you: 'You', label: 'Your question', ask: 'Ask', thinking: 'Thinking… this can take up to a minute.', examples: 'Example questions', source: 'Source: {{page}}',
    example1: 'How many leave days do I have left?', example2: 'Can I carry over unused days?', example3: 'Who is away from 14 to 18 December 2026?', example4: 'I want leave from 8 to 10 February 2027.',
    unknown: 'I couldn’t find this in the company rules. Please ask HR.', none: 'I can only help with company rules and your own leave.', dates_prepare_leave: 'Which dates? For example: “I want leave from 8 to 10 February 2027.”', dates_who_is_away: 'Which dates? For example: “Who is away from 14 to 18 December 2026?”',
    draft: 'Draft request', check: 'Check the dates. Nothing is sent until you click.', form: 'Use the form instead',
  },
  notFound: 'This page does not exist.',
  error: {
    assistant_off: 'The assistant is not available.', assistant_down: 'The assistant can’t answer right now. You can still use the other pages.', assistant_limit: 'You have used all your questions for this demo.', assistant_busy: 'The assistant has reached its limit for today.', unreachable: 'Agorana HR can’t be reached. Please try again.', not_found: 'Not found.', forbidden: 'You are not allowed to do this.', bad_input: 'Some of the information is missing or not valid.',
    server: 'Something went wrong. Please try again.', too_many: 'Too many tries. Please wait a few minutes.', session_ended: 'Your demo has ended. Please start again.', demo_full: 'The demo is full today. Please come back tomorrow.',
    end_before_start: 'The last day is before the first day.', annual_future: 'Annual leave must start tomorrow or later.', sick_too_old: 'Sick leave can start up to {{days}} days ago.', too_far: 'That date is too far away.', year_not_ready: 'The official holidays for that year are not in the app yet.', two_years: 'Make one request for each year.',
    no_working_days: 'There are no working days in those dates.', overlap: 'You already have leave from {{start}} to {{end}}.', not_enough: 'This needs {{days}} days, but you have {{left}} left.', own_request: 'You cannot decide your own request.',
    already_decided: 'This request was already decided or cancelled.', not_enough_now: 'There are not enough days left to approve this.', cannot_cancel: 'This request can no longer be cancelled.', bad_manager: 'Choose another manager.', manager_loop: 'That person reports to this employee.',
    demo_email: 'Use an @example.com address. Please don’t enter real details.', staff_full: 'The demo company can have up to 60 people.', email_used: 'Someone already has that email address.', own_record: 'Ask another HR colleague to change your own record.', has_team: 'Give this person’s team another manager first.', demo_person: 'This person is needed for the demo.',
  },
}

const fr = {
  demo: 'Démo : Astrale Soft est une entreprise fictive. N’utilisez que des informations inventées. Tout est effacé chaque nuit.',
  loading: 'Chargement…', retry: 'Réessayer', close: 'Fermer', save: 'Enregistrer', cancel: 'Annuler', saved: 'Enregistré.',
  nav: { home: 'Accueil', leave: 'Mes congés', team: 'Équipe', rules: 'Règles', assistant: 'Assistant', approvals: 'À décider', staff: 'Personnel', activity: 'Activité' },
  role: { employee: 'Employé', manager: 'Responsable', hr: 'RH', viewAs: 'Voir comme' },
  start: {
    title: 'Une application RH simple pour une petite entreprise', intro: 'Choisissez qui vous voulez être. Vous recevez votre propre copie de l’entreprise et vous pouvez changer de personne à tout moment.',
    employee: 'Maya, développeuse. Demander un congé et lire les règles.', manager: 'Dev, à la tête d’une équipe. Accepter ou refuser des congés.',
    hr: 'Kiran, aux RH. Gérer le personnel, les congés et les règles.', go: 'Commencer : {{role}}', busy: 'Préparation de votre entreprise…', ended: 'Votre démo est terminée. Commencez-en une nouvelle ci-dessous.',
  },
  home: { hello: 'Bonjour, {{name}}', left: '{{count}} jour restant', left_other: '{{count}} jours restants', left_many: '{{count}} jours restants', of: 'sur {{total}} en {{year}}', waitingDays: '{{count}} en attente de décision', ask: 'Demander un congé', decide: '{{count}} demande à décider', decide_other: '{{count}} demandes à décider', decide_many: '{{count}} demandes à décider', next: 'Votre prochain congé', none: 'Vous n’avez aucun congé prévu.', manager: 'Responsable : {{name}}' },
  kind: { annual: 'Congé annuel', sick: 'Congé maladie' },
  status: { pending: 'En attente', approved: 'Accepté', refused: 'Refusé', cancelled: 'Annulé' },
  leave: {
    ask: 'Demander un congé', type: 'Type', first: 'Premier jour', last: 'Dernier jour', note: 'Note (facultatif)', noteHelp: 'Seuls votre responsable et les RH peuvent la lire.',
    send: 'Envoyer la demande', sent: 'Votre demande a été envoyée.', days: '{{count}} jour ouvré', days_other: '{{count}} jours ouvrés', days_many: '{{count}} jours ouvrés', after: '{{count}} jour restant ensuite', after_other: '{{count}} jours restants ensuite', after_many: '{{count}} jours restants ensuite',
    away: 'Aussi absents dans votre équipe', nobody: 'Personne d’autre n’est absent dans votre équipe.', holidays: 'Jours fériés, non comptés', mine: 'Mes demandes', none: 'Aucune demande.', cancel: 'Annuler la demande', sure: 'Annuler cette demande ?', by: 'Décidé par {{name}}',
  },
  team: { title: 'Calendrier de l’équipe', intro: 'Congés acceptés : {{dept}}. Les raisons sont privées.', weekend: 'Week-end', holiday: 'Jour férié', away: 'Absent', prev: 'Mois précédent', next: 'Mois suivant', nobody: 'Personne n’est absent ce mois-ci.', legend: 'Couleurs' },
  rules: { search: 'Chercher dans les règles', none: 'Aucune règle ne correspond.', edit: 'Modifier', heading: 'Titre', text: 'Texte', pageTitle: 'Titre de la page' },
  approvals: { none: 'Rien à décider. Tout est fait !', approve: 'Accepter', refuse: 'Refuser', comment: 'Commentaire (facultatif)', left: 'Jours restants si accepté : {{count}}', done: { approved: 'Accepté.', refused: 'Refusé.' } },
  staff: { add: 'Ajouter une personne', name: 'Nom', firstName: 'Prénom', lastName: 'Nom de famille', email: 'E-mail (doit finir par @example.com)', job: 'Poste', department: 'Service', manager: 'Responsable', startDate: 'Premier jour de travail', annual: 'Jours annuels', carried: 'Jours reportés', sick: 'Jours maladie', left: 'Jours annuels restants', edit: 'Modifier', inactive: 'A quitté l’entreprise', deactivate: 'Marquer comme parti', reactivate: 'Marquer comme présent', search: 'Trouver une personne', sure: 'Marquer cette personne comme partie ?' },
  activity: { title: 'Activité', intro: 'Qui a changé quoi, du plus récent au plus ancien.', none: 'Rien pour le moment.', leave_requested: 'a demandé un congé', leave_approved: 'a accepté un congé', leave_refused: 'a refusé un congé', leave_cancelled: 'a annulé un congé', staff_added: 'a ajouté une personne', staff_changed: 'a modifié une personne', policy_changed: 'a modifié une règle' },
  assistant: {
    intro: 'Posez une question sur les règles ou sur vos congés.', notice: 'Votre question, les règles et la date du jour sont envoyées à une IA. Pas vos données. Elle peut se tromper : vérifiez la réponse.', off: 'L’assistant utilise une IA gratuite sur l’ordinateur du développeur : il ne marche donc pas en ligne. Regardez-le dans cette vidéo. Toutes les autres pages fonctionnent ici.', video: 'Vidéo de l’assistant (environ 1 min 30, sans son)', videoText: 'La vidéo montre le vrai assistant à vitesse réelle. Elle est sans son, avec des légendes en anglais. Maya pose une question sur ses congés et sur une règle, prépare une demande et l’envoie. Une ruse est refusée. Son responsable accepte le congé.',
    you: 'Vous', label: 'Votre question', ask: 'Demander', thinking: 'Réflexion… cela peut prendre une minute.', examples: 'Exemples de questions', source: 'Source : {{page}}',
    example1: 'Combien de jours de congé me reste-t-il ?', example2: 'Puis-je reporter des jours non utilisés ?', example3: 'Qui est absent du 14 au 18 décembre 2026 ?', example4: 'Je veux un congé du 8 au 10 février 2027.',
    unknown: 'Je n’ai pas trouvé cela dans les règles. Demandez aux RH.', none: 'Je peux seulement aider sur les règles et vos propres congés.', dates_prepare_leave: 'Quelles dates ? Par exemple : « Je veux un congé du 8 au 10 février 2027. »', dates_who_is_away: 'Quelles dates ? Par exemple : « Qui est absent du 14 au 18 décembre 2026 ? »',
    draft: 'Brouillon de demande', check: 'Vérifiez les dates. Rien n’est envoyé avant votre clic.', form: 'Utiliser le formulaire',
  },
  notFound: 'Cette page n’existe pas.',
  error: {
    assistant_off: 'L’assistant n’est pas disponible.', assistant_down: 'L’assistant ne peut pas répondre. Les autres pages fonctionnent.', assistant_limit: 'Vous avez utilisé toutes vos questions pour cette démo.', assistant_busy: 'L’assistant a atteint sa limite du jour.', unreachable: 'Agorana HR est injoignable. Veuillez réessayer.', not_found: 'Introuvable.', forbidden: 'Vous n’avez pas le droit de faire cela.', bad_input: 'Des informations manquent ou ne sont pas valides.',
    server: 'Une erreur est survenue. Veuillez réessayer.', too_many: 'Trop d’essais. Attendez quelques minutes.', session_ended: 'Votre démo est terminée. Veuillez recommencer.', demo_full: 'La démo est complète aujourd’hui. Revenez demain.',
    end_before_start: 'Le dernier jour est avant le premier.', annual_future: 'Un congé annuel doit commencer demain ou plus tard.', sick_too_old: 'Un congé maladie peut commencer il y a {{days}} jours au plus.', too_far: 'Cette date est trop lointaine.', year_not_ready: 'Les jours fériés officiels de cette année ne sont pas encore dans l’application.', two_years: 'Faites une demande par année.',
    no_working_days: 'Il n’y a aucun jour ouvré dans ces dates.', overlap: 'Vous avez déjà un congé du {{start}} au {{end}}.', not_enough: 'Il faut {{days}} jours, mais il vous en reste {{left}}.', own_request: 'Vous ne pouvez pas décider de votre propre demande.',
    already_decided: 'Cette demande a déjà été décidée ou annulée.', not_enough_now: 'Il ne reste pas assez de jours pour accepter.', cannot_cancel: 'Cette demande ne peut plus être annulée.', bad_manager: 'Choisissez un autre responsable.', manager_loop: 'Cette personne dépend de cet employé.',
    demo_email: 'Utilisez une adresse @example.com. N’entrez pas de vraies informations.', staff_full: 'L’entreprise de démo peut avoir 60 personnes au plus.', email_used: 'Quelqu’un a déjà cette adresse e-mail.', own_record: 'Demandez à un autre collègue RH de modifier votre fiche.', has_team: 'Donnez d’abord un autre responsable à son équipe.', demo_person: 'Cette personne est nécessaire à la démo.',
  },
}

const saved = localStorage.getItem('agorana.lang')
i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, fr: { translation: fr } },
  lng: saved === 'en' || saved === 'fr' ? saved : navigator.language?.startsWith('fr') ? 'fr' : 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})
const sync = (lang) => {
  document.documentElement.lang = lang
  localStorage.setItem('agorana.lang', lang)
}
sync(i18n.language)
i18n.on('languageChanged', sync)

// Dates arrive as 'YYYY-MM-DD'. Noon UTC keeps them on the right day everywhere.
const locale = () => (i18n.language === 'fr' ? 'fr-FR' : 'en-GB')
const at = (d) => new Date(`${d}T12:00:00Z`)
export const day = (d) => at(d).toLocaleDateString(locale(), { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
export const range = (a, b) => (a === b ? day(a) : `${day(a)} – ${day(b)}`)
export const month = (d) => at(d).toLocaleDateString(locale(), { timeZone: 'UTC', month: 'long', year: 'numeric' })
export const when = (iso) => new Date(iso).toLocaleString(locale(), { timeZone: 'Indian/Mauritius', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })
export const isoDay = (date) => date.toISOString().slice(0, 10)

export function errorText(error) {
  const params = { ...error.params }
  for (const key of ['start', 'end']) if (params[key]) params[key] = day(params[key])
  return i18n.t(`error.${error.code}`, { ...params, defaultValue: i18n.t('error.server') })
}

export default i18n
