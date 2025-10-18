import { CommonModule } from '@angular/common';
import { Component, inject, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/infrastructure/services/common/auth.service';
import Swal from 'sweetalert2';
import { EMPTY, catchError } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { RecapChaComponent } from '../../components/recapcha.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    RouterLink,
    RecapChaComponent // TODO: componente importado
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  private readonly _authService = inject(AuthService);
  @ViewChild(RecapChaComponent) recaptcha!: RecapChaComponent;

  hidePassword = true;
  validateForm: FormGroup<{
    email: FormControl<string>;
    password: FormControl<string>;
  }> = this.fb.group({
    email: ['valerio@gmail.com', [Validators.required, Validators.email]],
    password: ['valerio2003', [Validators.required]],
  });

  constructor(private fb: NonNullableFormBuilder) {}

  submitForm(): void {
    if (this.validateForm.valid) {
      this.recaptcha.executeRecaptcha();
    } else {
      Object.values(this.validateForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  onRecaptchaTokenObtained(token: string): void {
    const { email, password } = this.validateForm.getRawValue();
    this._authService.login(email, password, token).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error.status === 400) {
          this.showInvalidCredentialsError();
          return EMPTY;
        }
        this.showUnexpectedError();
        throw error;
      })
    ).subscribe();
  }

  private showInvalidCredentialsError(): void {
    Swal.fire({
      icon: 'error',
      title: 'Credenciales incorrectas',
      text: 'Por favor, verifique sus credenciales e inténtelo nuevamente.',
    });
  }

  private showUnexpectedError(): void {
    Swal.fire({
      icon: 'error',
      title: 'Error',
      text: 'Ocurrió un error inesperado. Por favor, inténtelo nuevamente más tarde.',
    });
  }
}