import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';

/** The page ran away. Each try to catch it makes it hop and gives a new excuse. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
})
export class NotFound {
  protected i18n = inject(I18nService);
  protected tries = signal(0);

  private excuses = [
    'notFound.excuse1',
    'notFound.excuse2',
    'notFound.excuse3',
    'notFound.excuse4',
    'notFound.excuse5',
  ] as const;

  private hops = ['none', 'translate(35%, -12%) rotate(10deg)', 'translate(-35%, -8%) scaleX(-1)', 'translateY(-18%) rotate(-14deg)'];
  protected hop = computed(() => this.hops[this.tries() % this.hops.length]);

  /** Goes through the excuses in order, then starts again. */
  protected excuse = computed(() =>
    this.tries() ? this.i18n.t(this.excuses[(this.tries() - 1) % this.excuses.length]) : '',
  );
}
