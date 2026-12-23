import { describe, it, expect } from 'vitest';
import { ui, defaultLang } from '../i18n/ui';
import { useTranslations } from '../i18n/utils';

describe('ui dictionary', () => {
  it('has the same keys in every language', () => {
    const reference = Object.keys(ui[defaultLang]).sort();
    for (const lang of Object.keys(ui)) {
      expect(Object.keys(ui[lang as keyof typeof ui]).sort()).toEqual(reference);
    }
  });

  it('has no unintended empty strings', () => {
    for (const lang of Object.keys(ui)) {
      for (const [key, value] of Object.entries(ui[lang as keyof typeof ui])) {
        // The English hero starts with the accented phrase by design.
        if (lang === 'en' && key === 'hero.titleA') continue;
        expect(value, `${lang}.${key}`).not.toBe('');
      }
    }
  });
});

describe('useTranslations', () => {
  it('returns the string for the requested language', () => {
    const t = useTranslations('en');
    expect(t('nav.services')).toBe('Services');
  });

  it('selects the right language for the same key', () => {
    const es = useTranslations('es');
    const en = useTranslations('en');
    expect(es('contact.service')).toBe('Servicio de interés');
    expect(en('contact.service')).toBe('Service of interest');
    expect(es('contact.service')).not.toBe(en('contact.service'));
  });
});
