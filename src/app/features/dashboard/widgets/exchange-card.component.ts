import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, ArrowRightLeft } from 'lucide-angular';

@Component({
    selector: 'app-exchange-card',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <div class="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm h-full flex flex-col justify-between">
      <div class="flex justify-between items-center mb-2">
         <h3 class="font-bold text-gray-800">Exchange</h3>
         <button class="text-xs border border-gray-200 rounded-lg px-2 py-1 text-gray-500 hover:bg-gray-50">Currencies</button>
      </div>

       <div class="text-xs text-center text-gray-400 font-medium my-2">1 USD = 0.77 GBP</div>

      <div class="flex items-center justify-between gap-2">
          <!-- From -->
          <div class="flex text-gray-900 font-bold items-center gap-2">
            <span class="text-lg">USD</span> 
            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
          
          <button class="p-2 bg-fynix-bg rounded-full text-fynix-neon hover:bg-fynix-dark transition-colors">
            <lucide-icon name="arrow-right-left" [size]="16" class="text-fynix-dark hover:text-white"></lucide-icon>
            </button>


          <!-- To -->
           <div class="flex text-gray-900 font-bold items-center gap-2">
            <span class="text-lg">GBP</span> 
            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
      </div>

      <div class="mt-4 text-center">
        <div class="text-2xl font-bold text-gray-900">$100.00</div>
        <div class="text-xs text-gray-400">Available: $1600.86</div>
      </div>

      <div class="grid grid-cols-3 gap-2 text-[10px] text-gray-500 mt-4 border-t border-dashed border-gray-200 pt-2">
        <div>
            <div>Tax (2%)</div>
            <div class="font-bold text-gray-900">$2.00</div>
        </div>
         <div>
            <div>Fee (1%)</div>
            <div class="font-bold text-gray-900">$1.00</div>
        </div>
         <div>
            <div>Total</div>
            <div class="font-bold text-gray-900">€90.7</div>
        </div>
      </div>
        
      <button class="w-full mt-4 py-3 bg-[#a3e635] text-fynix-dark font-bold rounded-2xl text-sm hover:bg-opacity-90 transition-colors shadow-lg shadow-[#a3e635]/20">
            Exchange
      </button>

    </div>
  `
})
export class ExchangeCardComponent { }
