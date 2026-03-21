import { Injectable } from '@angular/core';
import {HttpClient, HttpErrorResponse} from '@angular/common/http';
import {tap, throwError, catchError} from 'rxjs';

interface ErrorResponse {
  error?: string;
  details?: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {

  private apiUrl = "http://localhost:8081/api/auth";

  constructor(private http: HttpClient){}

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      const backendError = error.error as ErrorResponse;
      errorMessage = backendError.error || error.statusText || 'An error occurred';
    }

    console.error('Auth Error:', errorMessage, error);
    return throwError(() => new Error(errorMessage));
  }

  register(data: any) {
    console.log(data);
    return this.http.post(`${this.apiUrl}/register`, data).pipe(
      catchError(error => this.handleError(error))
    );
  }

  login(data: any) {
    return this.http.post(`${this.apiUrl}/login`, data).pipe(
      tap((res: any) => {
        console.log("Login successful");
        console.log(res);
        localStorage.setItem('token', res.token);
        console.log(localStorage.getItem('token'));
        if (res.firstName) {
          localStorage.setItem('firstName', res.firstName);
        }
     
      }),
      catchError(error => this.handleError(error))
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('firstName');
  }

  getFirstName(): string {
    return localStorage.getItem('firstName') || 'User';
  }


  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken() {
    return localStorage.getItem('token');
  }
 
}

