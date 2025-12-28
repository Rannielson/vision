import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-transactions-list',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="overflow-x-auto">
        <table class="w-full text-left text-sm text-gray-500">
            <thead class="text-xs text-gray-400 uppercase bg-gray-50/50">
                <tr>
                    <th class="px-4 py-3 font-medium">Transaction Name</th>
                    <th class="px-4 py-3 font-medium">Account</th>
                    <th class="px-4 py-3 font-medium">Date & Time</th>
                    <th class="px-4 py-3 font-medium text-right">Amount</th>
                    <th class="px-4 py-3 font-medium text-right">Status</th>
                </tr>
            </thead>
            <tbody>
                @for (tx of transactions(); track tx.id) {
                    <tr class="bg-white border-b border-gray-50 hover:bg-gray-50 transition-colors last:border-0">
                        <!-- Name & Category -->
                        <td class="px-4 py-4 whitespace-nowrap">
                            <div class="font-bold text-gray-900">{{tx.name}}</div>
                            <div class="text-xs text-gray-400">{{tx.category}}</div>
                        </td>
                        
                        <!-- Account -->
                        <td class="px-4 py-4">
                            <div class="flex items-center gap-2">
                                <span class="w-6 h-4 bg-gray-200 rounded flex items-center justify-center text-[8px] font-bold text-gray-600">VISA</span>
                                <span class="text-gray-700 font-medium text-xs">{{tx.card}}</span>
                            </div>
                        </td>

                        <!-- Date -->
                        <td class="px-4 py-4 whitespace-nowrap">
                            <div class="text-gray-900">{{tx.date}}</div>
                            <div class="text-xs text-gray-400">{{tx.time}}</div>
                        </td>

                        <!-- Amount -->
                        <td class="px-4 py-4 text-right whitespace-nowrap font-bold" 
                            [ngClass]="{'text-green-600': tx.amount > 0, 'text-red-500': tx.amount < 0}">
                            {{ tx.amount > 0 ? '+' : ''}}{{tx.amount | currency}}
                        </td>

                        <!-- Status -->
                         <td class="px-4 py-4 text-right whitespace-nowrap">
                            <span class="px-2 py-1 rounded-full text-xs font-medium" 
                            [ngClass]="{
                                'bg-green-100 text-green-700': tx.status === 'Completed',
                                'bg-yellow-100 text-yellow-700': tx.status === 'Pending'
                            }">
                                {{tx.status}}
                            </span>
                        </td>
                    </tr>
                }
            </tbody>
        </table>
    </div>
  `
})
export class TransactionsListComponent {
    transactions = signal([
        { id: 1, name: 'Dividend Payout', category: 'Investments', card: 'Platinum Plus', date: '2024-09-25', time: '10:00', amount: 200.00, status: 'Completed' },
        { id: 2, name: 'Grocery Shopping', category: 'Food & Dining', card: 'Platinum Plus', date: '2024-09-24', time: '14:30', amount: -154.20, status: 'Completed' },
        { id: 3, name: 'Freelance Payment', category: 'Income', card: 'Freedom Unlimited', date: '2024-09-23', time: '16:00', amount: 850.00, status: 'Completed' },
        { id: 4, name: 'Electricity Bill', category: 'Utilities', card: 'Freedom Unlimited', date: '2024-09-22', time: '09:15', amount: -120.75, status: 'Completed' },
        { id: 5, name: 'Netflix', category: 'Entertainment', card: 'Platinum Plus', date: '2024-09-18', time: '08:00', amount: -12.99, status: 'Pending' },
    ]);
}
