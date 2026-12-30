import { Component } from '@angular/core';

/** Two motivational verses, always shown in their original language. */
@Component({
  selector: 'app-poem-quote',
  template: `
    <section dir="ltr" class="card grid gap-6 p-6 md:grid-cols-2">
      <figure lang="en" dir="ltr" class="flex flex-col gap-2 text-left">
        <blockquote class="font-headline text-headline-sm text-on-surface">
          Still achieving, still pursuing,<br />Learn to labor and to wait.
        </blockquote>
        <figcaption class="text-label-md text-secondary">
          Henry Wadsworth Longfellow, “A Psalm of Life”
        </figcaption>
      </figure>
      <figure
        lang="ar"
        dir="rtl"
        class="flex flex-col gap-2 border-t border-outline-variant pt-6 text-right md:border-t-0 md:pt-0"
      >
        <blockquote class="font-headline text-headline-sm leading-8! text-primary">
          عَلى قَدرِ أَهلِ العَزمِ تَأتي العَزائِمُ<br />وَتَأتي عَلى قَدرِ الكِرامِ المَكارِمُ
        </blockquote>
        <figcaption class="text-label-md text-secondary">أبو الطيب المتنبي</figcaption>
      </figure>
    </section>
  `,
})
export class PoemQuote {}
