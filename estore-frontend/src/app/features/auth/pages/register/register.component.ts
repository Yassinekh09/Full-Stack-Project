import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="row justify-content-center">
      <div class="col-lg-6">
        <div class="card shadow-sm border-0">
          <div class="card-body p-4">
            <h2 class="section-title">Create account</h2>
            <form [formGroup]="form" (ngSubmit)="submit()">
              <div class="row">
                <div class="col-md-6 mb-3">
                  <label class="form-label">First name</label>
                  <input type="text" class="form-control" formControlName="firstName">
                  <div class="text-danger small mt-1" *ngIf="isInvalid('firstName')">First name is required.</div>
                </div>
                <div class="col-md-6 mb-3">
                  <label class="form-label">Last name</label>
                  <input type="text" class="form-control" formControlName="lastName">
                  <div class="text-danger small mt-1" *ngIf="isInvalid('lastName')">Last name is required.</div>
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label">Email</label>
                <input type="email" class="form-control" formControlName="email">
                <div class="text-danger small mt-1" *ngIf="isInvalid('email')">Valid email is required.</div>
              </div>
              <div class="mb-3">
                <label class="form-label">Password</label>
                <input type="password" class="form-control" formControlName="password">
                <div class="text-danger small mt-1" *ngIf="isInvalid('password')">Password must contain at least 6 characters.</div>
              </div>
              <div *ngIf="successMessage" class="alert alert-success">{{ successMessage }}</div>
              <div *ngIf="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
              <button class="btn btn-primary w-100" [disabled]="loading">{{ loading ? 'Creating...' : 'Register' }}</button>
            </form>
            <p class="mt-3 mb-0">Already registered? <a routerLink="/login">Login</a></p>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  loading = false;
  successMessage = '';
  errorMessage = '';

  form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {}

  isInvalid(controlName: 'firstName' | 'lastName' | 'email' | 'password'): boolean {
    const control = this.form.get(controlName);
    return !!control && control.invalid && control.touched;
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';

    this.authService.register(this.form.getRawValue() as { firstName: string; lastName: string; email: string; password: string }).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Account created successfully. Redirecting to login...';
        setTimeout(() => this.router.navigate(['/login']), 1200);
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Registration failed. Check uniqueness of email and backend validation.';
      }
    });
  }
}
