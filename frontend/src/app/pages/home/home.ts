import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { PoemQuote } from '../../shared/poem-quote';
import { PublicNavbar } from '../../shared/public-navbar';

/** The public page that visitors see before they log in. */
@Component({
  selector: 'app-home',
  imports: [RouterLink, PoemQuote, PublicNavbar],
  templateUrl: './home.html',
})
export class Home {
  protected i18n = inject(I18nService);

  protected features = [
    { icon: 'spa', title: 'home.focusTitle', text: 'home.focusText' },
    { icon: 'folder_open', title: 'home.projectsTitle', text: 'home.projectsText' },
    { icon: 'calendar_month', title: 'home.weekTitle', text: 'home.weekText' },
    { icon: 'translate', title: 'home.languageTitle', text: 'home.languageText' },
  ] as const;
}
