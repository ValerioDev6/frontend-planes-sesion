import { CommonModule } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { forkJoin } from 'rxjs';
import { DatePipe } from '@angular/common';
import { AddAprobacionesUseCase, GetAprobacionesByIdUseCase, UpdateAProbacionUseCase } from '../../../../core/aplication/use-cases/aprobacion';
import { GetPlanSesionUseCase } from '../../../../core/aplication/use-cases/plan-sesion';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { AprobacionEntity } from '../../../../core/domain/entities/aprobacion.entity';

const MATERIAL_MODULES = [
  MatDialogModule,
  MatInputModule,
  MatFormFieldModule,
  MatSelectModule,
  MatSlideToggleModule,
  MatButtonModule,
  MatIconModule,
  MatProgressSpinnerModule,
  MatDatepickerModule,
  MatNativeDateModule,
];

@Component({
  selector: 'app-modal-aprobacion',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-aprobacion.component.html',
  styleUrl: './modal-aprobacion.component.scss',
  providers: [DatePipe]
})
export class ModalAprobacionComponent {
  isLoading: boolean = false;

  private addAprobacionUseCase = inject(AddAprobacionesUseCase);
  private updateAprobacionUseCase = inject(UpdateAProbacionUseCase);
  private getAprobacionByIdUseCase = inject(GetAprobacionesByIdUseCase);
  private getPlanesSesionUseCase = inject(GetPlanSesionUseCase);

  planesSesion: { id: string, nombre_plan: string }[] = [];

  operation: string = 'Agregar';
  AprobacionForm!: FormGroup;
  id: string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalAprobacionComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService,
    private datePipe: DatePipe
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.AprobacionForm = this.fb.group({
      estado: ['', Validators.required],
      fecha_aprobacion: ['', Validators.required],
      id_plan_sesion: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadAprobacionData();
    }
  }

  loadData(): void {
    const planesSesion$ = this.getPlanesSesionUseCase.execute();

    forkJoin([planesSesion$]).subscribe({
      next: ([planesSesion]) => {
        this.planesSesion = planesSesion;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos', error);
        this.notificationService.showToast('Error al cargar los datos', 'error');
        this.isLoading = false;
      }
    });
  }

  loadAprobacionData(): void {
    this.getAprobacionByIdUseCase.execute(this.id!).subscribe({
      next: (aprobacion: AprobacionEntity) => {
        this.AprobacionForm.patchValue({
          ...aprobacion,
          fecha_aprobacion: this.datePipe.transform(aprobacion.fecha_aprobacion, 'yyyy-MM-dd')
        });
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos de la aprobación', error);
        this.isLoading = false;
      }
    });
  }

  saveAprobacion(): void {
    if (this.AprobacionForm.valid) {
      const aprobacionData: AprobacionEntity = {
        id: this.id || '',
        ...this.AprobacionForm.value,
      };

      if (this.id) {
        if (this.AprobacionForm.dirty) {
          this.updateAprobacionUseCase.execute(aprobacionData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Aprobación actualizada con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar la aprobación', error);
              this.notificationService.showToast('Error al actualizar la aprobación', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addAprobacionUseCase.execute(aprobacionData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Aprobación agregada con éxito', 'success');
          },
          error: (error) => {
            console.error('Error al agregar la aprobación', error);
          }
        });
      }
    }
  }

  cancelar() {
    this.dialogRef.close(false);
  }

  updateDateFormat(event: any) {
    const date = event.value;
    if (date) {
      const formattedDate = this.datePipe.transform(date, 'yyyy-MM-dd');
      this.AprobacionForm.patchValue({ fecha_aprobacion: formattedDate });
    }
  }
}