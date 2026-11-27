// Category glyphs: small original line icons, drawn here, one per category.
// They give each deal card a visual anchor a shopper can scan at a glance.
// No copied artwork: every path below was drawn for this board.

const ICONS = {
  Audio:
    '<path d="M4 16v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="15" width="4" height="7" rx="1.5"/><rect x="17" y="15" width="4" height="7" rx="1.5"/>',
  Beauty:
    '<path d="M12 3v4M8 7h8"/><rect x="7" y="7" width="10" height="14" rx="2"/><path d="M10 12h4"/>',
  Computers:
    '<rect x="4" y="4" width="16" height="12" rx="1.5"/><path d="M9 20h6M12 16v4"/>',
  Gaming:
    '<path d="M7 8h10a4 4 0 0 1 4 4v2a3 3 0 0 1-5 2l-1-1H9l-1 1a3 3 0 0 1-5-2v-2a4 4 0 0 1 4-4Z"/><path d="M8 11v3M6.5 12.5h3M16 11.5h.01M18 13.5h.01"/>',
  Home: '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
  Kitchen:
    '<path d="M5 10h14v3a7 7 0 0 1-14 0v-3Z"/><path d="M9 3v3M15 3v3M12 20v2"/>',
  Laptops:
    '<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M2 18h20l-2-3H4l-2 3Z"/>',
  Networking:
    '<circle cx="12" cy="12" r="2"/><path d="M8.5 8.5a5 5 0 0 0 0 7M15.5 8.5a5 5 0 0 1 0 7M5.6 5.6a9 9 0 0 0 0 12.8M18.4 5.6a9 9 0 0 1 0 12.8"/>',
  Phones:
    '<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M11 18h2"/>',
  "Smart home":
    '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><circle cx="12" cy="14" r="2"/>',
  Storage:
    '<rect x="3" y="7" width="18" height="11" rx="2"/><path d="M7 7V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2"/><circle cx="12" cy="12.5" r="1.5"/>',
  Tablets:
    '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/>',
  TVs: '<rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M12 17v3M8 21h8"/>',
  Wearables:
    '<rect x="9" y="4" width="6" height="16" rx="3"/><path d="M10 4V2.5h4V4M10 20v1.5h4V20"/>',
};

export function glyph(category) {
  const paths = ICONS[category] ?? ICONS.Home;
  return `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}
