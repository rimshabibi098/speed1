/**
 * clsx / cn Replacement
 * Merges Tailwind classes without needing the 'clsx' or 'tailwind-merge' packages.
 * This handles conditional classes and ensures clean strings.
 */
export function cn(...inputs: (string | boolean | undefined | null)[]) {
  return inputs.filter(Boolean).join(' ');
}

/**
 * Currency Formatter
 * Formats numbers into high-end currency strings (e.g., $250,000).
 */
export function formatPrice(
  price: number | string,
  options: {
    currency?: 'USD' | 'GBP' | 'EUR';
    notation?: Intl.NumberFormatOptions['notation'];
  } = {}
) {
  const { currency = 'USD', notation = 'standard' } = options;

  const numericPrice = typeof price === 'string' ? parseFloat(price) : price;

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    notation,
    maximumFractionDigits: 0, // Luxury cars rarely show cents
  }).format(numericPrice);
}

/**
 * Technical Date Formatter
 * Formats dates into a "Strong" technical string (e.g., 27 MAR 2026).
 */
export function formatDate(date: Date | string) {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).toUpperCase();
}

/**
 * Slugify
 * Converts car names into URL-friendly strings (e.g., "Porsche 911" -> "porsche-911").
 */
export function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')     // Replace spaces with -
    .replace(/[^\w-]+/g, '')  // Remove all non-word chars
    .replace(/--+/g, '-');    // Replace multiple - with single -
}

/**
 * Absolute Path Resolver
 * Ensures metadata and images use the correct base URL.
 */
export function absoluteUrl(path: string) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  return `${baseUrl}${path.startsWith('/') ? path : `/${path}`}`;
}