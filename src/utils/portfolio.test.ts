import test from 'node:test';
import assert from 'node:assert/strict';
import { HOW_I_WORK, PROJECTS, SKILL_GROUPS, PROFILE } from '../data/portfolioData';
import {
  buildMailtoUrl,
  filterProjects,
  formatTechList,
  getCategoryCounts,
} from './portfolio';

test('filterProjects returns all projects when category is all', () => {
  assert.equal(filterProjects(PROJECTS, 'all').length, 6);
});

test('filterProjects filters hardware, web, and study categories accurately', () => {
  const hardware = filterProjects(PROJECTS, 'hardware');
  assert.deepEqual(
    hardware.map((p) => p.id),
    ['sense-book', 'women-safety-sos']
  );

  const web = filterProjects(PROJECTS, 'web');
  assert.deepEqual(
    web.map((p) => p.id),
    [
      'sense-book',
      'soul-link',
      'home-appliance-visualiser',
      'theatre-view-quiz',
    ]
  );

  const study = filterProjects(PROJECTS, 'study');
  assert.deepEqual(
    study.map((p) => p.id),
    ['wireless-power-transfer']
  );
});

test('getCategoryCounts matches actual project distribution', () => {
  assert.deepEqual(getCategoryCounts(PROJECTS), {
    all: 6,
    hardware: 2,
    web: 4,
    study: 1,
  });
});

test('formatTechList joins technology names with typographic dot separator', () => {
  assert.equal(
    formatTechList(['Arduino', 'RFID', 'Flask']),
    'Arduino · RFID · Flask'
  );
  assert.equal(formatTechList([]), '');
});

test('buildMailtoUrl formats plain and encoded subject mailto links', () => {
  assert.equal(
    buildMailtoUrl(PROFILE.contact.email),
    'mailto:abd7industries@gmail.com'
  );
  assert.equal(
    buildMailtoUrl(PROFILE.contact.email, 'Internship Opportunity'),
    'mailto:abd7industries@gmail.com?subject=Internship%20Opportunity'
  );
});

test('portfolio data contains strictly unique project IDs and all 12 listed skills', () => {
  const ids = new Set(PROJECTS.map((p) => p.id));
  assert.equal(ids.size, PROJECTS.length);

  const allSkills = SKILL_GROUPS.flatMap((group) => group.items);
  assert.deepEqual(allSkills, [
    'C',
    'C++',
    'Python',
    'Arduino',
    'AVR',
    'RFID/NFC',
    'SPI',
    'UART',
    'Flask',
    'React (AI-assisted)',
    'Gemini API',
    'Prompt Engineering',
  ]);
});

test('project image mappings match attached assets exactly', () => {
  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p.imagePath]));
  assert.equal(byId['sense-book'], '/assets/aistudio/image_3d5a9f56.webp');
  assert.equal(byId['soul-link'], '/assets/aistudio/image_6cc2745e.webp');
  assert.equal(byId['home-appliance-visualiser'], '/assets/aistudio/image_1a1caa0e.webp');
  assert.equal(byId['theatre-view-quiz'], '/assets/aistudio/image_939d7471.webp');
  assert.equal(byId['women-safety-sos'], '/assets/aistudio/image_21ab53cd.webp');
  assert.equal(byId['wireless-power-transfer'], undefined);
});

test('hero kicker and How I Work items match requested copy', () => {
  assert.equal(
    PROFILE.heroKicker,
    'ECE Engineer in the making · AI Builder · Intern at Cubetronix'
  );
  assert.deepEqual(
    HOW_I_WORK.map((item) => item.title),
    ['I take ownership', 'I build with AI', 'I work as a team']
  );
});
