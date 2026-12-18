import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../shared/auth';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <section class="container">
      <form [formGroup]="form" (ngSubmit)="submit()">
        <h1>Register</h1>
        <p class="muted">Create an account.</p>

        <label>Name
          <input formControlName="name" placeholder="Your Name">
        </label>
        @if (form.controls.name.touched && form.controls.name.invalid) {
          <small class="error">Name is required.</small>
        }

        <label>Email
          <input type="email" formControlName="email" placeholder="Email Address">
        </label>
        @if (form.controls.email.touched && form.controls.email.invalid) {
          <small class="error">Enter a valid email.</small>
        }

        <label>Password
          <input type="password" formControlName="password" placeholder="Password">
        </label>
        @if (form.controls.password.touched && form.controls.password.invalid) {
          <small class="error">Password must be at least 6 characters.</small>
        }

        @if (error()) { <small class="error">{{ error() }}</small> }

        <button type="submit" [disabled]="form.invalid">Register <span>↗</span></button>
        <p class="muted">Already registered? <a routerLink="/login">Login</a></p>
      </form>
    </section>
  `,
  styles: `
    section { display: grid; place-items: center; padding-block: 100px; }
    form { display: grid; gap: 24px; width: min(100%, 480px); padding: 40px; border: 1px solid #1c1c1c; border-radius: 16px; background: #0d0d0d; }
    h1 { text-transform: uppercase; font-weight: 500; }
    .muted { color: #777; }
    .muted a { color: #a78bfa; }
    label { display: grid; gap: 10px; font-size: 14px; }
    input { padding: 0 0 14px; border: 0; border-bottom: 1px solid #1c1c1c; background: none; color: #fff; font: inherit; outline: none; }
    input:focus { border-color: #4b2ee8; }
    .error { color: #ff6b6b; margin-top: -12px; }
    button { display: flex; justify-content: center; align-items: center; gap: 12px; padding: 18px; border: 0; border-radius: 10px; background: #1c1c1c; color: #fff; font: inherit; text-transform: uppercase; cursor: pointer; }
    button:disabled { opacity: 0.4; cursor: not-allowed; }
    button span { background: #4b2ee8; border-radius: 50px; padding: 2px 20px; }
  `,
})
export class Register {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  error = signal('');

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  submit() {
    if (this.form.invalid) return;
    const { name, email, password } = this.form.getRawValue();
    if (this.auth.register(name, email, password)) {
      this.router.navigate(['/login']);
    } else {
      this.error.set('This email is already registered.');
    }
  }
}