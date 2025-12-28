import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './sidebar.component';
import { HeaderComponent } from './header.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent, HeaderComponent],
  template: `
    <div class="flex min-h-screen bg-background text-foreground font-sans">
      <app-sidebar></app-sidebar>
      <main class="ml-64 flex-1 flex flex-col transition-all duration-300">
        <app-header></app-header>
        <div class="p-8 pt-2">
            <!-- Asymmetric Grid Container for Widgets -->
            <router-outlet></router-outlet>
        </div>
      </main>
    </div>
  `
})
export class DashboardLayoutComponent { }
