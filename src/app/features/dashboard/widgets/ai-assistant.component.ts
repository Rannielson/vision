import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Send, Paperclip, Mic } from 'lucide-angular';

@Component({
    selector: 'app-ai-assistant',
    standalone: true,
    imports: [CommonModule, LucideAngularModule],
    template: `
    <div class="h-full flex flex-col justify-between relative overflow-hidden rounded-3xl bg-white border border-gray-100 p-6">
        <!-- Abstract Background -->
        <div class="absolute inset-0 bg-gradient-to-b from-white to-gray-50/50 pointer-events-none"></div>

        <!-- Bot Avatar/State -->
        <div class="relative z-10 flex flex-col items-center justify-center flex-1 mt-4">
             <div class="w-20 h-20 bg-gradient-to-tr from-[#BEF264] to-[#10B981] rounded-full blur-sm mb-6 animate-pulse"></div>
             <h3 class="font-bold text-gray-800 text-lg mb-2">What Can I help with?</h3>
             <div class="flex gap-2 justify-center flex-wrap max-w-xs">
                <button class="text-xs px-3 py-1 bg-white border border-gray-200 rounded-full text-gray-500 hover:border-fynix-neon transition-colors">Show cash flow</button>
                <button class="text-xs px-3 py-1 bg-white border border-gray-200 rounded-full text-gray-500 hover:border-fynix-neon transition-colors">Set savings goal</button>
             </div>
        </div>

        <!-- Input Area -->
        <div class="relative z-10 mt-6">
            <div class="bg-gray-50 border border-gray-200 focus-within:ring-2 focus-within:ring-fynix-neon rounded-2xl p-2 flex items-center transition-all">
                 <input type="text" placeholder="Ask financial advisor..." class="bg-transparent flex-1 px-3 py-2 text-sm outline-none text-gray-800 placeholder-gray-400">
                 
                 <div class="flex items-center gap-1">
                     <button class="p-2 text-gray-400 hover:text-gray-600"><lucide-icon name="mic" [size]="18"></lucide-icon></button>
                     <button class="p-2 text-gray-400 hover:text-gray-600"><lucide-icon name="paperclip" [size]="18"></lucide-icon></button>
                     <button class="bg-fynix-neon p-2.5 rounded-xl text-fynix-dark font-bold flex items-center gap-2 hover:bg-opacity-90 transition-colors shadow-sm">
                        <span class="text-xs hidden sm:inline">Send</span> <lucide-icon name="send" [size]="14"></lucide-icon>
                     </button>
                 </div>
            </div>
        </div>
    </div>
  `
})
export class AiAssistantComponent { }
