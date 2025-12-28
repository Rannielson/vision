import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { remixAddLine, remixLoginBoxLine, remixMore2Fill, remixBuildingLine } from '@ng-icons/remixicon';
import { Tenant } from '../../models/tenant.model';
import { TenantService } from '../../services/tenant.service';

@Component({
    selector: 'app-tenant-list',
    standalone: true,
    imports: [CommonModule, RouterModule, NgIconComponent],
    providers: [provideIcons({ remixAddLine, remixLoginBoxLine, remixMore2Fill, remixBuildingLine })],
    template: `
    <div class="p-8">
      <!-- HEADER -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 class="text-3xl font-bold text-foreground tracking-tight">Gestão de Associações</h1>
          <p class="text-muted-foreground mt-1">Gerencie os dados cadastrais das Associações e Clientes.</p>
        </div>
        <a routerLink="new" class="bg-primary text-primary-foreground px-5 py-2.5 rounded-xl font-medium flex items-center gap-2 hover:bg-primary/90 transition-all shadow-sm active:scale-95">
           <ng-icon name="remixAddLine" size="20"></ng-icon>
           Nova Associação
        </a>
      </div>

      <!-- LIST -->
       <div class="bg-card border border-border rounded-2xl overflow-hidden shadow-sm">
         <div class="bg-secondary/5 border-b border-border p-4 flex items-center gap-4">
             <div class="relative w-72">
                 <input type="text" placeholder="Buscar por nome ou CNPJ..." class="w-full bg-background border border-input rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                 <div class="absolute left-3 top-2.5 text-muted-foreground">
                   <ng-icon name="remixBuildingLine" size="16"></ng-icon>
                 </div>
             </div>
         </div>

         <div class="overflow-x-auto">
            <table class="w-full text-sm text-left">
               <thead class="bg-secondary/20 text-muted-foreground font-medium uppercase text-xs">
                  <tr>
                     <th class="px-6 py-4">Razão Social / Nome Fantasia</th>
                     <th class="px-6 py-4">CNPJ</th>
                     <th class="px-6 py-4">Cidade/UF</th>
                     <th class="px-6 py-4">Status</th>
                     <th class="px-6 py-4 text-right">Ações</th>
                  </tr>
               </thead>
               <tbody class="divide-y divide-border">
                  @for (tenant of tenants(); track tenant.id) {
                      <tr class="hover:bg-secondary/5 transition-colors group">
                         <td class="px-6 py-4">
                            <div class="flex flex-col">
                                <span class="font-bold text-foreground">{{ tenant.fantasyName || tenant.name }}</span>
                                <span class="text-xs text-muted-foreground" *ngIf="tenant.fantasyName">{{ tenant.name }}</span>
                            </div>
                         </td>
                         <td class="px-6 py-4 text-muted-foreground font-mono text-xs">{{ tenant.document }}</td>
                         <td class="px-6 py-4 text-muted-foreground">{{ tenant.address?.cidade }} - {{ tenant.address?.uf }}</td>
                         <td class="px-6 py-4">
                            <span class="px-2.5 py-1 rounded-full text-xs font-semibold"
                                [ngClass]="{
                                    'bg-green-500/10 text-green-700': tenant.status === 'ACTIVE',
                                    'bg-yellow-500/10 text-yellow-700': tenant.status === 'TRIAL',
                                    'bg-red-500/10 text-red-700': tenant.status === 'SUSPENDED'
                                }">
                                {{ tenant.status }}
                            </span>
                         </td>
                         <td class="px-6 py-4 text-right flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a [routerLink]="[tenant.id]" class="text-primary hover:text-primary/80 font-medium text-xs bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10 transition-colors">
                                Editar
                            </a>
                         </td>
                      </tr>
                  } @empty {
                      <tr>
                          <td colspan="5" class="p-8 text-center text-muted-foreground">
                              Nenhuma associação encontrada.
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
export class TenantListComponent implements OnInit {
    tenants = signal<Tenant[]>([]);

    constructor(private tenantService: TenantService) { }

    ngOnInit() {
        this.loadTenants();
    }

    loadTenants() {
        this.tenantService.getTenants().subscribe(data => this.tenants.set(data));
    }
}
