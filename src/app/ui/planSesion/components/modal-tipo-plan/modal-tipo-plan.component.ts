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
import { AddTipoPlanesUseCase, GetTipoPlanesByIdUseCase, UpdateTipoPlanUseCase } from '../../../../core/aplication/use-cases/tipos-plan';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { TipoPlanEntity } from '../../../../core/domain/entities/plan-sesion/tipo-plan.entity';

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
  selector: 'app-modal-tipo-plan',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,  MATERIAL_MODULES],
  templateUrl: './modal-tipo-plan.component.html',
  styleUrl: './modal-tipo-plan.component.scss'
})
export class ModalTipoPlanComponent implements OnInit {



  isLoading: boolean = false;

  private addTipoPlanUseCase = inject(AddTipoPlanesUseCase);
  private updateTipoPlanUseCase = inject(UpdateTipoPlanUseCase);
  private getTipoPlanByIdUseCase = inject(GetTipoPlanesByIdUseCase);

  operation: string = 'Agregar';
  TipoPlanForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalTipoPlanComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.TipoPlanForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    });
  }
  get nombreControl() { return this.TipoPlanForm.get('nombre'); }

  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadTipoPlanData();
    }
  }



  loadTipoPlanData(): void {
      this.getTipoPlanByIdUseCase.execute(this.id!).subscribe({
        next: (TipoPlan: TipoPlanEntity) =>{
          this.TipoPlanForm.patchValue(TipoPlan)
          this.isLoading = false;

        },
        error: (error) => {
          console.error('Error al cargar los datos del usuario', error);
          this.isLoading = false;

        }
      })
    }

  saveTipoPlan(): void {
    if (this.TipoPlanForm.valid) {
      const TipoPlanData: TipoPlanEntity = {
        id: this.id || '',
        ...this.TipoPlanForm.value,
      };

      if (this.id) {
        if (this.TipoPlanForm.dirty) {
          this.updateTipoPlanUseCase.execute(TipoPlanData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'TipoPlan actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el TipoPlan',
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
        this.addTipoPlanUseCase.execute(TipoPlanData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'TipoPlan agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el TipoPlan', error);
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
