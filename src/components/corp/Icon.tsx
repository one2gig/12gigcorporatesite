const ICONS = {
  people:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M7 7V4h10v3M3 12h18M10 12v2h4v-2"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/>',
  tool: '<path d="m14.7 6.3 3 3 4.1-4.1a6 6 0 0 1-8.6 7.3L5.6 20a2.1 2.1 0 1 1-3-3l7.5-7.6a6 6 0 0 1 7.3-8.6z" transform="translate(0 1) scale(.92)"/>',
  event:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4m-8 7h2m4 0h2m-8 4h2"/>',
  heart:
    '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l8.9 8.9 8.8-8.9a5.5 5.5 0 0 0 0-7.8z"/>',
  digital:
    '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M8 8l-2 3 2 3m8-6 2 3-2 3"/>',
  rural:
    '<path d="M12 21V10M12 14C5 14 2 10 3 4c6 0 10 3 9 10zm0 2c7 0 10-4 9-10-6 0-10 3-9 10z"/>',
  pin: '<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="2.5"/>',
  shield: '<path d="M12 22s8-3 8-11V5l-8-3-8 3v6c0 8 8 11 8 11z"/><path d="m9 12 2 2 4-4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.7-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7l.6 2.8a2 2 0 0 1-.5 2.1L7.8 9.9a16 16 0 0 0 6.3 6.3l1.3-1.3a2 2 0 0 1 2.1-.5l2.8.6a2 2 0 0 1 1.7 1.9z"/>',
  apple:
    '<path d="M12 5c1-2 2-3 5-3-.1 2.8-2 4.5-5 4zm7 7c0-2 1-3 2-4-1-2-3-3-5-3-2 0-3 1-4 1S9 5 7 5c-3 0-5 3-5 7 0 5 3 10 6 10 1.5 0 2-1 4-1s2.5 1 4 1c2.5 0 4.8-4 5.5-6-1.6-.7-2.5-2.1-2.5-4z" fill="currentColor" stroke="none"/>',
  play: '<path d="m5 3 16 9L5 21z" fill="currentColor" stroke="none"/>',
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-4 4-4 14 0 18 4-4 4-14 0-18z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      className="cg-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}
