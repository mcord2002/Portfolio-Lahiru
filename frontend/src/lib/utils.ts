export function cn(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}

const DEFAULT_DISPLAY_NAME = 'Lahiru Kalana';

export function getDisplayName(heroTitle?: string | null) {
  const title = heroTitle?.trim();
  if (!title) return DEFAULT_DISPLAY_NAME;

  const match = title.match(/^Hi,?\s*I'?m\s+(.+)$/i);
  if (match?.[1]) return match[1].trim();

  return title;
}

export function getInitials(name: string) {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'LK';

  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}
