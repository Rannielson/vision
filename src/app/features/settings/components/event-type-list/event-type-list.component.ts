import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { remixAddLine, remixEditLine, remixDeleteBinLine, remixListCheck2 } from '@ng-icons/remixicon';
import { EventType } from '../../models/event-type.model';
import { EventTypeService } from '../../services/event-type.service';

@Component({
  selector: 'app-event-type-list',
  standalone: true,
  imports: [CommonModule, RouterModule, NgIconComponent],
  providers: [provideIcons({ remixAddLine, remixEditLine, remixDeleteBinLine, remixListCheck2 })],
  template: `
    <div class="p-6 space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-bold tracking-tight">Tipos de Eventos</h2>
          <p class="text-muted-foreground">Gerencie as naturezas de eventos e seus checklists.</p>
        </div>
        <a routerLink="new" class="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors font-medium">
          <ng-icon name="remixAddLine"></ng-icon>
          Novo Tipo
        </a>
      </div>

      <!-- List -->
      <div class="space-y-4">
        @if (isLoading()) {
            <div class="flex items-center justify-center py-12 text-muted-foreground">
                <div class="animate-spin mr-2 h-5 w-5 border-2 border-primary border-t-transparent rounded-full"></div>
                Carregando...
            </div>
        } @else if (eventTypes().length === 0) {
            <div class="text-center py-12 bg-card border border-border rounded-xl">
                <ng-icon name="remixListCheck2" size="40" class="text-muted-foreground/50 mb-3 block mx-auto"></ng-icon>
                <h3 class="font-semibold text-lg">Nenhum tipo de evento encontrado</h3>
                <p class="text-muted-foreground">Crie o primeiro tipo de evento para começar.</p>
            </div>
        } @else {
            <div class="grid grid-cols-1 gap-4">
                @for (type of eventTypes(); track type.id) {
                    <div class="bg-card border border-border rounded-xl p-5 flex items-center justify-between hover:border-primary/50 transition-colors group">
                        <div class="flex flex-col">
                            <h3 class="font-semibold text-lg flex items-center gap-2">
                                {{ type.name }}
                            </h3>
                            <div class="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                <span>SLA: <strong class="text-foreground">{{ type.slaDays }} dias</strong></span>
                                <span>Checklist: <strong class="text-foreground">{{ type.checklist.length }} itens</strong></span>
                            </div>
                        </div>
                        
                        <div class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <a [routerLink]="[type.id]" class="p-2 hover:bg-secondary rounded-lg text-muted-foreground hover:text-foreground transition-colors" title="Editar">
                                <ng-icon name="remixEditLine" size="20"></ng-icon>
                            </a>
                            <button (click)="deleteType(type)" class="p-2 hover:bg-red-500/10 rounded-lg text-muted-foreground hover:text-red-600 transition-colors" title="Excluir">
                                <ng-icon name="remixDeleteBinLine" size="20"></ng-icon>
                            </button>
                        </div>
                    </div>
                }
            </div>
        }
      </div>
    </div>
  `
})
export class EventTypeListComponent implements OnInit {
  eventTypes = signal<EventType[]>([]);
  isLoading = signal(true);

  constructor(private eventTypeService: EventTypeService) {}

  ngOnInit() {
    this.loadEventTypes();
  }

  loadEventTypes() {
    this.isLoading.set(true);
    this.eventTypeService.getEventTypes().subscribe({
      next: (data) => {
        this.eventTypes.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error loading event types', err);
        this.isLoading.set(false);
      }
    });
  }

  deleteType(type: EventType) {
    if (confirm(`Tem certeza que deseja excluir "${type.name}"?`)) {
      this.eventTypeService.deleteEventType(type.id!).subscribe(() => {
        this.loadEventTypes();
      });
    }
  }
}
