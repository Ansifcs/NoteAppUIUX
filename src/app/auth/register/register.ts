import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { Auth } from '../../core/services/auth';

@Component({
  selector: 'app-register',
  standalone: true,  // 🔥 MUST
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],  // 🔥 correct
})
export class Register {
  hidePassword = true;

  registerForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  constructor(private router: Router,private auth:Auth) {}

  login(){
    this.router.navigate(['/login'])
  }

  onRegister() {
    if (this.registerForm.invalid) return;

    console.log(this.registerForm.value);
    // later: auth service call
    this.auth.register(this.registerForm.getRawValue()).subscribe({
      next: ()=>{
        alert('Register successful.Please login');
        this.router.navigate(['/login'])
      },
      error:(err)=>{
        alert(err.error.message ||'Registration failed');
      }
    })
  }
}
