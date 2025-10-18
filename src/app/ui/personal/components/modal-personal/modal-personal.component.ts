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
import { AddPersonalUseCase, GetPersonalByIdUseCase, UpdatePersonalUseCase } from '../../../../core/aplication/use-cases/personal';
import { GetCfpUseCase } from '../../../../core/aplication/use-cases/cfp';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { PersonalEntity } from '../../../../core/domain/entities/personal.entity';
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
  selector: 'app-modal-personal',
  standalone: true,
  imports: [MATERIAL_MODULES,  ReactiveFormsModule,CommonModule,],
  templateUrl: './modal-personal.component.html',
  styleUrl: './modal-personal.component.scss'
})
export class ModalPersonalComponent implements OnInit{
  isLoading: boolean = false;
  private addPersonalUseCase = inject(AddPersonalUseCase);
  private updatePersonalUseCase = inject(UpdatePersonalUseCase);
  private getPersonalByIdUseCase = inject(GetPersonalByIdUseCase);
  private getCfpUseCase = inject(GetCfpUseCase);

  escuelas: { id: string, nombre_cfp: string }[] = [];
  operation: string = 'Agregar';
  PersonalForm!: FormGroup;
  id: string | undefined;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalPersonalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.PersonalForm = this.fb.group({
      usuario: ['', Validators.required],
      id_cfp: [ '',[Validators.required]],
    });
  }
  ngOnInit(): void {
    this.loadCfps();
    if (this.id) {
      this.isLoading = true;
      this.loaPersonalData();
    }
  }
  loadCfps(): void {

     this.getCfpUseCase.execute().subscribe({
       next: (escuelas) => {
         this.escuelas = escuelas;
         this.isLoading = false;

       },
       error: (error) => {
         console.error('Error al cargar las escuelas', error);
         this.isLoading = false;

       }
     });
  }

  loaPersonalData(): void {
    this.getPersonalByIdUseCase.execute(this.id!).subscribe({
      next: (personal: PersonalEntity) =>{
        this.PersonalForm.patchValue(personal);
        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error al cargar los datos del personal', error);
        this.isLoading = false;

      }
    });
  }


  savePersonal(): void {
    if (this.PersonalForm.valid) {
      const personalData: PersonalEntity = {
        id: this.id  || '',
        ...this.PersonalForm.value,
      };

      if (this.id) {
        if (this.PersonalForm.dirty) { // TODO: detectamos cambios
          this.updatePersonalUseCase.execute(personalData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Personal actualizado con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar el Personak', error);
              this.notificationService.showToast('Error al actualizar el personal', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addPersonalUseCase.execute(personalData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Personal agregado con éxito', 'success')
          },
          error: (error) => {
            console.error('Error al agregar el personal', error);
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
