import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '../core/i18n/i18n.service';

/** The bar at the top of the pages for visitors: home, login and register. */
@Component({
  selector: 'app-public-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './public-navbar.html',
  // "contents" lets the bar stick to the top of the whole page
  host: { class: 'contents' },
})
export class PublicNavbar {
  protected i18n = inject(I18nService);

  constructor() {
    // Links like /#features stop 88px early, so this bar does not cover the title
    inject(ViewportScroller).setOffset([0, 88]);
  }
}
