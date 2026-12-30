import { TestBed } from '@angular/core/testing';
import { I18nService } from './i18n.service';

describe('I18nService', () => {
  it('switches the texts, plurals and page direction to Arabic', () => {
    localStorage.clear();
    const i18n = TestBed.inject(I18nService);
    i18n.language.set('en');
    expect(i18n.t('dashboard.morning', { name: 'Sara' })).toBe('Good morning, Sara');
    expect(i18n.plural('tasks', 1)).toBe('1 task');

    i18n.toggle();
    TestBed.tick();
    expect(document.documentElement.dir).toBe('rtl');
    expect(i18n.t('nav.projects')).toBe('المشاريع');
    expect([1, 2, 5, 11].map((n) => i18n.plural('tasks', n))).toEqual([
      'مهمة واحدة', 'مهمتان', '5 مهام', '11 مهمة',
    ]);
  });
});
