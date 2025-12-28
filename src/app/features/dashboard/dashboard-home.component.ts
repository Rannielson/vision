import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule, Plus, SlidersHorizontal } from 'lucide-angular';
import { BalanceCardComponent } from './widgets/balance-card.component';
import { AiStatsComponent } from './widgets/ai-stats.component';
import { ScoreCardComponent } from './widgets/score-card.component';
import { CashflowChartComponent } from './widgets/cashflow-chart.component';
import { TransactionsListComponent } from './widgets/transactions-list.component';
import { AiAssistantComponent } from './widgets/ai-assistant.component';
import { ExchangeCardComponent } from './widgets/exchange-card.component';

@Component({
    selector: 'app-dashboard-home',
    standalone: true,
    imports: [
        CommonModule,
        LucideAngularModule,
        BalanceCardComponent,
        AiStatsComponent,
        ScoreCardComponent,
        CashflowChartComponent,
        TransactionsListComponent,
        AiAssistantComponent,
        ExchangeCardComponent
    ],
    template: `
    <div class="grid grid-cols-12 gap-6 pb-20">
      
      <!-- Row 1: Left (Balance + Stats) -->
      <div class="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <!-- Balance Card -->
              <div class="h-64">
                <app-balance-card></app-balance-card>
              </div>
              
              <!-- Stats -->
              <div class="h-64">
                  <div class="flex items-center justify-between mb-2">
                    <h3 class="font-bold text-gray-800">AI Enhancements</h3>
                    <button class="text-xs flex items-center gap-1 text-gray-500 hover:text-fynix-dark">
                        <lucide-icon name="plus" [size]="14"></lucide-icon> Add Enhancements
                    </button>
                  </div>
                  <app-ai-stats></app-ai-stats>
              </div>
          </div>
          
          <!-- Cashflow -->
           <div class="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm h-80">
                <h3 class="font-bold text-gray-800 mb-4">Cashflow</h3>
                <app-cashflow-chart></app-cashflow-chart>
           </div>

            <!-- Transactions -->
           <div class="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm h-auto">
                <div class="flex items-center justify-between mb-4">
                    <h3 class="font-bold text-gray-800">Recent Transactions</h3>
                    <div class="flex gap-2">
                         <button class="text-xs font-semibold text-gray-500 hover:text-gray-900">This Month</button>
                         <lucide-icon name="sliders-horizontal" [size]="14" class="text-gray-400"></lucide-icon>
                    </div>
                </div>
                <app-transactions-list></app-transactions-list>
           </div>
      </div>

      <!-- Row 1: Right Column -->
      <div class="col-span-12 lg:col-span-4 flex flex-col gap-6">
          
          <!-- Score Card -->
           <div class="h-40">
                <app-score-card></app-score-card>
           </div>

           <!-- AI Assistant -->
           <div class="flex-1 min-h-[350px]">
                <app-ai-assistant></app-ai-assistant>
           </div>

           <!-- Exchange -->
           <div class="h-72">
                <app-exchange-card></app-exchange-card>
           </div>

      </div>
    </div>
  `
})
export class DashboardHomeComponent { }
