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
import { AddMetodologiaUseCase, GetMetodologiaByIdUseCase, UpdateMetodologiaUseCase } from '../../../../../core/aplication/use-cases/metodologias';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { MetodologiasEntity } from '../../../../../core/domain/entities/ayudas/metodologias.entity';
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
  selector: 'app-modal-metodologias',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-metodologias.component.html',
  styleUrl: './modal-metodologias.component.scss'
})
export class ModalMetodologiasComponent implements OnInit {
  isLoading: boolean = false;

  private addMetodologiaUseCase = inject(AddMetodologiaUseCase);
  private updateMetodologiaUseCase = inject(UpdateMetodologiaUseCase);
  private getMetodologiaByIdUseCase = inject(GetMetodologiaByIdUseCase);

  operation: string = 'Agregar';
  MetodologiaForm!: FormGroup;
  id: string | undefined;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalMetodologiasComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.MetodologiaForm = this.fb.group({
      nombre: ['', Validators.required],
    });
  }
  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadMetodologiaData();
    }
  }

  loadMetodologiaData(): void {
    this.getMetodologiaByIdUseCase.execute(this.id!).subscribe({
      next: (metodologia: MetodologiasEntity) =>{
        this.MetodologiaForm.patchValue(metodologia);
        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error al cargar los datos de la metodologia', error);
        this.isLoading = false;

      }
    });
  }


  saveMetodologisa(): void {
    if (this.MetodologiaForm.valid) {
      const metodologiaData: MetodologiasEntity = {
        id: this.id  || '',
        ...this.MetodologiaForm.value,
      };

      if (this.id) {
        if (this.MetodologiaForm.dirty) { // TODO: detectamos cambios
          this.updateMetodologiaUseCase.execute(metodologiaData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Metodologia actualizado con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar la Metodologia', error);
              this.notificationService.showToast('Error al actualizar la Metodologia', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addMetodologiaUseCase.execute(metodologiaData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Metodologia agregado con éxito', 'success')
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
