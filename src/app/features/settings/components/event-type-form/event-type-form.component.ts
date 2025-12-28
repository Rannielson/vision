import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormArray, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { remixSaveLine, remixArrowLeftLine, remixAddLine, remixDeleteBinLine, remixDraggable } from '@ng-icons/remixicon';
import { EventTypeService } from '../../services/event-type.service';
import { ChecklistItemType, EventType } from '../../models/event-type.model';

@Component({
  selector: 'app-event-type-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, NgIconComponent],
  providers: [provideIcons({ remixSaveLine, remixArrowLeftLine, remixAddLine, remixDeleteBinLine, remixDraggable })],
  template: `
    <div class="p-6 max-w-4xl mx-auto">
      <div class="flex items-center gap-4 mb-8">
        <a routerLink="/dashboard/settings/event-types" class="p-2 hover:bg-secondary rounded-xl transition-colors">
            <ng-icon name="remixArrowLeftLine" size="24"></ng-icon>
        </a>
        <div>
            <h2 class="text-2xl font-bold tracking-tight">{{ isEditing() ? 'Editar' : 'Novo' }} Tipo de Evento</h2>
            <p class="text-muted-foreground">Configure os prazos e o checklist obrigatório.</p>
        </div>
      </div>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-8">
        
        <!-- Basic Info -->
        <div class="bg-card border border-border rounded-xl p-6 shadow-sm space-y-6">
            <h3 class="font-semibold text-lg border-b border-border pb-4">Informações Básicas</h3>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div class="space-y-2">
                    <label class="text-sm font-medium">Nome do Evento</label>
                    <input formControlName="name" type="text" class="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="Ex: Colisão com Terceiro">
                </div>

                <div class="space-y-2">
                    <label class="text-sm font-medium">SLA (Dias)</label>
                    <input formControlName="slaDays" type="number" class="w-full px-4 py-2 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all" placeholder="Ex: 15">
                    <p class="text-xs text-muted-foreground">Prazo padrão para finalização deste tipo de evento.</p>
                </div>
            </div>
        </div>

        <!-- Checklist Builder -->
        <div class="bg-card border border-border rounded-xl p-6 shadow-sm space-y-6">
            <div class="flex items-center justify-between border-b border-border pb-4">
                <div>
                    <h3 class="font-semibold text-lg">Checklist</h3>
                    <p class="text-sm text-muted-foreground">Defina quais informações devem ser coletadas.</p>
                </div>
                <button type="button" (click)="addChecklistItem()" class="text-sm font-medium text-primary hover:bg-primary/10 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-2">
                    <ng-icon name="remixAddLine"></ng-icon>
                    Adicionar Item
                </button>
            </div>

            <div formArrayName="checklist" class="space-y-3">
                @for (item of checklistControls(); track item; let i = $index) {
                    <div [formGroupName]="i" class="flex gap-4 items-start p-4 bg-secondary/20 rounded-xl border border-border group animate-in slide-in-from-left-2 duration-300">
                        <div class="pt-3 text-muted-foreground cursor-move">
                            <ng-icon name="remixDraggable" size="18"></ng-icon>
                        </div>
                        
                        <div class="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4">
                            <!-- Label -->
                            <div class="md:col-span-6 space-y-1">
                                <label class="text-xs font-semibold text-muted-foreground uppercase">Título / Pergunta</label>
                                <input formControlName="label" type="text" class="w-full px-3 py-2 bg-background border border-input rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none" placeholder="Ex: Foto da CNH">
                            </div>

                            <!-- Type -->
                            <div class="md:col-span-4 space-y-1">
                                <label class="text-xs font-semibold text-muted-foreground uppercase">Tipo de Resposta</label>
                                <select formControlName="type" class="w-full px-3 py-2 bg-background border border-input rounded-lg text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none">
                                    <option [value]="ChecklistItemType.TEXT">Texto Curto</option>
                                    <option [value]="ChecklistItemType.CHECKBOX">Sim/Não</option>
                                    <option [value]="ChecklistItemType.FILE">Upload de Arquivo</option>
                                    <option [value]="ChecklistItemType.DATE">Data</option>
                                </select>
                            </div>

                            <!-- Options -->
                            <div class="md:col-span-2 space-y-1 flex flex-col items-center justify-center pt-6">
                                <label class="flex items-center gap-2 cursor-pointer select-none">
                                    <input formControlName="required" type="checkbox" class="w-4 h-4 rounded border-input text-primary focus:ring-primary">
                                    <span class="text-sm font-medium">Obrigatório</span>
                                </label>
                            </div>
                        </div>

                        <button type="button" (click)="removeChecklistItem(i)" class="pt-3 text-muted-foreground hover:text-red-500 transition-colors" title="Remover item">
                            <ng-icon name="remixDeleteBinLine" size="20"></ng-icon>
                        </button>
                    </div>
                }

                @if (checklistControls().length === 0) {
                    <div class="text-center py-8 text-muted-foreground italic bg-secondary/10 rounded-xl border border-dashed border-border">
                        Nenhum item no checklist ainda.
                    </div>
                }
            </div>
        </div>

        <!-- Actions -->
        <div class="flex justify-end gap-3 pt-4">
            <a routerLink="/dashboard/settings/event-types" class="px-6 py-2.5 rounded-xl border border-input bg-background hover:bg-secondary text-sm font-medium transition-colors"> Cancelar </a>
            
            <button type="submit" [disabled]="form.invalid || isSaving()" class="px-8 py-2.5 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-bold shadow-lg shadow-primary/25 disabled:opacity-50 disabled:pointer-events-none flex items-center gap-2 transition-all">
                <ng-icon name="remixSaveLine"></ng-icon>
                {{ isSaving() ? 'Salvando...' : 'Salvar Configurações' }}
            </button>
        </div>
      </form>
    </div>
  `
})
export class EventTypeFormComponent implements OnInit {
  form: FormGroup;
  isEditing = signal(false);
  isSaving = signal(false);
  eventTypeIds: string | null = null;
  ChecklistItemType = ChecklistItemType; // Expose enum to template

