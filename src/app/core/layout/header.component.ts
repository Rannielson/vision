import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { remixSearchLine, remixSettingsLine, remixNotification3Line, remixCommandFill } from '@ng-icons/remixicon';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, NgIconComponent],
  providers: [provideIcons({ remixSearchLine, remixSettingsLine, remixNotification3Line, remixCommandFill })],
  template: `
    <header class="h-20 flex items-center justify-between px-8 bg-background/50 backdrop-blur-sm z-10 sticky top-0">
      <!-- Page Title -->
      <div>
        <h1 class="text-xl font-bold text-foreground">Home</h1>
        <p class="text-sm text-muted-foreground">"Track finances easily with AI insights and recommendations."</p>
      </div>

      <!-- Right Actions -->
      <div class="flex items-center gap-4">
        
        <!-- Search Bar -->
        <div class="hidden md:flex items-center bg-card px-4 py-2.5 rounded-lg border border-border w-80 shadow-sm focus-within:ring-2 focus-within:ring-ring transition-all">
            <ng-icon name="riSearchLine" size="18" class="text-muted-foreground mr-3"></ng-icon>
            <input type="text" placeholder="Search anything" class="bg-transparent border-none outline-none text-sm w-full placeholder-muted-foreground text-foreground">
            <div class="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded border border-border">
                <ng-icon name="riCommandFill" size="10"></ng-icon>
                <span>F</span>
            </div>
        </div>

        <!-- Icons -->
        <button class="p-2.5 bg-card rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-input transition-all relative shadow-sm">
            <ng-icon name="riSettingsLine" size="20"></ng-icon>
        </button>

        <button class="p-2.5 bg-card rounded-full border border-border text-muted-foreground hover:text-foreground hover:border-input transition-all relative shadow-sm">
            <ng-icon name="riNotification3Line" size="20"></ng-icon>
            <span class="absolute top-2 right-2.5 w-2 h-2 bg-destructive rounded-full border-2 border-card"></span>
        </button>

        <!-- Avatar (Mobile Only maybe) -->
         <img src="https://ui-avatars.com/api/?name=Jenny+Wilson&background=D97757&color=fff" alt="User" class="w-10 h-10 rounded-full md:hidden">

      </div>
    </header>
  `
})
export class HeaderComponent { }
