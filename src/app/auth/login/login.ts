import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';


// Auth Service
import { Auth } from '../../core/services/auth';

@Component({
  selector: 'app-login',
  imports: [   CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
 hidePassword = true;

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  constructor(private router: Router,private auth:Auth) {}

 
  register(){
    this.router.navigate(['/register'])
  }
  
  submit(){
    if(this.loginForm.invalid)return;
    this.auth.login(this.loginForm.getRawValue()).subscribe({
      next:(res:any)=>{
        this.auth.saveToken(res.token);
        this.router.navigate(['/dashboard']);
      },
      error:(err)=>{
        const msg =err?.error?.message||'Login failed';
        alert(msg)
      }
    })
  }

}
