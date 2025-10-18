import { CommonModule } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { AddAyudaUseCase, GetAyudaByIdUseCase, UpdateAyudaUseCase } from '../../../../../core/aplication/use-cases/ayudas';
import { AyudaEntity } from '../../../../../core/domain/entities/ayuda.entity';
import { GetEstrategiasUseCase } from '../../../../../core/aplication/use-cases/estrategias';
import { GetMediosUseCase } from '../../../../../core/aplication/use-cases/medios';
import { GetMetodologiasUseCase } from '../../../../../core/aplication/use-cases/metodologias';
import { forkJoin } from 'rxjs';
const MATERIAL_MODULES = [
  MatDialogModule,
  MatInputModule,
  MatFormFieldModule,
  MatSelectModule,
  MatSlideToggleModule,
  MatButtonModule,
  MatIconModule,
  MatProgressSpinnerModule,
]
@Component({
  selector: 'app-modal-principal',
  standalone: true,
  imports: [MATERIAL_MODULES,ReactiveFormsModule,CommonModule],
  templateUrl: './modal-principal.component.html',
  styleUrl: './modal-principal.component.scss'
})
export class ModalPrincipalComponent {
  isLoading: boolean = false;


  private addAyudaUseCase = inject(AddAyudaUseCase);
  private updateAyudaUseCase = inject(UpdateAyudaUseCase);
  private getAyudaByIdUseCase = inject(GetAyudaByIdUseCase);


  private getEstrategias  = inject(GetEstrategiasUseCase);
  private getMedios  = inject(GetMediosUseCase);
  private getMetodologias  = inject(GetMetodologiasUseCase);


  estrategias: { id: string, nombre: string }[] = [];
  medios: { id: string, nombre: string }[] = [];
  metodologias: { id: string, nombre: string }[] = [];


  operation: string = 'Agregar';
  AyudaForm!: FormGroup;
  id: string | undefined;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalPrincipalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }


  private initForm(): void {
    this.AyudaForm = this.fb.group({
      id_estrategia: [ '',[Validators.required]],
      id_medios: ['', [Validators.required]],
      id_metodologia: ['', [Validators.required]]
    });
  }

 ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadAyudaData();
    }
  }

  loadData(): void {
    const estrategias$ = this.getEstrategias.execute();
    const medios$ = this.getMedios.execute();
    const metodologias$ = this.getMetodologias.execute();

    forkJoin([estrategias$, medios$, metodologias$]).subscribe({
      next: ([estrategias, medios, metodologias]) => {
        this.estrategias = estrategias;
        this.medios = medios;
        this.metodologias = metodologias;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos', error);
        this.notificationService.showToast('Error al cargar los datos', 'error');
        this.isLoading = false;
      }
    });
  }


  loadAyudaData(): void {
    this.getAyudaByIdUseCase.execute(this.id!).subscribe({
      next: (ayuda: AyudaEntity ) =>{
        this.AyudaForm.patchValue(ayuda);
        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error al cargar los datos de las ayudas', error);
        this.isLoading = false;

      }
    });
  }


  saveAyuda(): void {
    if (this.AyudaForm.valid) {
      const ayudaData: AyudaEntity = {
        id: this.id  || '',
        ...this.AyudaForm.value,
      };

      if (this.id) {
        if (this.AyudaForm.dirty) {
          this.updateAyudaUseCase.execute(ayudaData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Ayuda actualizado con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast('Error al actualizar el personal', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addAyudaUseCase.execute(ayudaData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Ayuda agregado con éxito', 'success')
          },
          error: (error) => {
            console.error('Error al agregar el ayuda', error);
            // mensaje de error al usuario
          }
        });
      }
    }
  }
  cancelar() {
    this.dialogRef.close(false);
  }
}
