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
import { AddActividadesUseCase, GetActividadesByIdUseCase, UpdateActividadesUseCase } from '../../../../core/aplication/use-cases/actividades';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { ActividadesEntity } from '../../../../core/domain/entities/plan-sesion/actividades.entity';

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
  selector: 'app-modal-actividades',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, MATERIAL_MODULES],
  templateUrl: './modal-actividades.component.html',
  styleUrl: './modal-actividades.component.scss'
})
export class ModalActividadesComponent implements OnInit {

  isLoading: boolean = false;

  private addActividadesUseCase = inject(AddActividadesUseCase);
  private updateActividadesUseCase = inject(UpdateActividadesUseCase);
  private getActividadesByIdUseCase = inject(GetActividadesByIdUseCase);

  operation: string = 'Agregar';
  ActividadesForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalActividadesComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.ActividadesForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    });
  }
  get nombreControl() { return this.ActividadesForm.get('nombre'); }

  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadActividadesData();
    }
  }



  loadActividadesData(): void {
      this.getActividadesByIdUseCase.execute(this.id!).subscribe({
        next: (Actividades: ActividadesEntity) =>{
          this.ActividadesForm.patchValue(Actividades)
          this.isLoading = false;

        },
        error: (error) => {
          console.error('Error al cargar los datos del usuario', error);
          this.isLoading = false;

        }
      })
    }

  saveActividades(): void {
    if (this.ActividadesForm.valid) {
      const ActividadesData: ActividadesEntity = {
        id: this.id || '',
        ...this.ActividadesForm.value,
      };

      if (this.id) {
        if (this.ActividadesForm.dirty) {
          this.updateActividadesUseCase.execute(ActividadesData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Actividades actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Actividades',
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
        this.addActividadesUseCase.execute(ActividadesData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Actividades agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Actividades', error);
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
