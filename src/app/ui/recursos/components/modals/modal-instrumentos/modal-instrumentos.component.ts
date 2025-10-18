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
import { AddInstrumentosUseCase, GetInstrumentosByIdUseCase, UpdateInstrumentoUseCase } from '../../../../../core/aplication/use-cases/instrumentos';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { InstrumentosEntity } from '../../../../../core/domain/entities/recursos/intrumentos.entity';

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
  selector: 'app-modal-instrumentos',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-instrumentos.component.html',
  styleUrl: './modal-instrumentos.component.scss'
})
export class ModalInstrumentosComponent implements OnInit{

  isLoading: boolean = false;

  private addInstrumentosUseCase = inject(AddInstrumentosUseCase);
  private updateInstrumentosUseCase = inject(UpdateInstrumentoUseCase);
  private getInstrumentosByIdUseCase = inject(GetInstrumentosByIdUseCase);

  operation: string = 'Agregar';
  InstrumentosForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalInstrumentosComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.InstrumentosForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
    });
  }
  get nombreControl() { return this.InstrumentosForm.get('nombre'); }

  ngOnInit(): void {
    if (this.id) {
      this.isLoading = true;
      this.loadInstrumentosData();
    }
  }



  loadInstrumentosData(): void {
      this.getInstrumentosByIdUseCase.execute(this.id!).subscribe({
        next: (Instrumentos: InstrumentosEntity) =>{
          this.InstrumentosForm.patchValue(Instrumentos)
          this.isLoading = false;

        },
        error: (error) => {
          console.error('Error al cargar los datos del usuario', error);
          this.isLoading = false;

        }
      })
    }

  saveInstrumentos(): void {
    if (this.InstrumentosForm.valid) {
      const InstrumentosData: InstrumentosEntity = {
        id: this.id || '',
        ...this.InstrumentosForm.value,
      };

      if (this.id) {
        if (this.InstrumentosForm.dirty) {
          this.updateInstrumentosUseCase.execute(InstrumentosData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Instrumentos actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Instrumentos',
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
        this.addInstrumentosUseCase.execute(InstrumentosData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Instrumentos agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Instrumentos', error);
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
