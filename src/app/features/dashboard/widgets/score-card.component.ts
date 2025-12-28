import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, MoreHorizontal } from 'lucide-angular';

@Component({
    selector: 'app-score-card',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <div class="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm h-full flex flex-col justify-between">
      <div class="flex justify-between items-center">
        <h3 class="font-bold text-gray-800 text-sm">Finance Score</h3>
        <lucide-icon name="more-horizontal" [size]="18" class="text-gray-400"></lucide-icon>
      </div>
      
      <div class="flex items-end justify-between mt-2">
            <div>
                <span class="text-xs text-gray-500 block mb-1">Finance Quality</span>
                <div class="text-2xl font-bold text-gray-900">Excellent</div>
            </div>
            <div class="flex flex-col items-end">
                <div class="text-3xl font-bold text-green-500">92%</div>
            </div>
      </div>

      <div class="mt-4 h-3 w-full bg-gray-100 rounded-full overflow-hidden">
        <div class="h-full bg-fynix-dark w-[92%] rounded-full shadow-lg shadow-fynix-dark/30"></div>
      </div>
       <div class="flex justify-between mt-2 text-xs text-gray-400">
            <span>Poor</span>
            <span>Excellent</span>
       </div>
    </div>
  `
})
export class ScoreCardComponent { }
