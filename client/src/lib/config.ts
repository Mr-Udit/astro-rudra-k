/**
 * Client-side configuration constants.
 * Keep non-secret, non-environment-specific values here.
 */
export const LEGAL_CONTACT_EMAIL = 'legal@astro-rudra-k.example.com';

/**
 * Social media URLs.
 * Set these to enable social media links in the footer.
 * Leave empty to hide the corresponding icon.
 */
export const SOCIAL_LINKS = {
  facebook: '',      // e.g., 'https://facebook.com/your-page'
  x: '',             // e.g., 'https://x.com/your-handle'
  instagram: '',     // e.g., 'https://instagram.com/your-handle'
  youtube: '',       // e.g., 'https://youtube.com/your-channel'
} as const;