import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../auth/services/auth.service';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import {
    remixHomeLine,
    remixRobot2Line,
    remixFileListLine,
    remixWallet3Line,
    remixFileTextLine,
    remixPieChartLine,
    remixSettingsLine,
    remixQuestionLine,
    remixVipCrownLine,
    remixLogoutBoxLine
} from '@ng-icons/remixicon';

@Component({
    selector: 'app-sidebar',
    standalone: true,
    imports: [CommonModule, RouterModule, NgIconComponent],
    providers: [provideIcons({
        remixHomeLine,
        remixRobot2Line,
        remixFileListLine,
        remixWallet3Line,
        remixFileTextLine,
        remixPieChartLine,
        remixSettingsLine,
        remixQuestionLine,
        remixVipCrownLine,
        remixLogoutBoxLine
    })],
    template: `
    <aside class="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-full fixed left-0 top-0 overflow-y-auto z-20 transition-transform">
      <!-- Logo -->
      <div class="px-8 py-10 flex items-center justify-center gap-3">
         <div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-primary-foreground font-bold text-xl shadow-lg">V</div>
         <span class="text-2xl font-bold tracking-tight text-sidebar-foreground">Vision</span>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-6 space-y-2 flex flex-col items-center">
        <div class="w-full">
            <div class="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-4 mb-3 text-center opacity-70">Main Menu</div>
            
            <a routerLink="/dashboard" [routerLinkActiveOptions]="{exact: true}" routerLinkActive="bg-sidebar-primary text-sidebar-primary-foreground shadow-md translate-x-1" class="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 group w-full mb-1">
                <ng-icon name="remixHomeLine" size="20" class="group-hover:scale-110 transition-transform"></ng-icon>
                <span class="font-medium text-sm">Visão Geral</span>
            </a>

            <a routerLink="/dashboard/ai" routerLinkActive="bg-sidebar-primary text-sidebar-primary-foreground shadow-md translate-x-1" class="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 group w-full mb-1">
                <ng-icon name="remixRobot2Line" size="20" class="group-hover:scale-110 transition-transform"></ng-icon>
                <span class="font-medium text-sm">AI Vision</span>
            </a>

            <a routerLink="/dashboard/claims" routerLinkActive="bg-sidebar-primary text-sidebar-primary-foreground shadow-md translate-x-1" class="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 group w-full mb-1">
                <ng-icon name="remixFileListLine" size="20" class="group-hover:scale-110 transition-transform"></ng-icon>
                <span class="font-medium text-sm">Gestão de Eventos</span>
            </a>

            <a routerLink="/dashboard/finance" routerLinkActive="bg-sidebar-primary text-sidebar-primary-foreground shadow-md translate-x-1" class="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 group w-full mb-1">
                <ng-icon name="remixWallet3Line" size="20" class="group-hover:scale-110 transition-transform"></ng-icon>
                <span class="font-medium text-sm">Financeiro</span>
            </a>

            @if (authService.currentUser()?.role === 'SUPER_ADMIN') {
            <!-- Admin Only Section -->
            <div class="mt-4 mb-2 px-4 text-xs font-semibold text-muted-foreground/50 uppercase tracking-wider">
                Administração
            </div>
            
            <a routerLink="/dashboard/admin" routerLinkActive="bg-sidebar-primary text-sidebar-primary-foreground shadow-md translate-x-1" class="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 group w-full mb-1">
                <ng-icon name="remixVipCrownLine" size="20" class="group-hover:scale-110 transition-transform text-amber-500"></ng-icon>
                <span class="font-medium text-sm">Administradora</span>
            </a>
            }
        </div>

        <div class="w-full mt-8">
            <div class="text-[10px] font-bold text-muted-foreground uppercase tracking-widest px-4 mb-3 text-center opacity-70">Preference</div>

            <a routerLink="/dashboard/settings" routerLinkActive="bg-sidebar-primary text-sidebar-primary-foreground shadow-md translate-x-1" class="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 group w-full mb-1">
                <ng-icon name="remixSettingsLine" size="20" class="group-hover:scale-110 transition-transform"></ng-icon>
                <span class="font-medium text-sm">Configurações</span>
            </a>
             <a routerLink="/dashboard/profile" routerLinkActive="bg-sidebar-primary text-sidebar-primary-foreground shadow-md translate-x-1" class="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-all duration-200 group w-full mb-1">
                <ng-icon name="remixQuestionLine" size="20" class="group-hover:scale-110 transition-transform"></ng-icon>
                <span class="font-medium text-sm">Ajuda & Perfil</span>
            </a>
        </div>
      </nav>

      <!-- User Profile & Logout (Bottom) -->
      <div class="p-6 mt-auto border-t border-sidebar-border/50">
        <div class="flex items-center gap-3 p-3 bg-sidebar-accent/50 rounded-xl border border-sidebar-border/50 shadow-sm hover:bg-sidebar-accent transition-colors">
            <img [src]="'https://ui-avatars.com/api/?name=' + (authService.currentUser()?.name || 'User') + '&background=D97757&color=fff'" alt="User" class="w-10 h-10 rounded-full border-2 border-background">
            <div class="flex flex-col overflow-hidden flex-1">
                <span class="text-sm font-semibold text-sidebar-foreground truncate">{{ authService.currentUser()?.name || 'User' }}</span>
                <span class="text-xs text-muted-foreground truncate">{{ authService.currentUser()?.role || 'Guest' }}</span>
            </div>
            <button (click)="logout()" class="text-muted-foreground hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-background" title="Sair">
                <ng-icon name="remixLogoutBoxLine" size="20"></ng-icon>
            </button>
        </div>
      </div>
    </aside>
  `
})
export class SidebarComponent {
    constructor(public authService: AuthService) { }

    logout() {
        this.authService.logout();
    }
}
