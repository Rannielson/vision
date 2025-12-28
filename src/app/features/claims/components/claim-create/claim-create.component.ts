import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { remixCalendarLine, remixTimeLine, remixMapPinLine, remixCarLine, remixUserLine, remixFileTextLine, remixAlertFill } from '@ng-icons/remixicon';
import { ClaimType, ClaimTypeLabels } from '../../models/claim-types.enum';

@Component({
    selector: 'app-claim-create',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, NgIconComponent],
    providers: [provideIcons({ remixCalendarLine, remixTimeLine, remixMapPinLine, remixCarLine, remixUserLine, remixFileTextLine, remixAlertFill })],
    template: `
    <div class="p-6 max-w-4xl mx-auto pb-20">
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-foreground mb-2">Abertura de Evento (FNOL)</h1>
        <p class="text-muted-foreground">Preencha os dados abaixo para registrar um novo sinistro.</p>
      </div>

      <form [formGroup]="form" (ngSubmit)="onSubmit()" class="space-y-8">
        
        <!-- SECTION 1: Event Type & Basic Info -->
        <div class="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 class="text-lg font-semibold flex items-center gap-2 mb-4">
            <ng-icon name="remixAlertFill" class="text-primary"></ng-icon>
            Dados do Evento
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <!-- Event Type -->
            <div class="col-span-2 md:col-span-1">
              <label class="block text-sm font-medium mb-1.5">Tipo de Evento</label>
              <select formControlName="type" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                <option value="">Selecione...</option>
                @for (type of claimTypes; track type) {
                  <option [value]="type">{{ claimTypeLabels[type] }}</option>
                }
              </select>
            </div>

            <!-- Date & Time -->
            <div>
              <label class="block text-sm font-medium mb-1.5">Data do Ocorrido</label>
              <div class="relative">
                <ng-icon name="remixCalendarLine" class="absolute left-3 top-3 text-muted-foreground"></ng-icon>
                <input type="date" formControlName="dateOfOccurrence" class="w-full bg-input/5 border border-input rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
              </div>
            </div>
            <div>
               <label class="block text-sm font-medium mb-1.5">Hora Aproximada</label>
               <div class="relative">
                <ng-icon name="remixTimeLine" class="absolute left-3 top-3 text-muted-foreground"></ng-icon>
                <input type="time" formControlName="timeOfOccurrence" class="w-full bg-input/5 border border-input rounded-lg pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
               </div>
            </div>
          </div>
        </div>

        <!-- SECTION 2: Vehicle -->
        <div class="bg-card border border-border rounded-xl p-6 shadow-sm" formGroupName="vehicle">
          <h3 class="text-lg font-semibold flex items-center gap-2 mb-4">
            <ng-icon name="remixCarLine" class="text-primary"></ng-icon>
            Veículo Envolvido
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label class="block text-sm font-medium mb-1.5">Placa</label>
              <input type="text" formControlName="plate" placeholder="ABC-1234" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all uppercase">
            </div>
            <div>
              <label class="block text-sm font-medium mb-1.5">Marca</label>
              <input type="text" formControlName="brand" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
            </div>
            <div>
              <label class="block text-sm font-medium mb-1.5">Modelo</label>
              <input type="text" formControlName="model" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
            </div>
            <div>
              <label class="block text-sm font-medium mb-1.5">Ano Modelo</label>
              <input type="number" formControlName="yearModel" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
            </div>
             <div>
              <label class="block text-sm font-medium mb-1.5">Cor</label>
              <input type="text" formControlName="color" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
            </div>
          </div>
        </div>

        <!-- SECTION 3: Driver (Condutor) -->
        <div class="bg-card border border-border rounded-xl p-6 shadow-sm" formGroupName="driver">
           <h3 class="text-lg font-semibold flex items-center gap-2 mb-4">
            <ng-icon name="remixUserLine" class="text-primary"></ng-icon>
            Condutor
          </h3>
          
           <div class="flex items-center gap-2 mb-4">
             <input type="checkbox" id="isInsured" formControlName="isInsured" class="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary">
             <label for="isInsured" class="text-sm">O condutor é o próprio segurado?</label>
           </div>

           <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div class="col-span-2 md:col-span-1">
                <label class="block text-sm font-medium mb-1.5">Nome Completo</label>
                <input type="text" formControlName="name" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
             </div>
             <div>
                <label class="block text-sm font-medium mb-1.5">CPF</label>
                <input type="text" formControlName="document" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
             </div>
             <div>
                <label class="block text-sm font-medium mb-1.5">CNH</label>
                <input type="text" formControlName="licenseNumber" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
             </div>
             <div>
                <label class="block text-sm font-medium mb-1.5">Telefone</label>
                <input type="text" formControlName="phone" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
             </div>
           </div>
        </div>

        <!-- SECTION 4: Narrative & BO -->
        <div class="bg-card border border-border rounded-xl p-6 shadow-sm">
           <h3 class="text-lg font-semibold flex items-center gap-2 mb-4">
            <ng-icon name="remixFileTextLine" class="text-primary"></ng-icon>
            Detalhes do Ocorrido
          </h3>

          <div class="space-y-6">
            <div>
              <label class="block text-sm font-medium mb-1.5">Narrativa dos Fatos</label>
              <textarea formControlName="description" rows="5" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none" placeholder="Descreva detalhadamente o que aconteceu..."></textarea>
            </div>

            <div class="flex items-center gap-2">
               <input type="checkbox" id="policeReportPresent" formControlName="policeReportPresent" class="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary">
               <label for="policeReportPresent" class="text-sm">Houvê Boletim de Ocorrência (B.O.)?</label>
            </div>
            
            @if (form.get('policeReportPresent')?.value) {
                <div class="animate-in fade-in slide-in-from-top-2">
                    <label class="block text-sm font-medium mb-1.5">Número do B.O.</label>
                    <input type="text" formControlName="policeReportNumber" class="w-full bg-input/5 border border-input rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-primary/20 transition-all">
                </div>
            }
          </div>
        </div>

        <!-- ACTIONS -->
        <div class="flex items-center justify-end gap-4 pt-4">
          <button type="button" class="px-6 py-2.5 rounded-lg border border-input font-medium hover:bg-accent transition-colors">Cancelar</button>
          <button type="submit" [disabled]="form.invalid || isSubmitting()" class="px-8 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm flex items-center gap-2">
            @if (isSubmitting()) { <span>⟳</span> }
            Registrar Evento
          </button>
        </div>

      </form>
    </div>
  `,
    changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClaimCreateComponent {
    form: FormGroup;
    isSubmitting = signal(false);
    claimTypes = Object.values(ClaimType);
    claimTypeLabels = ClaimTypeLabels;

    constructor(private fb: FormBuilder) {
        this.form = this.fb.group({
            policyId: ['POD-8829', Validators.required], // Mocked for now (from contexts usually)
            type: ['', Validators.required],
            dateOfOccurrence: ['', Validators.required],
            timeOfOccurrence: ['', Validators.required],

            vehicle: this.fb.group({
                plate: ['', Validators.required],
                brand: ['', Validators.required],
                model: ['', Validators.required],
                yearModel: ['', Validators.required],
                color: ['', Validators.required]
            }),

            driver: this.fb.group({
                isInsured: [false],
                name: ['', Validators.required],
                document: ['', Validators.required],
                licenseNumber: ['', Validators.required],
                phone: ['', Validators.required]
            }),

            description: ['', [Validators.required, Validators.minLength(20)]],
            policeReportPresent: [false],
            policeReportNumber: ['']
        });
    }

    onSubmit() {
        if (this.form.valid) {
            this.isSubmitting.set(true);
            console.log('Form Data:', this.form.value);

            // Simulate API call
            setTimeout(() => {
                this.isSubmitting.set(false);
                alert('Evento registrado com sucesso (simulado)!');
            }, 1500);
        } else {
            this.form.markAllAsTouched();
        }
    }
}
