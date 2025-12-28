import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import {
    remixBuildingLine,
    remixUserStarLine,
    remixGlobalLine,
    remixAddLine,
    remixLoginBoxLine,
    remixMore2Fill
} from '@ng-icons/remixicon';
import { AdminService, Tenant } from '../../services/admin.service';

@Component({
    selector: 'app-admin-dashboard',
    standalone: true,
    imports: [CommonModule, NgIconComponent],
    providers: [provideIcons({ remixBuildingLine, remixUserStarLine, remixGlobalLine, remixAddLine, remixLoginBoxLine, remixMore2Fill })],
    template: `
    <div class="p-8">
      
      <!-- HEADER -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-3xl font-bold text-foreground tracking-tight">Painel da Administradora</h1>
          <p class="text-muted-foreground mt-1">Gerencie suas Associações e Clientes.</p>
        </div>
        <button class="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-all shadow-sm active:scale-95">
           <ng-icon name="remixAddLine" size="20"></ng-icon>
           Nova Conta
        </button>
      </div>

      <!-- KPIS -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <!-- KPI 1 -->
        <div class="bg-card border border-border rounded-2xl p-6 shadow-sm flex items-start justify-between">
           <div>
              <p class="text-sm font-medium text-muted-foreground mb-1">Total de Contas</p>
              <h3 class="text-3xl font-bold text-foreground">{{ tenants().length }}</h3>
           </div>
           <div class="p-3 bg-primary/10 rounded-xl text-primary">
              <ng-icon name="remixBuildingLine" size="24"></ng-icon>
           </div>
        </div>
        <!-- KPI 2 -->
        <div class="bg-card border border-border rounded-2xl p-6 shadow-sm flex items-start justify-between">
           <div>
              <p class="text-sm font-medium text-muted-foreground mb-1">Usuários Ativos</p>
              <h3 class="text-3xl font-bold text-foreground">142</h3>
           </div>
           <div class="p-3 bg-green-500/10 rounded-xl text-green-600">
              <ng-icon name="remixUserStarLine" size="24"></ng-icon>
           </div>
        </div>
        <!-- KPI 3 -->
        <div class="bg-card border border-border rounded-2xl p-6 shadow-sm flex items-start justify-between">
           <div>
              <p class="text-sm font-medium text-muted-foreground mb-1">Faturamento SaaS</p>
              <h3 class="text-3xl font-bold text-foreground">R$ 42.500</h3>
           </div>
           <div class="p-3 bg-blue-500/10 rounded-xl text-blue-600">
              <ng-icon name="remixGlobalLine" size="24"></ng-icon>
           </div>
        </div>
      </div>

      <!-- TENANTS LIST -->
      <div class="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
         <div class="p-6 border-b border-border flex items-center justify-between">
            <h3 class="text-lg font-semibold">Contas Cadastradas</h3>
            <input type="text" placeholder="Buscar conta..." class="bg-secondary/20 border border-input rounded-lg px-4 py-2 text-sm w-64 outline-none focus:ring-2 focus:ring-primary/20">
         </div>
         
         <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
               <thead class="bg-secondary/20 text-muted-foreground font-medium uppercase text-xs">
                  <tr>
                     <th class="px-6 py-4">Nome da Conta</th>
                     <th class="px-6 py-4">CNPJ</th>
                     <th class="px-6 py-4">Status</th>
                     <th class="px-6 py-4">Usuários</th>
                     <th class="px-6 py-4 text-right">Ações</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-border">
                  @for (tenant of tenants(); track tenant.id) {
                      <tr class="hover:bg-secondary/5 transition-colors">
                         <td class="px-6 py-4 font-medium text-foreground">{{ tenant.name }}</td>
                         <td class="px-6 py-4 text-muted-foreground">{{ tenant.document }}</td>
                         <td class="px-6 py-4">
                            <span class="px-2.5 py-1 rounded-full text-xs font-semibold"
                                [ngClass]="{
                                    'bg-green-100 text-green-700': tenant.status === 'ACTIVE',
                                    'bg-yellow-100 text-yellow-700': tenant.status === 'TRIAL',
                                    'bg-red-100 text-red-700': tenant.status === 'SUSPENDED'
                                }">
                                {{ tenant.status }}
                            </span>
                         </td>
                         <td class="px-6 py-4 text-muted-foreground">{{ tenant.usersCount }}</td>
                         <td class="px-6 py-4 text-right flex items-center justify-end gap-2">
                            <button (click)="accessTenant(tenant)" class="text-primary hover:text-primary/80 font-medium text-xs bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10 flex items-center gap-1 transition-colors">
                                <ng-icon name="remixLoginBoxLine" size="14"></ng-icon>
                                Acessar
                            </button>
                            <button class="text-muted-foreground hover:text-foreground p-1.5 rounded-md hover:bg-secondary transition-colors">
                                <ng-icon name="remixMore2Fill" size="16"></ng-icon>
                            </button>
                         </td>
                      </tr>
                  }
               </tbody>
            </table>
         </div>
      </div>

    </div>
  `
})
export class AdminDashboardComponent implements OnInit {
    tenants = signal<Tenant[]>([]);

    constructor(private adminService: AdminService) { }

    ngOnInit() {
        this.adminService.getTenants().subscribe(data => {
            this.tenants.set(data);
        });
    }

    accessTenant(tenant: Tenant) {
        // Here we would implement the impersonation logic
        // Usually calls API -> Gets new Token -> Saves to LocalStorage -> Refresh Page
        this.adminService.impersonate(tenant.id);
    }
}
