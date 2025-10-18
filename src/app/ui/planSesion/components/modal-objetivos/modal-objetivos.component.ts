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
import { AddObjetivosUseCase, GetObjetivosByIdUseCase, UpdateObjetivosUseCase } from '../../../../core/aplication/use-cases/objetivos';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { ObjetivosEntity } from '../../../../core/domain/entities/plan-sesion/objetivos.entity';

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
  selector: 'app-modal-objetivos',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-objetivos.component.html',
  styleUrl: './modal-objetivos.component.scss'
})
export class ModalObjetivosComponent implements OnInit{

  isLoading: boolean = false;

  private addObjetivosUseCase = inject(AddObjetivosUseCase);
  private updateObjetivosUseCase = inject(UpdateObjetivosUseCase);
  private getObjetivosByIdUseCase = inject(GetObjetivosByIdUseCase);

  operation: string = 'Agregar';
  ObjetivosForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalObjetivosComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.ObjetivosForm = this.fb.group({
      descripcion: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    });
  }
  get descripcionControl() { return this.ObjetivosForm.get('descripcion'); }

  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadObjetivosData();
    }
  }



  loadObjetivosData(): void {
      this.getObjetivosByIdUseCase.execute(this.id!).subscribe({
        next: (Objetivos: ObjetivosEntity) =>{
          this.ObjetivosForm.patchValue(Objetivos)
          this.isLoading = false;

        },
        error: (error) => {
          console.error('Error al cargar los datos del usuario', error);
          this.isLoading = false;

        }
      })
    }

  saveObjetivos(): void {
    if (this.ObjetivosForm.valid) {
      const ObjetivosData: ObjetivosEntity = {
        id: this.id || '',
        ...this.ObjetivosForm.value,
      };

      if (this.id) {
        if (this.ObjetivosForm.dirty) {
          this.updateObjetivosUseCase.execute(ObjetivosData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Objetivos actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Objetivos',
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
        this.addObjetivosUseCase.execute(ObjetivosData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Objetivos agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Objetivos', error);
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
