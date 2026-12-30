/** The address of an entry's own page, if it has one. */
export function pathOf(type: string, slug: string, shared: Record<string, string> = {}): string | null {
  switch (type) {
    case 'page': return slug === 'home' ? '/' : slug.startsWith('enquiry-') ? `/enquiry/${slug.slice(8)}` : `/${slug}`;
    case 'destination': return shared.region ? `/businesses/holidays/${slug}` : null;
    case 'service': return `/travel/${slug}`;
    case 'course': return `/education/${slug}`;
    case 'venture': return `/enterprises/${slug}`;
    case 'news': return `/news/${slug}`;
    case 'legal': return `/legal/${slug}`;
    default: return null;
  }
}
