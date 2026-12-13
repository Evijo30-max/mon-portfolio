/**
 * Description des formulaires de /admin. Ajouter un champ ici le rend
 * modifiable dans l'admin (il faut aussi l'afficher dans le composant concerné).
 */

export type FieldType =
  | 'text'
  | 'textarea'
  | 'url'
  | 'email'
  | 'image'
  | 'file'
  | 'tags'
  | 'select'
  | 'checkbox'
  | 'list'
  | 'object'

export type Field = {
  key: string
  label: string
  type: FieldType
  help?: string
  placeholder?: string
  options?: { value: string; label: string }[]
  /** Pour 'list' et 'object' */
  fields?: Field[]
  /** Pour 'list' : valeur d'un nouvel élément */
  newItem?: Record<string, unknown>
  /** Pour 'list' : champ affiché comme titre de chaque élément */
  titleKey?: string
}

export type Section = {
  key: string
  label: string
  group: string
  description?: string
  /** 'object' = un bloc de champs, 'list' = liste d'éléments, 'strings' = liste de mots */
  kind: 'object' | 'list' | 'strings'
  fields?: Field[]
  newItem?: Record<string, unknown>
  titleKey?: string
}

const STATUS_OPTIONS = [
  { value: 'en-ligne', label: 'En ligne' },
  { value: 'en-developpement', label: 'En développement' },
  { value: 'maquette', label: 'Maquette front-end' },
  { value: 'academique', label: 'Travail académique' },
  { value: 'prive', label: 'Dépôt privé' },
  { value: 'en-conception', label: 'En conception' },
]

const projectFields: Field[] = [
  { key: 'title', label: 'Nom du projet', type: 'text' },
  { key: 'image', label: 'Photo / capture d’écran', type: 'image', help: 'Format paysage conseillé (16/10). Compressée automatiquement.' },
  { key: 'description', label: 'Description', type: 'textarea' },
  { key: 'category', label: 'Catégorie', type: 'text', placeholder: 'Ex. Application mobile' },
  { key: 'year', label: 'Année', type: 'text', placeholder: '2026' },
  { key: 'status', label: 'Statut', type: 'select', options: STATUS_OPTIONS, help: '« En conception » range le projet dans la section du même nom.' },
  { key: 'tags', label: 'Technologies', type: 'tags', placeholder: 'React, Django, PostgreSQL' },
  { key: 'demo', label: 'Lien de la démo', type: 'url', placeholder: 'https://…' },
  { key: 'apk', label: 'Lien de l’APK Android', type: 'url', placeholder: 'https://github.com/Evijo30-max/…/releases/latest', help: 'Mets l’APK dans une « Release » GitHub du dépôt, puis colle le lien ici.' },
  { key: 'repo', label: 'Lien du dépôt GitHub', type: 'url', placeholder: 'https://github.com/Evijo30-max/…' },
  { key: 'hidden', label: 'Masquer ce projet sur le site', type: 'checkbox' },
]

const newProject = {
  id: '',
  title: 'Nouveau projet',
  year: String(new Date().getFullYear()),
  category: '',
  status: 'en-developpement',
  description: '',
  tags: [],
  image: '',
  demo: '',
  apk: '',
  repo: '',
  hidden: false,
}

const headingFields = (key: string, label: string): Field => ({
  key,
  label,
  type: 'object',
  fields: [
    { key: 'title', label: 'Titre', type: 'text' },
    { key: 'label', label: 'Sous-titre', type: 'text' },
  ],
})

