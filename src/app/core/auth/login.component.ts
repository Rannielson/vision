import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { remixMailLine, remixLockPasswordLine, remixGoogleFill, remixAppleFill, remixLoader4Line } from '@ng-icons/remixicon';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, NgIconComponent],
  providers: [provideIcons({ remixMailLine, remixLockPasswordLine, remixGoogleFill, remixAppleFill, remixLoader4Line })],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-background p-6">
      <div class="w-full max-w-md">
        
        <!-- Logo -->
        <div class="flex flex-col items-center mb-10">
          <div class="w-14 h-14 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground font-bold text-2xl shadow-xl mb-4">V</div>
          <h1 class="text-2xl font-bold tracking-tight">Bem-vindo ao Vision</h1>
          <p class="text-muted-foreground mt-2">Entre para acessar sua conta</p>
        </div>

        <!-- Form -->
        <div class="bg-card border border-border rounded-3xl p-8 shadow-sm">
          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
            
            <div class="space-y-2">
              <label class="text-sm font-medium ml-1">Email</label>
              <div class="relative group">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                  <ng-icon name="remixMailLine" size="20"></ng-icon>
                </div>
                <input 
                  type="email" 
                  formControlName="email"
                  class="w-full pl-11 pr-4 py-3 bg-secondary/30 border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium placeholder:text-muted-foreground/50" 
                  placeholder="seu@email.com"
                >
              </div>
            </div>

            <div class="space-y-2">
               <div class="flex items-center justify-between ml-1">
                 <label class="text-sm font-medium">Senha</label>
                 <a href="#" class="text-xs font-semibold text-primary hover:text-primary/80">Esqueceu a senha?</a>
               </div>
               <div class="relative group">
                <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                   <ng-icon name="remixLockPasswordLine" size="20"></ng-icon>
                </div>
                <input 
                  type="password" 
                  formControlName="password"
                  class="w-full pl-11 pr-4 py-3 bg-secondary/30 border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium placeholder:text-muted-foreground/50" 
                  placeholder="••••••••"
                >
              </div>
            </div>

            <!-- Error Message -->
            @if (errorMessage()) {
                <div class="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-600 text-sm font-medium text-center">
                    {{ errorMessage() }}
                </div>
            }

            <button 
              type="submit" 
              [disabled]="loginForm.invalid || isLoading()"
              class="w-full bg-primary text-primary-foreground font-bold py-3.5 rounded-xl hover:bg-primary/90 transition-all shadow-lg shadow-primary/25 active:scale-95 disabled:opacity-70 disabled:pointer-events-none flex items-center justify-center gap-2"
            >
              @if (isLoading()) {
                  <ng-icon name="remixLoader4Line" class="animate-spin"></ng-icon>
                  Entrando...
              } @else {
                  Entrar
              }
            </button>
          </form>

          <div class="mt-8 pt-8 border-t border-border/50 text-center">
            <p class="text-sm text-muted-foreground">
              Não tem uma conta? 
              <a routerLink="/register" class="font-bold text-foreground hover:text-primary transition-colors">Criar conta</a>
            </p>
          </div>
        </div>

      </div>
    </div>
  `
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = signal(false);
  errorMessage = signal('');

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    if (this.authService.getToken()) {
      this.router.navigate(['/dashboard']);
    }

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.errorMessage.set('');

      this.authService.login(this.loginForm.value).subscribe({
        next: () => {
          // Navigation handled in AuthService
        },
        error: (err) => {
          console.error(err);
          this.errorMessage.set('Falha no login. Verifique suas credenciais.');
          this.isLoading.set(false);
        }
      });
    }
  }
}
