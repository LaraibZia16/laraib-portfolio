import test from 'node:test';
import assert from 'node:assert/strict';
import { portfolioData } from '../data/portfolio';
import {
  getAvailableContactChannels,
  getAvailableProjectLinks,
  getCopyrightYear,
  hasValidUrl,
  resolveProjectScreenshot,
} from './portfolioHelpers';

test('hasValidUrl accepts valid https/http/mailto values and rejects blanks', () => {
  assert.equal(hasValidUrl('https://github.com/LaraibZia16'), true);
  assert.equal(hasValidUrl('mailto:test@example.com'), true);
  assert.equal(hasValidUrl(''), false);
  assert.equal(hasValidUrl('   '), false);
  assert.equal(hasValidUrl(undefined), false);
});

test('getAvailableProjectLinks returns only populated URLs for each project', () => {
  const sahulat = portfolioData.projects.find((p) => p.id === 'sahulat');
  const saylani = portfolioData.projects.find((p) => p.id === 'saylani-hub');
  const dummyjson = portfolioData.projects.find((p) => p.id === 'dummyjson-clone');

  assert.ok(sahulat);
  assert.ok(saylani);
  assert.ok(dummyjson);

  const sahulatLinks = getAvailableProjectLinks(sahulat.links);
  assert.deepEqual(
    sahulatLinks.map((l) => l.key),
    ['liveDemo', 'frontendRepo', 'backendRepo']
  );

  const saylaniLinks = getAvailableProjectLinks(saylani.links);
  assert.deepEqual(
    saylaniLinks.map((l) => l.key),
    ['liveDemo']
  );

  const dummyjsonLinks = getAvailableProjectLinks(dummyjson.links);
  assert.deepEqual(dummyjsonLinks, []);
});

test('resolveProjectScreenshot hides unpopulated screenshots and resolves local or remote assets', () => {
  for (const project of portfolioData.projects) {
    assert.equal(resolveProjectScreenshot(project.screenshot, project.title), null);
  }

  assert.deepEqual(
    resolveProjectScreenshot({ url: '/assets/sahulat-preview.png', alt: '' }, 'Sahulat'),
    { url: '/assets/sahulat-preview.png', alt: 'Sahulat application preview' }
  );
});

test('getAvailableContactChannels hides empty email and linkedin until provided', () => {
  const defaultChannels = getAvailableContactChannels(portfolioData.contact);
  assert.deepEqual(
    defaultChannels.map((c) => c.key),
    ['github']
  );

  const populatedChannels = getAvailableContactChannels({
    githubUrl: 'https://github.com/LaraibZia16',
    email: 'hello@example.com',
    linkedinUrl: 'https://linkedin.com/in/example',
  });
  assert.deepEqual(
    populatedChannels.map((c) => c.key),
    ['github', 'email', 'linkedin']
  );
  assert.equal(populatedChannels[1].href, 'mailto:hello@example.com');
});

test('getCopyrightYear reads year from supplied Date', () => {
  assert.equal(getCopyrightYear(new Date('2026-06-15T00:00:00Z')), 2026);
});
