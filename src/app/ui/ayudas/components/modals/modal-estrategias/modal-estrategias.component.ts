import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { AddEstrategiasUseCase, GeyByIdEstrategiasUseCase, UpdateEstrategiasUseCase } from '../../../../../core/aplication/use-cases/estrategias';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { EstrategiasEntity } from '../../../../../core/domain/entities/ayudas/estrategias.entity';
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
  selector: 'app-modal-estrategias',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-estrategias.component.html',
  styleUrl: './modal-estrategias.component.scss'
})
export class ModalEstrategiasComponent implements OnInit {
  isLoading: boolean = false;

  private addEstrategiasUseCase = inject(AddEstrategiasUseCase);
  private updateEstrategiasUseCase = inject(UpdateEstrategiasUseCase);
  private getEstrategiasByIdUseCase = inject(GeyByIdEstrategiasUseCase);

  operation: string = 'Agregar';
  EstrategiasForm!: FormGroup;
  id: string | undefined;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalEstrategiasComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.EstrategiasForm = this.fb.group({
      nombre: ['', Validators.required],
    });
  }
  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadExtrategiasData();
    }
  }

  loadExtrategiasData(): void {
    this.getEstrategiasByIdUseCase.execute(this.id!).subscribe({
      next: (estrateggia: EstrategiasEntity) =>{
        this.EstrategiasForm.patchValue(estrateggia);
        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error al cargar los datos de la metodologia', error);
        this.isLoading = false;

      }
    });
  }


  saveEstrategias(): void {
    if (this.EstrategiasForm.valid) {
      const ExtrategiasData: EstrategiasEntity = {
        id: this.id  || '',
        ...this.EstrategiasForm.value,
      };

      if (this.id) {
        if (this.EstrategiasForm.dirty) { // TODO: detectamos cambios
          this.updateEstrategiasUseCase.execute(ExtrategiasData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Estrateggia actualizado con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar la Estrateggia', error);
              this.notificationService.showToast('Error al actualizar la Estrateggia', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addEstrategiasUseCase.execute(ExtrategiasData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Estrategia agregado con éxito', 'success')
          },
          error: (error) => {
            console.error('Error al agregar el personal', error);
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
