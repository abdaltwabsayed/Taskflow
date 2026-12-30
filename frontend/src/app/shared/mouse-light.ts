import { Component, ElementRef, inject } from '@angular/core';
import { UiService } from '../core/ui.service';

/** A soft light behind the page that follows the mouse. */
@Component({
  selector: 'app-mouse-light',
  template: '',
  host: {
    'aria-hidden': 'true',
    '[class.on]': 'ui.mouseLight()',
    '(document:pointermove)': 'move($event)',
    '(document:pointerleave)': 'hide()',
  },
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: -1;
      pointer-events: none;
      opacity: 0;
      transition: opacity 400ms ease-out;
      background:
        radial-gradient(260px circle at var(--x) var(--y), rgb(204 255 128 / 13%), transparent 70%),
        radial-gradient(720px circle at var(--x) var(--y), rgb(84 235 175 / 9%), transparent 70%);
    }
    :host(.on.moving) {
      opacity: 1;
    }
    @media (prefers-reduced-motion: reduce) {
      :host {
        display: none;
      }
    }
  `,
})
export class MouseLight {
  protected ui = inject(UiService);
  private element: HTMLElement = inject(ElementRef).nativeElement;

  // We change the style directly instead of using signals: this runs on every mouse move.
  move(event: PointerEvent) {
    if (event.pointerType !== 'mouse') return;
    this.element.style.setProperty('--x', `${event.clientX}px`);
    this.element.style.setProperty('--y', `${event.clientY}px`);
    this.element.classList.add('moving');
  }

  hide() {
    this.element.classList.remove('moving');
  }
}
