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
import { AddTemaUseCase, GetTemaByIdUseCase, UpdateTemaUseCase } from '../../../../../core/aplication/use-cases/tema';
import { GetMateriasUseCase } from '../../../../../core/aplication/use-cases/materias';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { forkJoin } from 'rxjs';
import { TemasEntity } from '../../../../../core/domain/entities/temas.entity';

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
  selector: 'app-modal-tema',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-tema.component.html',
  styleUrl: './modal-tema.component.scss'
})
export class ModalTemaComponent implements OnInit {
  isLoading: boolean = false;

  private addTemaUseCase = inject(AddTemaUseCase);
  private updateTemaUseCase = inject(UpdateTemaUseCase);
  private getTemaByIdUseCase = inject(GetTemaByIdUseCase);

  private getMaterias = inject(GetMateriasUseCase);

  materias: { id: string; nombre_materia: string }[] = [];

  operation: string = 'Agregar';
  TemaForm!: FormGroup;
  id: string | undefined;
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalTemaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.TemaForm = this.fb.group({
      nombre_tema: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      id_materia: ['', [Validators.required]],
    });
  }
  get nombreControl() { return this.TemaForm.get('nombre_tema'); }
  get idCarreraControl() { return this.TemaForm.get('id_materia'); }

  ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadTemaData();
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

  loadTemaData(): void {
    this.getTemaByIdUseCase.execute(this.id!).subscribe({
      next: (Tema: TemasEntity) => {
        this.TemaForm.patchValue(Tema);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos de los Temaes', error);
        this.isLoading = false;
      },
    });
  }

  saveTema(): void {
    if (this.TemaForm.valid) {
      const TemaData: TemasEntity = {
        id: this.id || '',
        ...this.TemaForm.value,
      };

      if (this.id) {
        if (this.TemaForm.dirty) {
          this.updateTemaUseCase.execute(TemaData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Tema actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Tema',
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
        this.addTemaUseCase.execute(TemaData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Tema agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Tema', error);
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
