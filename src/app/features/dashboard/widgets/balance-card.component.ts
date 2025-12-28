import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Plus, Send, Eye, EyeOff } from 'lucide-angular';

@Component({
    selector: 'app-balance-card',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <div class="bg-gradient-to-br from-fynix-neon to-[#a3e635] rounded-3xl p-6 text-fynix-dark shadow-xl shadow-fynix-neon/20 relative overflow-hidden h-full flex flex-col justify-between">
      
      <!-- Decorational Shapes -->
      <div class="absolute -right-10 -top-10 w-40 h-40 bg-white opacity-20 rounded-full blur-2xl"></div>
      <div class="absolute -left-10 bottom-0 w-32 h-32 bg-white opacity-20 rounded-full blur-xl"></div>

      <div class="relative z-10">
        <div class="flex justify-between items-start mb-4">
            <div>
                <h3 class="font-semibold text-fynix-dark/80 text-sm mb-1">Total Balance</h3>
                <div class="flex items-center gap-2">
                    <span class="text-4xl font-bold tracking-tight">
                        @if (isVisible()) {
                            $20,670
                        } @else {
                            •••••••
                        }
                    </span>
                    <span class="text-sm font-semibold opacity-60 mt-2">USD</span>
                    <button (click)="toggleVisibility()" class="ml-2 p-1 hover:bg-black/5 rounded-full transition-colors">
                        <lucide-icon [name]="isVisible() ? 'eye' : 'eye-off'" [size]="16"></lucide-icon>
                    </button>
                </div>
            </div>
            <button class="bg-white/30 backdrop-blur-md p-2 rounded-full hover:bg-white/40 transition-colors">
                <lucide-icon name="plus" [size]="20"></lucide-icon>
            </button>
        </div>
      </div>

      <div class="relative z-10 flex gap-3 mt-4">
        <button class="flex-1 bg-white text-fynix-dark py-3 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-fynix-bg transition-colors shadow-sm">
            Deposit <lucide-icon name="plus" [size]="16"></lucide-icon>
        </button>
        <button class="flex-1 bg-fynix-dark text-white py-3 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-opacity-90 transition-colors shadow-lg shadow-fynix-dark/20">
            Send <lucide-icon name="send" [size]="16"></lucide-icon>
        </button>
      </div>

    </div>
  `
})
export class BalanceCardComponent {
    isVisible = signal(true);

    toggleVisibility() {
        this.isVisible.update(v => !v);
    }
}
