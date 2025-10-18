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
import { AddEquipoUseCase, GetEquiposByIdUseCase, UpdateEquipoUseCase } from '../../../../../core/aplication/use-cases/equipos';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { EquiposEntity } from '../../../../../core/domain/entities/recursos/equipos.entity';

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
  selector: 'app-modal-equipos',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-equipos.component.html',
  styleUrl: './modal-equipos.component.scss'
})
export class ModalEquiposComponent implements OnInit {


  isLoading: boolean = false;

  private addEquiposUseCase = inject(AddEquipoUseCase);
  private updateEquiposUseCase = inject(UpdateEquipoUseCase);
  private getEquiposByIdUseCase = inject(GetEquiposByIdUseCase);

  operation: string = 'Agregar';
  EquiposForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalEquiposComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.EquiposForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    });
  }
  get nombreControl() { return this.EquiposForm.get('nombre'); }

  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadEquiposData();
    }
  }



  loadEquiposData(): void {
      this.getEquiposByIdUseCase.execute(this.id!).subscribe({
        next: (Equipos: EquiposEntity) =>{
          this.EquiposForm.patchValue(Equipos)
          this.isLoading = false;

        },
        error: (error) => {
          console.error('Error al cargar los datos del usuario', error);
          this.isLoading = false;

        }
      })
    }

  saveEquipos(): void {
    if (this.EquiposForm.valid) {
      const EquiposData: EquiposEntity = {
        id: this.id || '',
        ...this.EquiposForm.value,
      };

      if (this.id) {
        if (this.EquiposForm.dirty) {
          this.updateEquiposUseCase.execute(EquiposData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Equipos actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Equipos',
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
        this.addEquiposUseCase.execute(EquiposData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Equipos agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Equipos', error);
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
