import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tenant } from '../models/tenant.model';
import { AuthService } from '../../../core/auth/services/auth.service';

@Injectable({
    providedIn: 'root'
})
export class TenantService {
    // Port 8080 logic is handled by backend being on 3000 but AuthService handles that.
    // Wait, AuthService has the API_URL. admin service needs it too.
    // I should probably centralize API_URL or hardcode for now matching AuthService.
    private apiUrl = 'http://localhost:3000/api/admin/tenants';

    constructor(private http: HttpClient) { }

    getTenants(): Observable<Tenant[]> {
        return this.http.get<Tenant[]>(this.apiUrl);
    }

    getTenant(id: string): Observable<Tenant> {
        return this.http.get<Tenant>(`${this.apiUrl}/${id}`);
    }

    createTenant(tenant: Tenant): Observable<Tenant> {
        return this.http.post<Tenant>(this.apiUrl, tenant);
    }

    updateTenant(id: string, tenant: Tenant): Observable<Tenant> {
        return this.http.put<Tenant>(`${this.apiUrl}/${id}`, tenant);
    }

    deleteTenant(id: string): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }

    getTenantUsers(id: string): Observable<any[]> {
        return this.http.get<any[]>(`${this.apiUrl}/${id}/users`);
    }

    createTenantUser(id: string, user: any): Observable<void> {
        return this.http.post<void>(`${this.apiUrl}/${id}/users`, user);
    }
}
