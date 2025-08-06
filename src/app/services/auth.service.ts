import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { Role } from '../enum.role';
import { environment } from '../../environments/environment.prod';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = environment.backendApiUrl;
  private http = inject(HttpClient); // ✅ Inject HttpClient
  private router = inject(Router);   // ✅ Inject Router
  private userRole: Role | null = null; // Default no role

  constructor() {
    // console.log('AuthService initialized. HttpClient available:', !!this.http);
  }

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, credentials);
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') {
      return false; // Prevent SSR issues
    }
    else if (sessionStorage.getItem('token') == '') {
      this.router.navigate(['/login'])
    }
    return !!sessionStorage.getItem('token');
  }



  getRole(): Role | null {
    const userData = sessionStorage.getItem('ausData');

    if (userData) {
      const parsedData = JSON.parse(userData);
      const role = parsedData.role?.toLowerCase(); // Normalize role to lowercase

      // console.log("Raw Role:", parsedData.role);
      // console.log("Normalized Role:", role);

      // Convert to Role Enum
      switch (role) {
        case 'admin': return Role.Admin;
        case 'manager': return Role.Manager;
        case 'user': return Role.User;
        case 'guest': return Role.Guest;
        default: return null;
      }
    }

    return null;
  }


  isAuthorized(allowedRoles: Role[]): boolean {
    const currentRole = this.getRole();
    // console.log("Current Role:", currentRole);
    // console.log("Allowed Roles:", allowedRoles);

    if (!currentRole) return false; // If role is null, deny access

    return allowedRoles.includes(currentRole);
  }



  logout(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('ausData');
    this.router.navigate(['/login']); // ✅ Redirect to login
  }
}
