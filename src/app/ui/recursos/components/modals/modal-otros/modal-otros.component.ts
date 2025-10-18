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
import { AddOtrosUseCase, GetOtroByIdUseCase, UpdateOtroUseCase } from '../../../../../core/aplication/use-cases/otros';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { OtrosEntity } from '../../../../../core/domain/entities/recursos/otros.entity';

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
  selector: 'app-modal-otros',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-otros.component.html',
  styleUrl: './modal-otros.component.scss'
})
export class ModalOtrosComponent implements OnInit {


  isLoading: boolean = false;

  private addOtrosUseCase = inject(AddOtrosUseCase);
  private updateOtrosUseCase = inject(UpdateOtroUseCase);
  private getOtrosByIdUseCase = inject(GetOtroByIdUseCase);

  operation: string = 'Agregar';
  OtrosForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalOtrosComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.OtrosForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    });
  }
  get nombreControl() { return this.OtrosForm.get('nombre'); }

  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadOtrosData();
    }
  }



  loadOtrosData(): void {
      this.getOtrosByIdUseCase.execute(this.id!).subscribe({
        next: (Otros: OtrosEntity) =>{
          this.OtrosForm.patchValue(Otros)
          this.isLoading = false;

        },
        error: (error) => {
          console.error('Error al cargar los datos del usuario', error);
          this.isLoading = false;

        }
      })
    }

  saveOtros(): void {
    if (this.OtrosForm.valid) {
      const OtrosData: OtrosEntity = {
        id: this.id || '',
        ...this.OtrosForm.value,
      };

      if (this.id) {
        if (this.OtrosForm.dirty) {
          this.updateOtrosUseCase.execute(OtrosData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Otros actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Otros',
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
        this.addOtrosUseCase.execute(OtrosData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Otros agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Otros', error);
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
