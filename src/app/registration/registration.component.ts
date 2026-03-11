import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
  NonNullableFormBuilder
} from '@angular/forms';
import { Router } from '@angular/router';

const passwordMatchValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
};

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css'
})
export class RegistrationComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly router = inject(Router);

  submitMessage = '';

  readonly registrationForm = this.fb.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      gender: ['', [Validators.required]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    },
    { validators: passwordMatchValidator }
  );

  onRegister(): void {
    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      this.submitMessage = 'Please correct the highlighted fields.';
      return;
    }

    this.submitMessage = 'Registration successful. Redirecting to login...';
    setTimeout(() => {
      void this.router.navigate(['/login']);
    }, 1200);
  }

  get nameControl() {
    return this.registrationForm.controls.name;
  }

  get emailControl() {
    return this.registrationForm.controls.email;
  }

  get genderControl() {
    return this.registrationForm.controls.gender;
  }

  get passwordControl() {
    return this.registrationForm.controls.password;
  }

  get confirmPasswordControl() {
    return this.registrationForm.controls.confirmPassword;
  }

  get hasPasswordMismatch(): boolean {
    return (
      this.registrationForm.hasError('passwordMismatch') &&
      this.confirmPasswordControl.touched
    );
  }

}
