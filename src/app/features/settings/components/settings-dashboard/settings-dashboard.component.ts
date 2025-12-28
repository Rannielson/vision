import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-settings-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="p-8 max-w-7xl mx-auto">
      <div class="mb-8">
        <h2 class="text-3xl font-bold tracking-tight text-foreground">Configurações</h2>
        <p class="text-muted-foreground mt-2">Gerencie as preferências e fluxos do seu workspace.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Event Types Card -->
        <a routerLink="/dashboard/settings/event-types" class="block p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:shadow-lg transition-all group">
            <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6"><path d="M19 22H5C3.34315 22 2 20.6569 2 19V3C2 1.34315 3.34315 0 5 0H19C20.6569 0 22 1.34315 22 3V19C22 20.6569 20.6569 22 19 22ZM5 2C4.44772 2 4 2.44772 4 3V19C4 19.5523 4.44772 20 5 20H19C19.5523 20 20 19.5523 20 19V3C20 2.44772 19.5523 2 19 2H5ZM11 14H13V16H11V14ZM11 10H13V12H11V10ZM11 6H13V8H11V6ZM7 14H9V16H7V14ZM7 10H9V12H7V10ZM7 6H9V8H7V6ZM15 14H17V16H15V14ZM15 10H17V12H15V10ZM15 6H17V8H15V6Z"></path></svg>
            </div>
            <h3 class="font-bold text-lg mb-2 group-hover:text-primary transition-colors">Tipos de Eventos</h3>
            <p class="text-muted-foreground text-sm">Configure as naturezas de eventos (Colisão, Roubo, etc) e seus checklists obrigatórios.</p>
        </a>

         <!-- Workflow (Placeholder) -->
         <div class="block p-6 bg-card/50 border border-border/50 rounded-xl opacity-60 cursor-not-allowed">
            <div class="w-12 h-12 bg-muted rounded-lg flex items-center justify-center text-muted-foreground mb-4">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6"><path d="M13.0001 21V23H11.0001V21H4.00008C3.44779 21 3.00008 20.5523 3.00008 20V4C3.00008 3.44772 3.44779 3 4.00008 3H11.0001V1H13.0001V3H20.0001C20.5524 3 21.0001 3.44772 21.0001 4V20C21.0001 20.5523 20.5524 21 20.0001 21H13.0001ZM14.0001 19H19.0001V5H14.0001V19ZM5.00008 5V19H12.0001V5H5.00008Z"></path></svg>
            </div>
            <h3 class="font-bold text-lg mb-2">Workflow (Em Breve)</h3>
            <p class="text-muted-foreground text-sm">Personalize as etapas do processo de regulação de sinistros.</p>
        </div>
      </div>
    </div>
  `
})
export class SettingsDashboardComponent { }
