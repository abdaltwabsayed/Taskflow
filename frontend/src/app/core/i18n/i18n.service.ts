import { Injectable, computed, effect, signal } from '@angular/core';
import { ar } from './ar';
import { TextKey, en } from './en';
import { fromIso } from '../dates';

export type Language = 'en' | 'ar';

/** Translates texts and dates. In a template: {{ i18n.t('nav.projects') }} */
@Injectable({ providedIn: 'root' })
export class I18nService {
  readonly language = signal<Language>(this.savedLanguage());

  // Arabic text with the digits 0-9, so numbers look the same everywhere.
  private readonly locale = computed(() => (this.language() === 'ar' ? 'ar-EG-u-nu-latn' : 'en-US'));

  constructor() {
    // Runs again each time the language changes, and flips the page to right-to-left.
    effect(() => {
      const language = this.language();
      document.documentElement.lang = language;
      document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
      localStorage.setItem('taskflow.language', language);
    });
  }

  toggle() {
    this.language.update((language) => (language === 'ar' ? 'en' : 'ar'));
  }

  t(key: TextKey, values: Record<string, string | number> = {}): string {
    return this.fill(this.language() === 'ar' ? ar[key] : en[key], values);
  }

  /** "1 task", "5 tasks", "مهمتان"... The browser knows the plural rules of each language. */
  plural(word: 'tasks' | 'days', n: number): string {
    const texts: Record<string, string> = this.language() === 'ar' ? ar : en;
    const form = new Intl.PluralRules(this.language()).select(n);
    return this.fill(texts[`${word}.${form}`] ?? texts[`${word}.other`], { n });
  }

  date(iso: string, options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' }): string {
    return new Intl.DateTimeFormat(this.locale(), options).format(fromIso(iso));
  }

  time(time: string): string {
    const [hours, minutes] = time.split(':').map(Number);
    return new Intl.DateTimeFormat(this.locale(), { hour: 'numeric', minute: '2-digit' }).format(
      new Date(2000, 0, 1, hours, minutes),
    );
  }

  private fill(text: string, values: Record<string, string | number>): string {
    return text.replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ''));
  }

  private savedLanguage(): Language {
    const saved = localStorage.getItem('taskflow.language');
    if (saved === 'ar' || saved === 'en') return saved;
    return navigator.language.startsWith('ar') ? 'ar' : 'en';
  }
}
