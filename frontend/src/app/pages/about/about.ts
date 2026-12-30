import { Component, inject } from '@angular/core';
import { I18nService } from '../../core/i18n/i18n.service';
import { PoemQuote } from '../../shared/poem-quote';

@Component({
  selector: 'app-about',
  imports: [PoemQuote],
  templateUrl: './about.html',
})
export class About {
  protected i18n = inject(I18nService);
}
