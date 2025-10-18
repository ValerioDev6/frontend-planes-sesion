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
import { AddPerfilUseCase, GetPerfilByIdUseCase, UpdatePerfilUseCase } from '../../../../core/aplication/use-cases/perfiles';
import { GetPersonalesUseCase } from '../../../../core/aplication/use-cases/personal';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { PerfilEntity } from '../../../../core/domain/entities/perfil.entity';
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
]
@Component({
  selector: 'app-modal-perfil',
  standalone: true,
  imports: [MATERIAL_MODULES, ReactiveFormsModule, CommonModule],
  templateUrl: './modal-perfil.component.html',
  styleUrl: './modal-perfil.component.scss'
})
export class ModalPerfilComponent implements OnInit{
  isLoading: boolean = false;

  private addPerfilUseCase = inject(AddPerfilUseCase);
  private updatePerfilUseCase = inject(UpdatePerfilUseCase);
  private getPerfilByIdUseCase = inject(GetPerfilByIdUseCase);

  private getPersonal = inject(GetPersonalesUseCase);


  personales: { id: string, usuario: string }[] = [];

  operation: string = 'Agregar';
  PerfilForm!: FormGroup;
  id: string | undefined;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalPerfilComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }


  private initForm(): void {
    this.PerfilForm = this.fb.group({
      nombre: [ '',[Validators.required]],
      id_personal: ['', [Validators.required]],
    });
  }

 ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadPerfilData();
    }
  }

  loadData(): void {
    const personal$ = this.getPersonal.execute();

    forkJoin([personal$]).subscribe({
      next: ([personal]) => {
        this.personales = personal;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos', error);
        this.notificationService.showToast('Error al cargar los datos', 'error');
        this.isLoading = false;
      }
    });
  }


  loadPerfilData(): void {
    this.getPerfilByIdUseCase.execute(this.id!).subscribe({
      next: (perfil: PerfilEntity ) =>{
        this.PerfilForm.patchValue(perfil);
        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error al cargar los datos de los perfiles', error);
        this.isLoading = false;

      }
    });
  }


  savePerfil(): void {
    if (this.PerfilForm.valid) {
      const perfilData: PerfilEntity = {
        id: this.id  || '',
        ...this.PerfilForm.value,
      };

      if (this.id) {
        if (this.PerfilForm.dirty) {
          this.updatePerfilUseCase.execute(perfilData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('PErfil actualizado con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar la ayuda', error);
              this.notificationService.showToast('Error al actualizar el perfil', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addPerfilUseCase.execute(perfilData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Perfil agregado con éxito', 'success')
          },
          error: (error) => {
            console.error('Error al agregar el Perfil', error);
            // mensaje de error al usuario
          }
        });
      }
    }
  }
  cancelar() {
    this.dialogRef.close(false);
  }




}
