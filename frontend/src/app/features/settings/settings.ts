import { Component, inject } from '@angular/core';
import { AuthService } from '../../core/auth.service';
import { I18nService } from '../../core/i18n/i18n.service';
import { UiService } from '../../core/ui.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.html',
})
export class Settings {
  protected auth = inject(AuthService);
  protected i18n = inject(I18nService);
  protected ui = inject(UiService);

  protected shortcuts = [
    { key: 'N', label: 'task.new' },
    { key: '/', label: 'shortcut.search' },
    { key: 'G', label: 'nav.projects' },
  ] as const;
}
