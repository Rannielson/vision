import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';

export interface LoginResponse {
    token: string;
}

export interface User {
    email: string;
    name: string;
    role: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:3000/api/auth'; // Direct connection with CORS enabled
    currentUser = signal<User | null>(null);

    constructor(private http: HttpClient, private router: Router) {
        // Try to restore session
        const token = localStorage.getItem('auth_token');
        if (token) {
            this.decodeToken(token);
        }
    }

    login(credentials: { email: string, password: string }): Observable<LoginResponse> {
        const payload = { login: credentials.email, password: credentials.password };
        return this.http.post<LoginResponse>(`${this.apiUrl}/login`, payload).pipe(
            tap(response => {
                localStorage.setItem('auth_token', response.token);
                this.decodeToken(response.token);
                this.router.navigate(['/dashboard']);
            })
        );
    }

    logout() {
        localStorage.removeItem('auth_token');
        this.currentUser.set(null);
        this.router.navigate(['/login']);
    }

    getToken(): string | null {
        return localStorage.getItem('auth_token');
    }

    private decodeToken(token: string) {
        try {
            // Simple decode for display purposes. Real validation happens on backend.
            const payload = JSON.parse(atob(token.split('.')[1]));
            this.currentUser.set({
                email: payload.sub,
                role: payload.role,
                name: payload.name || 'User' // Assuming name is in token or fetch profile later
            });
        } catch (e) {
            console.error('Invalid token');
            this.logout();
        }
    }
}
