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
import { AddTareaUseCase, GetTareaByIdUseCase, UpdateTareaUseCase } from '../../../../../core/aplication/use-cases/tarea';
import { GetMateriasUseCase } from '../../../../../core/aplication/use-cases/materias';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { forkJoin } from 'rxjs';
import { TareaEntiy } from '../../../../../core/domain/entities/tarea.entity';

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
  selector: 'app-modal-tarea',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-tarea.component.html',
  styleUrl: './modal-tarea.component.scss'
})
export class ModalTareaComponent implements OnInit {
  isLoading: boolean = false;

  private addTareaUseCase = inject(AddTareaUseCase);
  private updateTareaUseCase = inject(UpdateTareaUseCase);
  private getTareaByIdUseCase = inject(GetTareaByIdUseCase);

  private getMaterias = inject(GetMateriasUseCase);

  materias: { id: string; nombre_materia: string }[] = [];

  operation: string = 'Agregar';
  TareaForm!: FormGroup;
  id: string | undefined;
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalTareaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.TareaForm = this.fb.group({
      nombre_tarea: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      descripcion: ['', [Validators.required]],
      id_materia: ['', [Validators.required]],
    });
  }

  get descripcionControl() { return this.TareaForm.get('descripcion')}
  get nombreControl() { return this.TareaForm.get('nombre_tarea'); }
  get idCarreraControl() { return this.TareaForm.get('id_materia'); }

  ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadTareaData();
    }
  }

  loadData(): void {
    const materias$ = this.getMaterias.execute();

    forkJoin([materias$]).subscribe({
      next: ([materias]) => {
        this.materias = materias;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos', error);
        this.notificationService.showToast(
          'Error al cargar los datos',
          'error'
        );
        this.isLoading = false;
      },
    });
  }

  loadTareaData(): void {
    this.getTareaByIdUseCase.execute(this.id!).subscribe({
      next: (Tarea: TareaEntiy) => {
        this.TareaForm.patchValue(Tarea);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos de los Tareas', error);
        this.isLoading = false;
      },
    });
  }

  saveTarea(): void {
    if (this.TareaForm.valid) {
      const TareaData: TareaEntiy = {
        id: this.id || '',
        ...this.TareaForm.value,
      };

      if (this.id) {
        if (this.TareaForm.dirty) {
          this.updateTareaUseCase.execute(TareaData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Tarea actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Tarea',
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
        this.addTareaUseCase.execute(TareaData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Tarea agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Tarea', error);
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
