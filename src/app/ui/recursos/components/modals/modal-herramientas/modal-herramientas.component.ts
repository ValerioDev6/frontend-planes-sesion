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
import { AddHerramientaUseCase, GetHerramientaByIdUseCase, UpdateHerramientaUseCase } from '../../../../../core/aplication/use-cases/herramientas';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { HerramientasEntity } from '../../../../../core/domain/entities/recursos/herramientas.entity';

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
  selector: 'app-modal-herramientas',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-herramientas.component.html',
  styleUrl: './modal-herramientas.component.scss'
})
export class ModalHerramientasComponent implements OnInit{


  isLoading: boolean = false;

  private addHerramientasUseCase = inject(AddHerramientaUseCase);
  private updateHerramientasUseCase = inject(UpdateHerramientaUseCase);
  private getHerramientasByIdUseCase = inject(GetHerramientaByIdUseCase);

  operation: string = 'Agregar';
  HerramientasForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalHerramientasComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.HerramientasForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    });
  }
  get nombreControl() { return this.HerramientasForm.get('nombre'); }

  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadHerramientasData();
    }
  }


  loadHerramientasData(): void {
      this.getHerramientasByIdUseCase.execute(this.id!).subscribe({
        next: (Herramientas: HerramientasEntity) =>{
          this.HerramientasForm.patchValue(Herramientas)
          this.isLoading = false;

        },
        error: (error) => {
          console.error('Error al cargar los datos del usuario', error);
          this.isLoading = false;

        }
      })
    }

  saveHerramientas(): void {
    if (this.HerramientasForm.valid) {
      const HerramientasData: HerramientasEntity = {
        id: this.id || '',
        ...this.HerramientasForm.value,
      };

      if (this.id) {
        if (this.HerramientasForm.dirty) {
          this.updateHerramientasUseCase.execute(HerramientasData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Herramientas actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Herramientas',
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
        this.addHerramientasUseCase.execute(HerramientasData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Herramientas agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Herramientas', error);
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
