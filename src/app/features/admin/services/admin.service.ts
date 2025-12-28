import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'; // For now mock

export interface Tenant {
    id: string;
    name: string;
    document: string;
    status: 'ACTIVE' | 'SUSPENDED' | 'TRIAL';
    usersCount: number;
}

@Injectable({
    providedIn: 'root'
})
export class AdminService {

    // Mock Data for now until we connect to real backend port
    private _mockTenants: Tenant[] = [
        { id: '1', name: 'Associação Beneficente SP', document: '12.345.678/0001-90', status: 'ACTIVE', usersCount: 15 },
        { id: '2', name: 'Protege Carro Sul', document: '98.765.432/0001-10', status: 'TRIAL', usersCount: 3 },
        { id: '3', name: 'Vision Seguros Ltda', document: '11.222.333/0001-00', status: 'SUSPENDED', usersCount: 0 },
    ];

    constructor(private http: HttpClient) { }

    getTenants(): Observable<Tenant[]> {
        // In future: return this.http.get<Tenant[]>('/api/admin/tenants');
        return of(this._mockTenants);
    }

    createTenant(tenant: Partial<Tenant>): Observable<Tenant> {
        const newTenant = { ...tenant, id: crypto.randomUUID(), status: 'ACTIVE', usersCount: 1 } as Tenant;
        this._mockTenants.push(newTenant);
        return of(newTenant);
    }

    impersonate(tenantId: string) {
        alert(`Simulando acesso à conta ${tenantId}...`);
        // Logic to switch tokens
    }
}
