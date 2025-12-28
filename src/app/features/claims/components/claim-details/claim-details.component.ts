import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-claim-details',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="p-6">
      <h2 class="text-2xl font-bold mb-4">Detalhes do Evento</h2>
      <p class="text-muted-foreground">Visualização detalhada do evento (FNOL, Vistoria, etc.) será aqui.</p>
    </div>
  `
})
export class ClaimDetailsComponent { }
