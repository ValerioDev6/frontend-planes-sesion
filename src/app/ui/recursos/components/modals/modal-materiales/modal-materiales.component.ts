import { CommonModule } from '@angular/common';
import { Component, Inject, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { AddMaterialesUseCase, GetMaterialesByIdUseCase, UpdateMaterialesUseCase } from '../../../../../core/aplication/use-cases/materiales';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { MaterialesEntity } from '../../../../../core/domain/entities/recursos/materiales.entity';


const MATERIAL_MODULES = [
  MatDialogModule,
  MatInputModule,
  MatFormFieldModule,
  MatSelectModule,
  MatSlideToggleModule,
  MatButtonModule,
  MatIconModule,
  MatProgressSpinnerModule,
];

@Component({
  selector: 'app-modal-materiales',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-materiales.component.html',
  styleUrl: './modal-materiales.component.scss'
})
export class ModalMaterialesComponent implements OnInit {

  isLoading: boolean = false;

  private addMaterialesUseCase = inject(AddMaterialesUseCase);
  private updateMaterialesUseCase = inject(UpdateMaterialesUseCase);
  private getMaterialesByIdUseCase = inject(GetMaterialesByIdUseCase);

  operation: string = 'Agregar';
  MaterialesForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalMaterialesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.MaterialesForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    });
  }
  get nombreControl() { return this.MaterialesForm.get('nombre'); }

  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadMaterialesData();
    }
  }



  loadMaterialesData(): void {
      this.getMaterialesByIdUseCase.execute(this.id!).subscribe({
        next: (materiales: MaterialesEntity) =>{
          this.MaterialesForm.patchValue(materiales)
          this.isLoading = false;

        },
        error: (error) => {
          console.error('Error al cargar los datos del usuario', error);
          this.isLoading = false;

        }
      })
    }

  saveMateriales(): void {
    if (this.MaterialesForm.valid) {
      const MaterialesData: MaterialesEntity = {
        id: this.id || '',
        ...this.MaterialesForm.value,
      };

      if (this.id) {
        if (this.MaterialesForm.dirty) {
          this.updateMaterialesUseCase.execute(MaterialesData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Materiales actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Materiales',
                'error'
              );
            },
          });
        } else {
          this.notificationService.showToast(
            'No hay cambios para actualizar',
            'error'
          );
        }
      } else {
        this.addMaterialesUseCase.execute(MaterialesData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Materiales agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Materiales', error);
            // mensaje de error al usuario
          },
        });
      }
    }
  }
  cancelar() {
    this.dialogRef.close(false);
  }
}
