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
import { GetEscuelaByIdUseCase, UpdateEscuelaUseCase, addEscuelaUseCase } from '../../../../../core/aplication/use-cases/escuelas';
import { GetCfpUseCase } from '../../../../../core/aplication/use-cases/cfp';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
import { forkJoin } from 'rxjs';
import { EscuelaEntity } from '../../../../../core/domain/entities/escuela.entity';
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
  selector: 'app-modal-escuela',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-escuela.component.html',
  styleUrl: './modal-escuela.component.scss',
})
export class ModalEscuelaComponent implements OnInit {
  isLoading: boolean = false;

  private addEscuelaUseCase = inject(addEscuelaUseCase);
  private updateEscuelaUseCase = inject(UpdateEscuelaUseCase);
  private getEscuelaByIdUseCase = inject(GetEscuelaByIdUseCase);

  private getCfps = inject(GetCfpUseCase);

  cfps: { id: string; nombre_cfp: string }[] = [];
  operation: string = 'Agregar';
  EscuelaForm!: FormGroup;
  id: string | undefined;
  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalEscuelaComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.EscuelaForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(200)]],
      id_cfp: ['', [Validators.required]],
    });
  }
  get nombreControl() { return this.EscuelaForm.get('nombre'); }
  get idCfpControl() { return this.EscuelaForm.get('id_cfp'); }

  ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadEscuelaData();
    }
  }

  loadData(): void {
    const cfps$ = this.getCfps.execute();

    forkJoin([cfps$]).subscribe({
      next: ([cfps]) => {
        this.cfps = cfps;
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

  loadEscuelaData(): void {
    this.getEscuelaByIdUseCase.execute(this.id!).subscribe({
      next: (Escuela: EscuelaEntity) => {
        this.EscuelaForm.patchValue(Escuela);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos de los Escuelaes', error);
        this.isLoading = false;
      },
    });
  }

  saveEscuela(): void {
    if (this.EscuelaForm.valid) {
      const EscuelaData: EscuelaEntity = {
        id: this.id || '',
        ...this.EscuelaForm.value,
      };

      if (this.id) {
        if (this.EscuelaForm.dirty) {
          this.updateEscuelaUseCase.execute(EscuelaData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast(
                'Escuela actualizado con éxito',
                'success'
              );
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast(
                'Error al actualizar el Escuela',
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
        this.addEscuelaUseCase.execute(EscuelaData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast(
              'Escuela agregado con éxito',
              'success'
            );
          },
          error: (error) => {
            console.error('Error al agregar el Escuela', error);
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
