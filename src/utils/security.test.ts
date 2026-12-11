import { describe, expect, test } from 'bun:test';
import {
  sanitizeExternalUrl,
  sanitizePlainText,
  isValidContact,
  checkSubmissionGuard,
} from './security';
import { DICTIONARY } from '../data/i18n';
import { VOLODIUM_CASE } from '../data/projects';

describe('Security utilities', () => {
  test('allows only https and mailto protocols', () => {
    (globalThis as unknown as { window: { location: { origin: string } } }).window = {
      location: { origin: 'https://vatcik.dev' },
    };

    expect(sanitizeExternalUrl('https://t.me/Vatcik_Ilyu')).toBe('https://t.me/Vatcik_Ilyu');
    expect(sanitizeExternalUrl('mailto:hello@vatcik.dev')).toBe('mailto:hello@vatcik.dev');
    expect(sanitizeExternalUrl('javascript:alert(1)')).toBe('#');
    expect(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>')).toBe('#');
    expect(sanitizeExternalUrl('http://insecure.example.com')).toBe('#');
  });

  test('strips control characters and angle brackets from user text', () => {
    const dirty = 'Hello <script>alert(1)</script>\u0000\n   world`!';
    expect(sanitizePlainText(dirty, 100)).toBe('Hello script alert(1) /script world !');
    expect(sanitizePlainText('a'.repeat(60), 10)).toHaveLength(10);
  });

  test('validates Telegram, email, and phone contacts properly', () => {
    expect(isValidContact('@Vatcik_Ilyu')).toBe(true);
    expect(isValidContact('ilya@example.com')).toBe(true);
    expect(isValidContact('+7 999 123-45-67')).toBe(true);
    expect(isValidContact('ab')).toBe(false);
    expect(isValidContact('bad<script>')).toBe(false);
  });

  test('blocks honeypot and too-fast bot submissions', () => {
    const now = Date.now();
    expect(checkSubmissionGuard('https://spam.bot', now - 5000)).toEqual({
      allowed: false,
      reason: 'honeypot',
    });
    expect(checkSubmissionGuard('', now - 400)).toEqual({
      allowed: false,
      reason: 'too_fast',
    });
    expect(checkSubmissionGuard('', now - 5000)).toEqual({
      allowed: true,
    });
  });
});

describe('Content & Bilingual integrity', () => {
  test('RU and EN dictionaries contain matching quiz options, skills, legal docs, and hero stats', () => {
    expect(DICTIONARY.ru.quiz.step1Options.length).toBe(DICTIONARY.en.quiz.step1Options.length);
    expect(DICTIONARY.ru.quiz.step2Options.length).toBe(DICTIONARY.en.quiz.step2Options.length);
    expect(DICTIONARY.ru.quiz.step2Styles.length).toBe(DICTIONARY.en.quiz.step2Styles.length);
    expect(DICTIONARY.ru.quiz.step3Timelines.length).toBe(DICTIONARY.en.quiz.step3Timelines.length);
    expect(DICTIONARY.ru.quiz.step3Assets.length).toBe(DICTIONARY.en.quiz.step3Assets.length);
    expect(DICTIONARY.ru.about.skills.length).toBe(4);
    expect(DICTIONARY.en.about.skills.length).toBe(4);
    expect(DICTIONARY.ru.legal.privacyBody.length).toBeGreaterThan(0);
    expect(DICTIONARY.en.legal.privacyBody.length).toBeGreaterThan(0);
    expect(DICTIONARY.ru.hero.stats.length).toBe(3);
    expect(DICTIONARY.en.hero.stats.length).toBe(3);
  });

  test('VOLODIUM_CASE has 4 modules and points to https://volodiumparfum.ru', () => {
    expect(VOLODIUM_CASE.liveUrl).toBe('https://volodiumparfum.ru');
    expect(VOLODIUM_CASE.modules.length).toBe(4);
    expect(VOLODIUM_CASE.deliverables.ru.length).toBeGreaterThan(0);
    expect(VOLODIUM_CASE.deliverables.en.length).toBeGreaterThan(0);
  });
});
