import { publications } from './publications';

/**
 * Projects with their own website, listed under "Project sites" in the header
 * in this order. The address and venue come from the paper named by `pubId`,
 * which must set `projectUrl` in publications.ts.
 */
const entries = [
  { pubId: 'shaar-2027-lf-videoqa', name: 'LF-VideoQA' },
  { pubId: 'shaar-2026-movierecapsqa', name: 'MovieRecapsQA' },
  { pubId: 'shaar-2025-triggers', name: 'Are Triggers Needed?' },
  { pubId: 'shaar-2020-known-lie', name: 'That Is a Known Lie' },
  { pubId: 'dasanmartino-2020-prta', name: 'Prta' },
];

export const projectSites = entries.map(({ pubId, name }) => {
  const pub = publications.find((p) => p.id === pubId);
  if (!pub?.projectUrl) throw new Error(`projectSites.ts: "${pubId}" has no projectUrl`);
  return { name, url: pub.projectUrl, venue: `${pub.venueShort ?? pub.venue} ${pub.year}` };
});