  constructor(
    private fb: FormBuilder,
    private eventTypeService: EventTypeService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      slaDays: [15, [Validators.required, Validators.min(1)]],
      checklist: this.fb.array([])
    });
  }

  get checklistArray(): FormArray {
    return this.form.get('checklist') as FormArray;
  }

  checklistControls() {
      return this.checklistArray.controls;
  }

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id && id !== 'new') {
      this.isEditing.set(true);
      this.eventTypeIds = id;
      this.loadEventType(id);
    }
  }

  loadEventType(id: string) {
    this.eventTypeService.getEventType(id).subscribe(eventType => {
      this.form.patchValue({
        name: eventType.name,
        slaDays: eventType.slaDays
      });
      
      // Clear existing items
      this.checklistArray.clear();

      // Sort by orderIndex
      const sortedChecklist = (eventType.checklist || []).sort((a, b) => a.orderIndex - b.orderIndex);

      sortedChecklist.forEach(item => {
        this.addChecklistItem(item);
      });
    });
  }

  addChecklistItem(item?: any) {
    const group = this.fb.group({
      label: [item ? item.label : '', Validators.required],
      type: [item ? item.type : ChecklistItemType.TEXT, Validators.required],
      required: [item ? item.required : true],
      orderIndex: [item ? item.orderIndex : this.checklistArray.length] // Auto increment order
    });
    this.checklistArray.push(group);
  }

  removeChecklistItem(index: number) {
    this.checklistArray.removeAt(index);
  }

  onSubmit() {
    if (this.form.valid) {
      this.isSaving.set(true);
      
      // Prepare data
      const formData = this.form.value;
      
      // Recalculate order index based on current array position
      formData.checklist = formData.checklist.map((item: any, index: number) => ({
          ...item,
          orderIndex: index
      }));

      const request$ = this.isEditing() 
        ? this.eventTypeService.updateEventType(this.eventTypeIds!, formData)
        : this.eventTypeService.createEventType(formData);

      request$.subscribe({
        next: () => {
          this.router.navigate(['/dashboard/settings/event-types']);
        },
        error: (err) => {
          console.error(err);
          this.isSaving.set(false);
          alert('Erro ao salvar. Tente novamente.');
        }
      });
    }
  }
}
