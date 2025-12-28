import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-claims-list',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="p-6">
      <h2 class="text-2xl font-bold mb-4">Gestão de Eventos</h2>
      <p class="text-muted-foreground">Listagem de eventos (Claims) será implementada aqui.</p>
    </div>
  `
})
export class ClaimsListComponent { }