export const SECTIONS: Section[] = [
  {
    key: 'profile',
    label: 'Profil & accueil',
    group: 'Général',
    kind: 'object',
    description: 'Ton nom, la phrase d’accroche, la section « À propos », le contact et le pied de page.',
    fields: [
      { key: 'name', label: 'Nom complet (grand titre)', type: 'text' },
      { key: 'shortName', label: 'Nom court (logo en haut à gauche)', type: 'text' },
      { key: 'role', label: 'Titre / métier', type: 'text' },
      { key: 'heroBadge', label: 'Petit badge au-dessus du nom', type: 'text' },
      { key: 'tagline', label: 'Phrase d’accroche', type: 'textarea' },
      { key: 'location', label: 'Localisation', type: 'text' },
      { key: 'availability', label: 'Disponibilité', type: 'text' },
      { key: 'portrait', label: 'Photo de profil', type: 'image' },
      { key: 'portraitCaption', label: 'Légende de la photo', type: 'text' },
      { key: 'aboutLead', label: 'À propos — phrase principale', type: 'textarea', help: 'Mets [[un mot]] pour l’écrire en vert et {{un mot}} pour l’écrire en orange.' },
      { key: 'aboutText', label: 'À propos — paragraphe', type: 'textarea' },
      {
        key: 'aboutStats',
        label: 'À propos — chiffres clés',
        type: 'list',
        titleKey: 'label',
        newItem: { value: '0', label: 'nouveau' },
        fields: [
          { key: 'value', label: 'Chiffre', type: 'text' },
          { key: 'label', label: 'Libellé', type: 'text' },
        ],
      },
      { key: 'email', label: 'E-mail de contact', type: 'email' },
      { key: 'cv', label: 'CV (PDF)', type: 'file', help: 'Envoie un PDF ou colle un lien. Un bouton « Mon CV » apparaît dans Contact.' },
      { key: 'footerOwner', label: 'Pied de page — ligne principale', type: 'text' },
      { key: 'footerTag', label: 'Pied de page — mention', type: 'text' },
      { key: 'certificationsNote', label: 'Note sous les formations', type: 'text', help: 'Laisse vide pour ne rien afficher.' },
    ],
  },
  {
    key: 'headings',
    label: 'Titres des sections',
    group: 'Général',
    kind: 'object',
    fields: [
      headingFields('about', 'À propos'),
      headingFields('skills', 'Compétences'),
      headingFields('projects', 'Projets'),
      headingFields('planned', 'Projets en conception'),
      headingFields('collab', 'Collaborations'),
      headingFields('timeline', 'Parcours'),
      headingFields('education', 'Éducation'),
      headingFields('certifications', 'Formations'),
      headingFields('services', 'Services'),
    ],
  },
  {
    key: 'socials',
    label: 'Réseaux sociaux',
    group: 'Général',
    kind: 'list',
    description: 'Un réseau ne s’affiche sur le site que si son lien est rempli. WhatsApp : https://wa.me/2376XXXXXXXX',
    titleKey: 'label',
    newItem: { label: 'Nouveau réseau', href: '' },
    fields: [
      { key: 'label', label: 'Nom', type: 'text' },
      { key: 'href', label: 'Lien', type: 'url', placeholder: 'https://…' },
    ],
  },
  {
    key: 'projects',
    label: 'Projets',
    group: 'Projets',
    kind: 'list',
    description:
      'Les dépôts GitHub publics sans fiche s’ajoutent tout seuls sur le site ; crée une fiche ici pour leur mettre une photo, une démo ou un APK.',
    titleKey: 'title',
    newItem: newProject,
    fields: projectFields,
  },
  {
    key: 'plannedProjects',
    label: 'Projets en conception',
    group: 'Projets',
    kind: 'list',
    titleKey: 'title',
    newItem: { ...newProject, status: 'en-conception', year: 'à venir' },
    fields: projectFields,
  },
  {
    key: 'collab',
    label: 'Collaborations',
    group: 'Projets',
    kind: 'list',
    titleKey: 'title',
    newItem: { id: '', title: 'Nouvelle collaboration', year: '', category: '', context: '', owner: '', repo: '', description: '', tags: [] },
    fields: [
      { key: 'title', label: 'Nom', type: 'text' },
      { key: 'category', label: 'Catégorie', type: 'text' },
      { key: 'year', label: 'Année', type: 'text' },
      { key: 'context', label: 'Contexte', type: 'text', placeholder: 'Stage CAMTEL' },
      { key: 'owner', label: 'Propriétaire du dépôt', type: 'text' },
      { key: 'repo', label: 'Lien du dépôt', type: 'url' },
      { key: 'description', label: 'Description', type: 'textarea' },
      { key: 'tags', label: 'Technologies', type: 'tags' },
    ],
  },
  {
    key: 'timeline',
    label: 'Parcours (expériences)',
    group: 'Parcours',
    kind: 'list',
    titleKey: 'title',
    newItem: { year: '', title: 'Nouvelle expérience', place: '', text: '' },
    fields: [
      { key: 'year', label: 'Année', type: 'text' },
      { key: 'title', label: 'Intitulé', type: 'text' },
      { key: 'place', label: 'Lieu / entreprise', type: 'text' },
      { key: 'text', label: 'Description', type: 'textarea' },
    ],
  },
  {
    key: 'education',
    label: 'Éducation',
    group: 'Parcours',
    kind: 'list',
    titleKey: 'degree',
    newItem: { school: '', degree: 'Nouveau diplôme', period: '', detail: '' },
    fields: [
      { key: 'degree', label: 'Diplôme / cursus', type: 'text' },
      { key: 'school', label: 'Établissement', type: 'text' },
      { key: 'period', label: 'Période', type: 'text' },
      { key: 'detail', label: 'Détail', type: 'textarea' },
    ],
  },
  {
    key: 'certifications',
    label: 'Formations & certifications',
    group: 'Parcours',
    kind: 'list',
    titleKey: 'name',
    newItem: { name: 'Nouvelle certification', org: '', status: '', link: '' },
    fields: [
      { key: 'name', label: 'Nom', type: 'text' },
      { key: 'org', label: 'Organisme', type: 'text' },
      { key: 'status', label: 'Statut', type: 'text', placeholder: 'Obtenue, En cours…' },
      { key: 'link', label: 'Lien de vérification (Credly…)', type: 'url' },
    ],
  },
  {
    key: 'skills',
    label: 'Compétences',
    group: 'Compétences',
    kind: 'list',
    description: '« Liens » : identifiants des compétences reliées dans le graphe.',
    titleKey: 'label',
    newItem: { id: '', label: 'Nouvelle compétence', group: 'code', related: [] },
    fields: [
      { key: 'label', label: 'Nom', type: 'text' },
      {
        key: 'group',
        label: 'Famille',
        type: 'select',
        options: [
          { value: 'network', label: 'Réseau' },
          { value: 'code', label: 'Code' },
          { value: 'systems', label: 'Systèmes' },
        ],
      },
      { key: 'id', label: 'Identifiant', type: 'text', help: 'Court, sans espace (ex. docker). Rempli tout seul si vide.' },
      { key: 'related', label: 'Liens', type: 'tags' },
    ],
  },
  {
    key: 'techStack',
    label: 'Stack (terminal)',
    group: 'Compétences',
    kind: 'list',
    titleKey: 'cmd',
    newItem: { cmd: '', out: '' },
    fields: [
      { key: 'cmd', label: 'Commande', type: 'text' },
      { key: 'out', label: 'Résultat affiché', type: 'text' },
    ],
  },
  {
    key: 'marquee',
    label: 'Bandeau défilant',
    group: 'Compétences',
    kind: 'strings',
    description: 'Les mots qui défilent sous l’accueil.',
  },
  {
    key: 'services',
    label: 'Services',
    group: 'Autres',
    kind: 'list',
    titleKey: 'title',
    newItem: { title: 'Nouveau service', text: '', points: [] },
    fields: [
      { key: 'title', label: 'Titre', type: 'text' },
      { key: 'text', label: 'Description', type: 'textarea' },
      { key: 'points', label: 'Points clés', type: 'tags' },
    ],
  },
  {
    key: 'testimonials',
    label: 'Témoignages',
    group: 'Autres',
    kind: 'list',
    titleKey: 'author',
    newItem: { quote: '', author: 'Nouveau témoignage', role: '' },
    fields: [
      { key: 'quote', label: 'Citation', type: 'textarea' },
      { key: 'author', label: 'Auteur', type: 'text' },
      { key: 'role', label: 'Fonction', type: 'text' },
    ],
  },
]
