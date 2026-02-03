import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private API ='https://noteappbackend-2-msi3.onrender.com/api/auth';
  private TOKEN_KEY = 'token';

  constructor(private router: Router,private http:HttpClient) {}

  register(data:any){
    return this.http.post(`${this.API}/register`,data)
  }

login(data:any){
  return this.http.post(`${this.API}/login`,data)
}

 saveToken(token: string) {
    localStorage.setItem(this.TOKEN_KEY, token);
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  logout() {
    localStorage.removeItem('token'); // jwt token
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }
}
