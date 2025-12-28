import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-finance-dashboard',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="p-6">
      <h2 class="text-2xl font-bold mb-4">Financeiro</h2>
      <p class="text-muted-foreground">Módulo financeiro (Contas a Pagar/Receber) será implementado aqui.</p>
    </div>
  `
})
export class FinanceDashboardComponent { }
