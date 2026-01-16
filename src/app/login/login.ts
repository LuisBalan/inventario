import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  submitted = false;
  loginError = '';

  // Hardcoded credentials for demonstration
  private validCredentials = [
    { user: 'admin', password: 'admin' },
    { user: 'operador', password: 'operador' },
    { user: 'finanzas', password: 'finanzas' }
  ];

  constructor(private formBuilder: FormBuilder, private router: Router) {
    this.loginForm = this.formBuilder.group({
      user: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(5)]]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  onSubmit() {
    this.submitted = true;
    this.loginError = '';

    if (this.loginForm.invalid) {
      return;
    }

    const { user, password } = this.loginForm.value;

    // Check if credentials match any of the valid pairs
    const isValidUser = this.validCredentials.some(
      cred => cred.user === user && cred.password === password
    );

    if (isValidUser) {
      // Redirect to menu on successful login
      this.router.navigate(['/menu']);
    } else {
      // Show error message
      this.loginError = 'Usuario o contraseña incorrectos';
    }
  }
}

