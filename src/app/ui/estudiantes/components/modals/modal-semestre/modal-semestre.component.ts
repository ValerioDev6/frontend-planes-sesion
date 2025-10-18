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
import { AdSemestreUseCase, GetSemestreByIdUseCase, UpdateSemestreUseCase } from '../../../../../core/aplication/use-cases/semestre';
import { GetCarrerasUseCase } from '../../../../../core/aplication/use-cases/carreras/get-ayudas.use-case';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { forkJoin } from 'rxjs';
import { SemestreEntity } from '../../../../../core/domain/entities/semestre.entity';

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
  selector: 'app-modal-semestre',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-semestre.component.html',
  styleUrl: './modal-semestre.component.scss'
})
export class ModalSemestreComponent implements OnInit {
  isLoading: boolean = false;

  private addsemestreUseCase = inject(AdSemestreUseCase);
  private updatesemestreUseCase = inject(UpdateSemestreUseCase);
  private getsemestreByIdUseCase = inject(GetSemestreByIdUseCase);

  private getCarreras = inject(GetCarrerasUseCase);

  carreras: { id: string; nombre_carrera: string }[] = [];

  operation: string = 'Agregar';
  semestreForm!: FormGroup;
  id: string | undefined;
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalSemestreComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.semestreForm = this.fb.group({
      nombre_semestre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      id_carrera: ['', [Validators.required]],
    });
  }
  get nombreControl() { return this.semestreForm.get('nombre_semestre'); }
  get idCarreraControl() { return this.semestreForm.get('id_carrera'); }

  ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadsemestreData();
    }
  }

  loadData(): void {
    const carreras$ = this.getCarreras.execute();

    forkJoin([carreras$]).subscribe({
      next: ([carreras]) => {
        this.carreras = carreras;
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

  loadsemestreData(): void {
    this.getsemestreByIdUseCase.execute(this.id!).subscribe({
      next: (semestre: SemestreEntity) => {
        this.semestreForm.patchValue(semestre);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos de los semestrees', error);
        this.isLoading = false;
      },
    });
  }

  savesemestre(): void {
    if (this.semestreForm.valid) {
      const semestreData: SemestreEntity = {
        id: this.id || '',
        ...this.semestreForm.value,
      };

      if (this.id) {
        if (this.semestreForm.dirty) {
          this.updatesemestreUseCase.execute(semestreData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'semestre actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el semestre',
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
        this.addsemestreUseCase.execute(semestreData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'semestre agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el semestre', error);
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
