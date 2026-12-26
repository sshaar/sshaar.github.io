import { publications, type Publication } from './publications';

/**
 * Projects with their own website, shown on the home page in display order.
 * Links and venue come from the paper named by `pubId`, so they are only
 * maintained in publications.ts (which must set `projectUrl` for it).
 */
interface ShowcaseEntry {
  pubId: string;
  name: string;
  summary: string;
  /** Film still behind the question, under /public. */
  image: string;
  /** A question from the benchmark, quoted over the still. */
  question: string;
}

const entries: ShowcaseEntry[] = [
  {
    pubId: 'shaar-2027-lf-videoqa',
    name: 'LF-VideoQA',
    summary:
      'Can a model follow what every character knows, believes, and gets wrong across a two-hour film?',
    image: '/projects/lf-videoqa.jpg',
    question: 'How has Logan’s trust in Wade evolved since recruitment?',
  },
  {
    pubId: 'shaar-2026-movierecapsqa',
    name: 'MovieRecapsQA',
    summary: 'Can a model answer open-ended questions about a movie from what it sees and hears?',
    image: '/projects/movierecapsqa.jpg',
    question: 'What struggle does the man experience after being let go?',
  },
];

export const showcase = entries.map((entry) => {
  const pub: Publication | undefined = publications.find((p) => p.id === entry.pubId);
  if (!pub?.projectUrl) throw new Error(`showcase.ts: "${entry.pubId}" has no projectUrl`);
  return { ...entry, url: pub.projectUrl, venue: `${pub.venueShort ?? pub.venue} ${pub.year}` };
});
