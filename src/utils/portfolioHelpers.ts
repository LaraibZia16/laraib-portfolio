import type { ContactConfig, ProjectLinks, ProjectScreenshot } from '../data/portfolio';

export interface ResolvedLink {
  key: 'liveDemo' | 'frontendRepo' | 'backendRepo' | 'repo';
  label: string;
  href: string;
  isPrimary: boolean;
}

export interface ResolvedContactChannel {
  key: 'github' | 'email' | 'linkedin';
  label: string;
  href: string;
  external: boolean;
}

/**
 * Checks whether a string is a non-empty, valid HTTP(S) or mailto URL.
 */
export function hasValidUrl(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return (
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('mailto:')
  );
}

/**
 * Checks whether an image path is a valid local root-relative asset or HTTPS URL.
 */
export function hasValidAssetPath(value: string | undefined | null): boolean {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  return trimmed.startsWith('/') || hasValidUrl(trimmed);
}

/**
 * Resolves a genuine project screenshot only when a valid asset path is provided.
 */
export function resolveProjectScreenshot(
  screenshot: ProjectScreenshot | undefined,
  fallbackTitle: string
): ProjectScreenshot | null {
  if (!screenshot || !hasValidAssetPath(screenshot.url)) {
    return null;
  }

  return {
    url: screenshot.url.trim(),
    alt: screenshot.alt.trim() || `${fallbackTitle} application preview`,
  };
}

/**
 * Returns only the populated, valid external links for a project so
 * unavailable URLs never render broken or placeholder buttons.
 */
export function getAvailableProjectLinks(links: ProjectLinks): ResolvedLink[] {
  const resolved: ResolvedLink[] = [];

  if (hasValidUrl(links.liveDemoUrl)) {
    resolved.push({
      key: 'liveDemo',
      label: 'Live Demo',
      href: links.liveDemoUrl.trim(),
      isPrimary: true,
    });
  }

  if (hasValidUrl(links.frontendRepoUrl)) {
    resolved.push({
      key: 'frontendRepo',
      label: 'Frontend Repository',
      href: links.frontendRepoUrl.trim(),
      isPrimary: false,
    });
  }

  if (hasValidUrl(links.backendRepoUrl)) {
    resolved.push({
      key: 'backendRepo',
      label: 'Backend Repository',
      href: links.backendRepoUrl.trim(),
      isPrimary: false,
    });
  }

  if (hasValidUrl(links.repoUrl)) {
    resolved.push({
      key: 'repo',
      label: 'Source Code',
      href: links.repoUrl.trim(),
      isPrimary: false,
    });
  }

  return resolved;
}

/**
 * Builds contact channel buttons solely from populated configuration fields.
 * Email and LinkedIn remain hidden while their fields are empty.
 */
export function getAvailableContactChannels(
  contact: Pick<ContactConfig, 'githubUrl' | 'email' | 'linkedinUrl'>
): ResolvedContactChannel[] {
  const channels: ResolvedContactChannel[] = [];

  if (hasValidUrl(contact.githubUrl)) {
    channels.push({
      key: 'github',
      label: 'GitHub',
      href: contact.githubUrl.trim(),
      external: true,
    });
  }

  const trimmedEmail = contact.email.trim();
  if (trimmedEmail.length > 0 && trimmedEmail.includes('@')) {
    channels.push({
      key: 'email',
      label: 'Email',
      href: trimmedEmail.startsWith('mailto:') ? trimmedEmail : `mailto:${trimmedEmail}`,
      external: false,
    });
  }

  if (hasValidUrl(contact.linkedinUrl)) {
    channels.push({
      key: 'linkedin',
      label: 'LinkedIn',
      href: contact.linkedinUrl.trim(),
      external: true,
    });
  }

  return channels;
}

/**
 * Returns the dynamic copyright year string.
 */
export function getCopyrightYear(date: Date = new Date()): number {
  return date.getFullYear();
}
