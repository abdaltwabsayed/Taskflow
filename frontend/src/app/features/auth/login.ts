import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { TextKey } from '../../core/i18n/en';
import { I18nService } from '../../core/i18n/i18n.service';
import { PoemQuote } from '../../shared/poem-quote';
import { PublicNavbar } from '../../shared/public-navbar';

/** Used by both /login and /register. The route tells us which one through "register". */
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, PoemQuote, PublicNavbar],
  templateUrl: './login.html',
})
export class Login {
  protected i18n = inject(I18nService);
  private auth = inject(AuthService);
  private router = inject(Router);

  readonly register = input(false);
  protected sending = signal(false);
  protected error = signal<TextKey | null>(null);

  protected form = inject(FormBuilder).nonNullable.group({
    name: [''],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  constructor() {
    // The name and the password length only matter for a new account.
    effect(() => {
      const { name, password } = this.form.controls;
      const isNew = this.register();
      name.setValidators(isNew ? [Validators.required, Validators.pattern(/\S/)] : []);
      password.setValidators(
        isNew
          ? [Validators.required, Validators.minLength(8), Validators.maxLength(72)]
          : [Validators.required],
      );
      name.updateValueAndValidity();
      password.updateValueAndValidity();
    });
  }

  onSubmit() {
    if (this.form.invalid) {
      // Makes the error messages in the template appear
      this.form.markAllAsTouched();
      return;
    }

    const { name, email, password } = this.form.getRawValue();
    const request = this.register()
      ? this.auth.register(name, email, password)
      : this.auth.login(email, password);

    this.sending.set(true);
    this.error.set(null);
    request.subscribe({
      next: () => this.router.navigateByUrl('/'),
      error: (response: HttpErrorResponse) => {
        this.sending.set(false);
        this.error.set(this.messageFor(response.status));
      },
    });
  }

  private messageFor(status: number): TextKey {
    if (status === 401) return 'auth.wrong';
    if (status === 409) return 'auth.taken';
    return 'common.error';
  }
}
