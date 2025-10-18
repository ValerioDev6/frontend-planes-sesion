import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { DireccionZonalEntity } from '../../../../core/domain/entities/direccion-zonal.entity';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { AddDireccionZonalUseCase, GetDireccionByIdZonalUseCase, UpdateDireccionZonalUseCase } from '../../../../core/aplication/use-cases/direccion-zonal';

@Component({
  selector: 'app-modal-direccion-zonal',
  standalone: true,
  imports: [
    MatDialogModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatButtonModule,
    ReactiveFormsModule,
    CommonModule,
    MatIconModule
  ],
  templateUrl: './modal-direccion-zonal.component.html',
})
export class ModalDireccionZonalComponent implements OnInit {

  private addDirecionZonalUseCase = inject(AddDireccionZonalUseCase);
  private updateDireccionZonalUseCase = inject(UpdateDireccionZonalUseCase);
  private getDireccionZonalById = inject(GetDireccionByIdZonalUseCase);

  operation: string = 'Agregar';
  direccionZonalForm!: FormGroup;
  id:string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalDireccionZonalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.direccionZonalForm = this.fb.group({
      nombre: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    if (this.id) {
      this.loadDireccionZonalData();
    }
  }


  loadDireccionZonalData(): void {
    this.getDireccionZonalById.execute(this.id!).subscribe({
      next: (direccion: DireccionZonalEntity) =>{
        this.direccionZonalForm.patchValue(direccion)
      },
      error: (error) => {
        console.error('Error al cargar los datos del usuario', error);
      }
    })
  }
  saveDireccionZonal(): void {
    if (this.direccionZonalForm.valid) {
      const direccionData: DireccionZonalEntity = {
        id: this.id  || '',
        ...this.direccionZonalForm.value,

      };

      if (this.id) {
        if (this.direccionZonalForm.dirty) { // TODO: detectamos cambios
          this.updateDireccionZonalUseCase.execute(direccionData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Direccion actualizada con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar la direccion', error);
              this.notificationService.showToast('Error al actualizar el usuario', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addDirecionZonalUseCase.execute(direccionData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Direccion agregado con éxito', 'success')
          },
          error: (error) => {
            console.error('Error al agregar el usuario', error);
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
