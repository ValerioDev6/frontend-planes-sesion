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
import { AddMediosUseCase, GetByIdMediosUseCase, UpdateMediosUseCase } from '../../../../../core/aplication/use-cases/medios';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { MediosEntity } from '../../../../../core/domain/entities/ayudas/medios.entity';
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
  selector: 'app-modal-medios',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-medios.component.html',
  styleUrl: './modal-medios.component.scss'
})
export class ModalMediosComponent implements OnInit{
  isLoading: boolean = false;


  private addMediosUseCase = inject(AddMediosUseCase);
  private updateMediosUseCase = inject(UpdateMediosUseCase);
  private getMediosByIdUseCase = inject(GetByIdMediosUseCase);

  operation: string = 'Agregar';
  MediosForm!: FormGroup;
  id: string | undefined;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalMediosComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.MediosForm = this.fb.group({
      nombre: ['', Validators.required],
    });
  }
  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loalMediosData();
    }
  }

  loalMediosData(): void {
    this.getMediosByIdUseCase.execute(this.id!).subscribe({
      next: (Medios:MediosEntity) =>{
        this.MediosForm.patchValue(Medios);
        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error al cargar los datos de los medios', error);
        this.isLoading = false;

      }
    });
  }


  saveMedios(): void {
    if (this.MediosForm.valid) {
      const MediosData: MediosEntity = {
        id: this.id  || '',
        ...this.MediosForm.value,
      };

      if (this.id) {
        if (this.MediosForm.dirty) { // TODO: detectamos cambios
          this.updateMediosUseCase.execute(MediosData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Medios actualizado con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar Medios', error);
              this.notificationService.showToast('Error al actualizar Medios', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addMediosUseCase.execute(MediosData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Medios agregado con éxito', 'success')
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
