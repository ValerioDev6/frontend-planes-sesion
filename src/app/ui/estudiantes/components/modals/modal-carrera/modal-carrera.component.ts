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
import { AddCarreraUseCase } from '../../../../../core/aplication/use-cases/carreras/add-carrera.use-case';
import { UpdateCarreraUseCase } from '../../../../../core/aplication/use-cases/carreras/update-carrera.use-case';
import { GetCarreraByIdUseCase } from '../../../../../core/aplication/use-cases/carreras/get-carreraById.use-case';
import { GetEscuelaUseCase } from '../../../../../core/aplication/use-cases/escuelas';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { forkJoin } from 'rxjs';
import { CarreraEntity } from '../../../../../core/domain/entities/carrera.entity';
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
  selector: 'app-modal-carrera',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-carrera.component.html',
  styleUrl: './modal-carrera.component.scss'
})
export class ModalCarreraComponent implements OnInit {
  isLoading: boolean = false;

  private addCarreraUseCase = inject(AddCarreraUseCase);
  private updateCarreraUseCase = inject(UpdateCarreraUseCase);
  private getCarreraByIdUseCase = inject(GetCarreraByIdUseCase);

  private getEscuelas = inject(GetEscuelaUseCase);

  escuelas: { id: string; nombre: string }[] = [];

  operation: string = 'Agregar';
  CarreraForm!: FormGroup;
  id: string | undefined;
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalCarreraComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.CarreraForm = this.fb.group({
      nombre_carrera: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      id_escuela: ['', [Validators.required]],
    });
  }
  get nombreControl() { return this.CarreraForm.get('nombre_carrera'); }
    get idEscuelaControl() { return this.CarreraForm.get('id_escuela'); }

  ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadCarreraData();
    }
  }

  loadData(): void {
    const escuelas$ = this.getEscuelas.execute();

    forkJoin([escuelas$]).subscribe({
      next: ([escuelas]) => {
        this.escuelas = escuelas;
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

  loadCarreraData(): void {
    this.getCarreraByIdUseCase.execute(this.id!).subscribe({
      next: (Carrera: CarreraEntity) => {
        this.CarreraForm.patchValue(Carrera);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos de los Carreraes', error);
        this.isLoading = false;
      },
    });
  }

  saveCarrera(): void {
    if (this.CarreraForm.valid) {
      const CarreraData: CarreraEntity = {
        id: this.id || '',
        ...this.CarreraForm.value,
      };

      if (this.id) {
        if (this.CarreraForm.dirty) {
          this.updateCarreraUseCase.execute(CarreraData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Carrera actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Carrera',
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
        this.addCarreraUseCase.execute(CarreraData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Carrera agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Carrera', error);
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
