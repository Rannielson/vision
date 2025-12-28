import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-cashflow-chart',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="h-full flex flex-col">
        <div class="flex justify-between items-start mb-6">
            <div>
                 <h3 class="text-2xl font-bold text-gray-900">$562,000</h3>
                 <span class="text-xs text-gray-500">Total Balance</span>
            </div>
            <div class="flex gap-4 text-xs font-medium">
                <div class="flex items-center gap-1"><span class="w-2 h-2 rounded bg-fynix-dark"></span> Income</div>
                <div class="flex items-center gap-1"><span class="w-2 h-2 rounded bg-fynix-neon"></span> Expense</div>
            </div>
        </div>

        <!-- Chart Bars -->
        <div class="flex-1 flex items-end justify-between gap-2">
            @for (item of data(); track item.month) {
                <div class="flex flex-col items-center gap-2 group w-full">
                    <!-- Tooltip -->
                    <div class="opacity-0 group-hover:opacity-100 absolute -mt-16 bg-white shadow-xl p-2 rounded-lg text-xs pointer-events-none transition-opacity z-20 border border-gray-100">
                        <div class="font-bold">{{item.month}}</div>
                        <div class="text-fynix-dark">In: \${{item.income}}</div>
                        <div class="text-green-600">Ex: \${{item.expense}}</div>
                    </div>

                    <!-- Bars -->
                    <div class="flex gap-1 items-end h-40 w-full justify-center">
                        <div class="w-3 bg-fynix-dark rounded-t-lg transition-all hover:opacity-80" [style.height.%]="(item.income / 10000) * 100"></div>
                        <div class="w-3 bg-fynix-neon rounded-t-lg transition-all hover:opacity-80" [style.height.%]="(item.expense / 10000) * 100"></div>
                    </div>
                     <span class="text-xs text-gray-400">{{item.month}}</span>
                </div>
            }
        </div>
    </div>
  `
})
export class CashflowChartComponent {
    data = signal([
        { month: 'Jan', income: 4500, expense: 3200 },
        { month: 'Feb', income: 5200, expense: 3000 },
        { month: 'Mar', income: 4800, expense: 4100 },
        { month: 'Apr', income: 6100, expense: 3800 },
        { month: 'May', income: 5500, expense: 4200 },
        { month: 'Jun', income: 7200, expense: 5000 },
        { month: 'Jul', income: 6800, expense: 4600 },
        { month: 'Aug', income: 6200, expense: 3800 },
        { month: 'Sep', income: 7500, expense: 6000 },
        { month: 'Oct', income: 8100, expense: 5200 },
        { month: 'Nov', income: 7800, expense: 4800 },
        { month: 'Dec', income: 8500, expense: 5500 },
    ]);
}
