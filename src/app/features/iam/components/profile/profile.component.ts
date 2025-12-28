import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-profile',
    standalone: true,
    imports: [CommonModule],
    template: `
    <div class="p-6">
      <h2 class="text-2xl font-bold mb-4">Meu Perfil & Acesso</h2>
      <p class="text-muted-foreground">Gestão de perfil e segurança será implementada aqui.</p>
    </div>
  `
})
export class ProfileComponent { }
