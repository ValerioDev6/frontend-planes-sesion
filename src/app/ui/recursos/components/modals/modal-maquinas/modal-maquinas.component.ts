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
import { AddMaquinaUseCase, GetMaquinaByIdUseCase, UpdateMaquinaUseCase } from '../../../../../core/aplication/use-cases/maquinas';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { MaquinasEntity } from '../../../../../core/domain/entities/recursos/maquinas.entity';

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
  selector: 'app-modal-maquinas',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-maquinas.component.html',
  styleUrl: './modal-maquinas.component.scss'
})
export class ModalMaquinasComponent implements OnInit {


  isLoading: boolean = false;

  private addMaquinasUseCase = inject(AddMaquinaUseCase);
  private updateMaquinasUseCase = inject(UpdateMaquinaUseCase);
  private getMaquinasByIdUseCase = inject(GetMaquinaByIdUseCase);

  operation: string = 'Agregar';
  MaquinasForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalMaquinasComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.MaquinasForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    });
  }
  get nombreControl() { return this.MaquinasForm.get('nombre'); }

  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadMaquinasData();
    }
  }



  loadMaquinasData(): void {
      this.getMaquinasByIdUseCase.execute(this.id!).subscribe({
        next: (Maquinas: MaquinasEntity) =>{
          this.MaquinasForm.patchValue(Maquinas)
          this.isLoading = false;

        },
        error: (error) => {
          console.error('Error al cargar los datos del usuario', error);
          this.isLoading = false;

        }
      })
    }

  saveMaquinas(): void {
    if (this.MaquinasForm.valid) {
      const MaquinasData: MaquinasEntity = {
        id: this.id || '',
        ...this.MaquinasForm.value,
      };

      if (this.id) {
        if (this.MaquinasForm.dirty) {
          this.updateMaquinasUseCase.execute(MaquinasData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Maquinas actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Maquinas',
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
        this.addMaquinasUseCase.execute(MaquinasData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Maquinas agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Maquinas', error);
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
