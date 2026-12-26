import { publications, type Publication } from './publications';

/**
 * Projects shown in the home page's "Projects" section, in display order. The
 * first one is the large featured card. Links and venue come from the paper
 * named by `pubId`, so they are only maintained in publications.ts.
 */
interface ShowcaseEntry {
  pubId: string;
  name: string;
  summary: string;
  stats?: { value: string; label: string }[];
}

const entries: ShowcaseEntry[] = [
  {
    pubId: 'shaar-2027-lf-videoqa',
    name: 'LF-VideoQA',
    summary:
      'Can a model follow what every character knows, believes, and gets wrong across a two-hour film? A benchmark of open-ended theory-of-mind questions, where each answer needs evidence from scenes spread across the movie.',
    stats: [
      { value: '6,327', label: 'questions' },
      { value: '94', label: 'recent films' },
      { value: '11', label: 'question types' },
    ],
  },
  {
    pubId: 'shaar-2026-movierecapsqa',
    name: 'MovieRecapsQA',
    summary: 'An open-ended, multimodal video question-answering benchmark built from movie recaps.',
  },
  {
    pubId: 'frye-2026-heart-transplant',
    name: 'Heart-transplant exception requests',
    summary: 'LLM-based thematic analysis of the clinical rationales in accepted exception requests.',
  },
  {
    pubId: 'shaar-2025-triggers',
    name: 'Trigger-free event extraction',
    summary: 'Tests whether document-level event extraction needs trigger annotations at all.',
  },
  {
    pubId: 'shaar-2020-known-lie',
    name: 'That Is a Known Lie',
    summary: 'The task and first dataset for detecting claims that have already been fact-checked.',
  },
  {
    pubId: 'dasanmartino-2020-prta',
    name: 'Prta',
    summary: 'A system that highlights 18 propaganda techniques in news articles.',
  },
  {
    pubId: 'dimitrov-2021-semeval-persuasion',
    name: 'Persuasion techniques in memes',
    summary: 'SemEval-2021 Task 6, a shared task on persuasion techniques in texts and images.',
  },
  {
    pubId: 'shaar-2020-checkthat-english',
    name: 'CheckThat! Lab',
    summary: 'Shared tasks on finding check-worthy claims and matching them to existing fact-checks.',
  },
  {
    pubId: 'alam-2021-infodemic-emnlp',
    name: 'COVID-19 infodemic',
    summary:
      'Models pandemic misinformation from the perspectives of journalists, fact-checkers, platforms, and policy makers.',
  },
];

export const showcase = entries.map((entry) => {
  const pub: Publication | undefined = publications.find((p) => p.id === entry.pubId);
  if (!pub) throw new Error(`showcase.ts: no publication with id "${entry.pubId}"`);
  return { ...entry, pub };
});
