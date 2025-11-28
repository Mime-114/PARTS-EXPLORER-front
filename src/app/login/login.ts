// src/app/login/login.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private AuthService: AuthService
  ) {}

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],  // correo
      password: ['', [Validators.required]],  // contrasena
      rememberMe: [false],
    });
  }

onLogin(): void {
  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    alert('Por favor completa todos los campos.');
    return;
  }

  const { username, password } = this.loginForm.value;

  this.AuthService.login(username, password).subscribe({
    next: () => {
      this.router.navigate(['/explore']);
    },
    error: (err) => {
      console.error('Error login:', err);
      const msg = err.error?.mensaje || err.error?.message || 'Credenciales inválidas';
      alert(msg);
    },
  });
}
}
