import type { ReactNode } from 'react';
import { publicationLinks, type Publication, type PublicationLinkLabel } from '../data/publications';

const outline = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

const ICONS: Record<PublicationLinkLabel, ReactNode> = {
  // Globe
  Website: (
    <g {...outline}>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15 15 0 0 1 0 20a15 15 0 0 1 0-20" />
    </g>
  ),
  // Page of text
  Paper: (
    <g {...outline}>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8" />
      <path d="M8 17h8" />
    </g>
  ),
  // Database cylinder
  Dataset: (
    <g {...outline}>
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </g>
  ),
  // Cube
  Models: (
    <g {...outline}>
      <path d="m12 2 9 5v10l-9 5-9-5V7z" />
      <path d="m3 7 9 5 9-5" />
      <path d="M12 12v10" />
    </g>
  ),
  // Picture in a frame
  Poster: (
    <g {...outline}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <circle cx="9" cy="9" r="2" />
      <path d="m21 15-4-4L6 21" />
    </g>
  ),
  // Play button on a screen
  Video: (
    <g {...outline}>
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m10 8.5 5.5 3.5-5.5 3.5z" />
    </g>
  ),
  // GitHub mark
  Code: (
    <path
      fill="currentColor"
      d="M12 2C6.475 2 2 6.475 2 12c0 4.425 2.865 8.175 6.839 9.504.5.09.682-.217.682-.48 0-.237-.01-.865-.014-1.698-2.781.603-3.369-1.342-3.369-1.342-.454-1.156-1.11-1.464-1.11-1.464-.909-.62.069-.608.069-.608 1.004.071 1.532 1.032 1.532 1.032.891 1.529 2.341 1.087 2.91.831.092-.647.349-1.086.635-1.336-2.22-.253-4.555-1.113-4.555-4.952 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.297 2.748-1.027 2.748-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.945.359.309.679.92.679 1.855 0 1.338-.012 2.419-.012 2.747 0 .267.18.577.688.479C19.137 20.173 22 16.425 22 12c0-5.525-4.475-10-10-10z"
    />
  ),
};

/** Icon-and-label links for a paper. */
export default function PublicationLinks({ pub }: { pub: Publication }) {
  const links = publicationLinks(pub);
  if (links.length === 0) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {links.map((l) => (
        <li key={l.label}>
          <a href={l.href} className="resource-link" aria-label={`${l.label}: ${pub.title}`}>
            <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              {ICONS[l.label]}
            </svg>
            {l.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
