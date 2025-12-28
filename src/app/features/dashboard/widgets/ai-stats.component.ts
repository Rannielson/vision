import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, TrendingUp, TrendingDown, Wallet } from 'lucide-angular';

@Component({
    selector: 'app-ai-stats',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 h-full">
      
      <!-- Income -->
      <div class="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
         <div class="flex items-center gap-2 mb-2">
            <div class="p-2 bg-green-50 text-green-600 rounded-xl">
                <lucide-icon name="trending-up" [size]="18"></lucide-icon>
            </div>
            <span class="text-sm text-gray-500 font-medium">Income</span>
         </div>
         <div>
            <span class="text-2xl font-bold text-gray-900">$14,480.24</span>
         </div>
      </div>

       <!-- Expense -->
      <div class="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
         <div class="flex items-center gap-2 mb-2">
            <div class="p-2 bg-red-50 text-red-600 rounded-xl">
                <lucide-icon name="trending-down" [size]="18"></lucide-icon>
            </div>
            <span class="text-sm text-gray-500 font-medium">Expense</span>
         </div>
         <div>
            <span class="text-2xl font-bold text-gray-900">$14,480.24</span>
         </div>
      </div>

       <!-- Savings -->
      <div class="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm flex flex-col justify-between">
         <div class="flex items-center gap-2 mb-2">
            <div class="p-2 bg-blue-50 text-blue-600 rounded-xl">
                <lucide-icon name="wallet" [size]="18"></lucide-icon>
            </div>
            <span class="text-sm text-gray-500 font-medium">Savings</span>
         </div>
         <div>
            <span class="text-2xl font-bold text-gray-900">$14,480.24</span>
         </div>
      </div>

    </div>
  `
})
export class AiStatsComponent {
    // Example of signal input if we were passing data
    // data = input.required<any>();
}
