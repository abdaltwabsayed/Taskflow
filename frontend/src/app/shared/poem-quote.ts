import { Component, inject } from '@angular/core';
import { I18nService } from '../core/i18n/i18n.service';

/** A motivational verse in the current language: Al-Mutanabbi in Arabic, Longfellow in English. */
@Component({
  selector: 'app-poem-quote',
  template: `
    <figure class="card flex flex-col items-center gap-3 p-6 text-center">
      @if (i18n.language() === 'ar') {
        <blockquote class="font-headline text-headline-sm leading-9! text-primary">
          عَلى قَدرِ أَهلِ العَزمِ تَأتي العَزائِمُ<br />وَتَأتي عَلى قَدرِ الكِرامِ المَكارِمُ
        </blockquote>
        <figcaption class="text-label-md text-secondary">أبو الطيب المتنبي</figcaption>
      } @else {
        <blockquote class="font-headline text-headline-sm text-primary">
          Still achieving, still pursuing,<br />Learn to labor and to wait.
        </blockquote>
        <figcaption class="text-label-md text-secondary">
          Henry Wadsworth Longfellow, “A Psalm of Life”
        </figcaption>
      }
    </figure>
  `,
})
export class PoemQuote {
  protected i18n = inject(I18nService);
}
