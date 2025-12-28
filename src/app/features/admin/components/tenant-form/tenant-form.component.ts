import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { remixSaveLine, remixArrowLeftLine, remixUploadCloud2Line, remixAddLine } from '@ng-icons/remixicon';
import { TenantService } from '../../services/tenant.service';
import { Tenant } from '../../models/tenant.model';

@Component({
    selector: 'app-tenant-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, RouterModule, NgIconComponent],
    providers: [provideIcons({ remixSaveLine, remixArrowLeftLine, remixUploadCloud2Line })],
    template: `
    <div class="p-8 max-w-5xl mx-auto">
      
      <!-- HEADER -->
      <div class="flex items-center justify-between mb-8">
        <div class="flex items-center gap-4">
            <a routerLink=".." class="p-2 hover:bg-secondary rounded-full transition-colors text-muted-foreground hover:text-foreground">
                <ng-icon name="remixArrowLeftLine" size="24"></ng-icon>
            </a>
            <div>
                <h1 class="text-2xl font-bold text-foreground tracking-tight">
                    {{ isEditMode() ? 'Editar Associação' : 'Nova Associação' }}
                </h1>
                <p class="text-muted-foreground text-sm">Preencha os dados completos da entidade.</p>
            </div>
        </div>
        
        <div class="flex items-center gap-2">
             <div class="bg-secondary/20 p-1 rounded-lg flex items-center mr-4" *ngIf="isEditMode()">
                <button (click)="isUsersTab.set(false)" [class.bg-white]="!isUsersTab()" [class.text-foreground]="!isUsersTab()" [class.shadow-sm]="!isUsersTab()" class="px-4 py-1.5 rounded-md text-sm font-medium text-muted-foreground transition-all">Dados</button>
                <button (click)="isUsersTab.set(true)"  [class.bg-white]="isUsersTab()" [class.text-foreground]="isUsersTab()"  [class.shadow-sm]="isUsersTab()"  class="px-4 py-1.5 rounded-md text-sm font-medium text-muted-foreground transition-all">Usuários</button>
            </div>

            <button *ngIf="!isUsersTab()" (click)="onSubmit()" [disabled]="form.invalid || isLoading()" class="bg-primary text-primary-foreground px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 active:scale-95 disabled:opacity-70">
            <ng-icon name="remixSaveLine" size="20"></ng-icon>
            Salvar
            </button>
        </div>
      </div>

      <form [formGroup]="form" class="space-y-8" *ngIf="!isUsersTab()">
        
        <!-- DADOS DA ASSOCIAÇÃO -->
        <div class="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <!-- (Existing Form Content) -->
            <h3 class="text-lg font-semibold mb-6 flex items-center gap-2">
                <span class="w-1 h-6 bg-primary rounded-full"></span>
                Dados da Associação
            </h3>
            <!-- ... fields ... -->
             <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- CNPJ -->
                <div class="md:col-span-1">
                    <label class="block text-sm font-medium mb-2 ml-1">CNPJ</label>
                    <input formControlName="document" type="text" class="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono">
                </div>
                 <!-- Razão Social -->
                 <div class="md:col-span-2">
                    <label class="block text-sm font-medium mb-2 ml-1">Razão Social</label>
                    <input formControlName="name" type="text" class="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                </div>
                <!-- Nome Fantasia -->
                 <div class="md:col-span-2">
                    <label class="block text-sm font-medium mb-2 ml-1">Nome Fantasia</label>
                    <input formControlName="fantasyName" type="text" class="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                </div>
            </div>

            <div formGroupName="address" class="mt-6 pt-6 border-t border-border grid grid-cols-1 md:grid-cols-6 gap-4">
                 <div class="md:col-span-2">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">CEP</label>
                    <input formControlName="cep" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                <div class="md:col-span-3">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">Logradouro</label>
                    <input formControlName="logradouro" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                <div class="md:col-span-1">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">Número</label>
                    <input formControlName="numero" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                 <div class="md:col-span-2">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">Bairro</label>
                    <input formControlName="bairro" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                <div class="md:col-span-3">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">Cidade</label>
                    <input formControlName="cidade" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                 <div class="md:col-span-1">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">UF</label>
                    <input formControlName="uf" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
            </div>
        </div>

        <!-- REPRESENTANTE LEGAL -->
        <div formGroupName="representative" class="bg-card border border-border rounded-2xl p-6 shadow-sm">
             <h3 class="text-lg font-semibold mb-6 flex items-center gap-2">
                <span class="w-1 h-6 bg-amber-500 rounded-full"></span>
                Representante Legal
            </h3>
             <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="md:col-span-2">
                    <label class="block text-sm font-medium mb-2 ml-1">Nome Completo</label>
                    <input formControlName="name" type="text" class="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                </div>
                <div>
                     <label class="block text-sm font-medium mb-2 ml-1">CPF</label>
                    <input formControlName="cpf" type="text" class="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                </div>
                 <div>
                     <label class="block text-sm font-medium mb-2 ml-1">RG</label>
                    <input formControlName="rg" type="text" class="w-full bg-secondary/20 border border-input rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all">
                </div>
             </div>
             
             <div formGroupName="address" class="mt-6 pt-6 border-t border-border grid grid-cols-1 md:grid-cols-6 gap-4">
                 <div class="md:col-span-2">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">CEP</label>
                    <input formControlName="cep" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                <div class="md:col-span-3">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">Logradouro</label>
                    <input formControlName="logradouro" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                <div class="md:col-span-1">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">Número</label>
                    <input formControlName="numero" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                 <div class="md:col-span-2">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">Bairro</label>
                    <input formControlName="bairro" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                <div class="md:col-span-3">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">Cidade</label>
                    <input formControlName="cidade" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
                 <div class="md:col-span-1">
                    <label class="block text-xs font-semibold text-muted-foreground uppercase mb-1 ml-1">UF</label>
                    <input formControlName="uf" type="text" class="w-full bg-secondary/10 border border-input rounded-lg px-3 py-2 text-sm">
                </div>
            </div>
        </div>

        <!-- DOCUMENTOS -->
        <div class="bg-card border border-border rounded-2xl p-6 shadow-sm">
             <h3 class="text-lg font-semibold mb-6 flex items-center gap-2">
                <span class="w-1 h-6 bg-purple-500 rounded-full"></span>
                Documentação
            </h3>
             <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="border-2 border-dashed border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-secondary/5 transition-colors cursor-pointer">
                    <div class="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4 text-muted-foreground">
                        <ng-icon name="remixUploadCloud2Line" size="24"></ng-icon>
                    </div>
                    <span class="font-medium text-foreground">Ata de Constituição</span>
                    <input type="text" formControlName="ataDocumentUrl" class="hidden">
                    <p class="text-xs text-muted-foreground mt-1">PDF até 5MB</p>
                </div>
                 <div class="border-2 border-dashed border-border rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-secondary/5 transition-colors cursor-pointer">
                    <div class="w-12 h-12 bg-secondary rounded-full flex items-center justify-center mb-4 text-muted-foreground">
                        <ng-icon name="remixUploadCloud2Line" size="24"></ng-icon>
                    </div>
                    <span class="font-medium text-foreground">Estatuto Social</span>
                    <input type="text" formControlName="statuteDocumentUrl" class="hidden">
                    <p class="text-xs text-muted-foreground mt-1">PDF até 5MB</p>
                </div>
             </div>
        </div>
      </form>

      <!-- USERS TAB -->
      <div *ngIf="isUsersTab()">
          <div class="flex items-center justify-between mb-6">
              <h3 class="text-lg font-semibold">Usuários vinculados</h3>
              <button (click)="isAddingUser.set(!isAddingUser())" class="text-primary text-sm font-bold flex items-center gap-2 hover:underline">
                  <ng-icon name="remixAddLine" size="18"></ng-icon>
                  {{ isAddingUser() ? 'Cancelar' : 'Adicionar Usuário' }}
              </button>
          </div>

          <!-- Add User Form -->
          <div *ngIf="isAddingUser()" class="bg-secondary/10 border border-border rounded-xl p-6 mb-6">
              <form [formGroup]="userForm" (ngSubmit)="addUser()" class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="md:col-span-2">
                      <label class="block text-xs font-semibold uppercase mb-1">Nome</label>
                      <input formControlName="name" class="w-full bg-background border border-input rounded-lg px-3 py-2 text-sm">
                  </div>
                  <div>
                      <label class="block text-xs font-semibold uppercase mb-1">Email</label>
                      <input formControlName="email" type="email" class="w-full bg-background border border-input rounded-lg px-3 py-2 text-sm">
                  </div>
                  <div>
                      <label class="block text-xs font-semibold uppercase mb-1">Senha</label>
                      <input formControlName="password" type="password" class="w-full bg-background border border-input rounded-lg px-3 py-2 text-sm">
                  </div>
                   <div>
                      <label class="block text-xs font-semibold uppercase mb-1">Perfil</label>
                      <select formControlName="role" class="w-full bg-background border border-input rounded-lg px-3 py-2 text-sm">
                          <option value="ADMIN">Administrador</option>
                          <option value="USER">Usuário Comum</option>
                      </select>
                  </div>
                  <div class="flex items-end">
                      <button [disabled]="userForm.invalid || isLoading()" type="submit" class="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-sm w-full hover:bg-primary/90">
                          Criar Usuário
                      </button>
                  </div>
              </form>
          </div>

          <table class="w-full text-sm text-left border border-border rounded-lg overflow-hidden">
              <thead class="bg-secondary/20 font-medium">
                  <tr>
                      <th class="px-4 py-3">Nome</th>
                      <th class="px-4 py-3">Email</th>
                      <th class="px-4 py-3">Perfil</th>
                      <th class="px-4 py-3">Status</th>
                  </tr>
              </thead>
              <tbody class="divide-y divide-border">
                  @for(user of tenantUsers(); track user.id) {
                      <tr>
                          <td class="px-4 py-3">{{ user.name }}</td>
                          <td class="px-4 py-3">{{ user.email }}</td>
                          <td class="px-4 py-3">{{ user.role }}</td>
                          <td class="px-4 py-3">
                              <span class="px-2 py-0.5 rounded-full text-xs font-semibold" [ngClass]="user.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'">
                                  {{ user.active ? 'Ativo' : 'Inativo' }}
                              </span>
                          </td>
                      </tr>
                  } @empty {
                      <tr>
                          <td colspan="4" class="p-6 text-center text-muted-foreground">Nenhum usuário cadastrado.</td>
                      </tr>
                  }
              </tbody>
          </table>
      </div>

    </div>
  `
})
export class TenantFormComponent implements OnInit {
    form: FormGroup;
    isLoading = signal(false);
    isEditMode = signal(false);
    tenantId: string | null = null;

