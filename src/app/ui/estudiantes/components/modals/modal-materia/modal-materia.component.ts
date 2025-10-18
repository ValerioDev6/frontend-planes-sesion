import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { GetMateriasByIdUseCase, UpdateMateriaUseCase, addMateriaUseCase } from '../../../../../core/aplication/use-cases/materias';
import { MateriasEntity } from '../../../../../core/domain/entities/materias.entity';
import { GetCarrerasUseCase } from '../../../../../core/aplication/use-cases/carreras/get-ayudas.use-case';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { forkJoin } from 'rxjs';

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
  selector: 'app-modal-materia',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-materia.component.html',
  styleUrl: './modal-materia.component.scss'
})
export class ModalMateriaComponent implements OnInit{
  isLoading: boolean = false;

  private addMateriaUseCase = inject(addMateriaUseCase);
  private updateMateriaUseCase = inject(UpdateMateriaUseCase);
  private getMateriaByIdUseCase = inject(GetMateriasByIdUseCase);

  private getCarreras = inject(GetCarrerasUseCase);

  carreras: { id: string; nombre_carrera: string }[] = [];

  operation: string = 'Agregar';
  MateriaForm!: FormGroup;
  id: string | undefined;
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalMateriaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.MateriaForm = this.fb.group({
      nombre_materia: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      id_carrera: ['', [Validators.required]],
    });
  }
  get nombreControl() { return this.MateriaForm.get('nombre_materia'); }
  get idCarreraControl() { return this.MateriaForm.get('id_carrera'); }

  ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadMateriaData();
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

  loadMateriaData(): void {
    this.getMateriaByIdUseCase.execute(this.id!).subscribe({
      next: (Materia: MateriasEntity) => {
        this.MateriaForm.patchValue(Materia);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos de los Materiaes', error);
        this.isLoading = false;
      },
    });
  }

  saveMateria(): void {
    if (this.MateriaForm.valid) {
      const MateriaData: MateriasEntity = {
        id: this.id || '',
        ...this.MateriaForm.value,
      };

      if (this.id) {
        if (this.MateriaForm.dirty) {
          this.updateMateriaUseCase.execute(MateriaData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Materia actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Materia',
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
        this.addMateriaUseCase.execute(MateriaData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Materia agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Materia', error);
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