    // User Management Props
    isUsersTab = signal(false);
    tenantUsers = signal<any[]>([]);
    userForm: FormGroup;
    isAddingUser = signal(false);

    constructor(
        private fb: FormBuilder,
        private tenantService: TenantService,
        private route: ActivatedRoute,
        private router: Router
    ) {
        this.form = this.fb.group({
            name: ['', Validators.required],
            fantasyName: ['', Validators.required],
            document: ['', Validators.required],
            subdomain: [''],
            address: this.fb.group({
                cep: [''],
                logradouro: [''],
                numero: [''],
                bairro: [''],
                cidade: [''],
                uf: ['']
            }),
            representative: this.fb.group({
                name: [''],
                cpf: [''],
                rg: [''],
                address: this.fb.group({
                    cep: [''],
                    logradouro: [''],
                    numero: [''],
                    bairro: [''],
                    cidade: [''],
                    uf: ['']
                })
            }),
            ataDocumentUrl: [''],
            statuteDocumentUrl: ['']
        });

        this.userForm = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required],
            role: ['ADMIN', Validators.required]
        });
    }

    ngOnInit() {
        this.tenantId = this.route.snapshot.paramMap.get('id');
        if (this.tenantId) {
            this.isEditMode.set(true);
            this.loadTenant(this.tenantId);
            this.loadUsers(this.tenantId);
        }
    }

    loadUsers(id: string) {
        this.tenantService.getTenantUsers(id).subscribe(users => this.tenantUsers.set(users));
    }

    loadTenant(id: string) {
        this.isLoading.set(true);
        this.tenantService.getTenant(id).subscribe({
            next: (tenant) => {
                this.form.patchValue(tenant);
                this.isLoading.set(false);
            },
            error: () => this.isLoading.set(false)
        });
    }

    onSubmit() {
        if (this.form.valid) {
            this.isLoading.set(true);
            const tenant = this.form.value;

            const request = this.isEditMode() && this.tenantId
                ? this.tenantService.updateTenant(this.tenantId, tenant)
                : this.tenantService.createTenant(tenant);

            request.subscribe({
                next: () => {
                    this.router.navigate(['/dashboard/admin']);
                },
                error: (err) => {
                    console.error(err);
                    alert('Erro ao salvar');
                    this.isLoading.set(false);
                }
            });
        }
    }

    addUser() {
        if (this.userForm.valid && this.tenantId) {
            this.isLoading.set(true);
            this.tenantService.createTenantUser(this.tenantId, { ...this.userForm.value, tenantId: this.tenantId }).subscribe({
                next: () => {
                    this.userForm.reset({ role: 'ADMIN' });
                    this.isAddingUser.set(false);
                    this.loadUsers(this.tenantId!);
                    this.isLoading.set(false);
                    alert('Usuário criado com sucesso!');
                },
                error: (err) => {
                    console.error(err);
                    alert('Erro ao criar usuário');
                    this.isLoading.set(false);
                }
            });
        }
    }
}
