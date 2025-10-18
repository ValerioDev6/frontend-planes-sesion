import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { UserEntity } from '../../../../core/domain/entities/user.entity';
import { AddUserUsecase, GetUserByIdUseCase, UpdateUserUseCase } from '../../../../core/aplication/use-cases/users';
import Swal from 'sweetalert2';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-modal-user',
  standalone: true,
  imports: [
    MatDialogModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatButtonModule,
    ReactiveFormsModule,
    CommonModule,
    MatIconModule
  ],
  templateUrl: './modal-user.component.html',
  styleUrl: './modal-user.component.scss'
})
export class ModalUserComponent implements OnInit {
  private addUserUseCase = inject(AddUserUsecase);
  private updateUserUseCase = inject(UpdateUserUseCase);
  private getUserByIdUseCase = inject(GetUserByIdUseCase);

  operation: string = 'Agregar';
  userForm!: FormGroup;
  id:string | undefined;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalUserComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();

  }

 private initForm(): void {
    this.userForm = this.fb.group({
      usuario: ['', Validators.required],
      apellidos: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      edad: [null, [Validators.required, Validators.min(2)]],
      tipo_usuario: ['', Validators.required],
      estado: [true],
      imagen: ['']
    });
  }


  ngOnInit(): void {
    if (this.id) {
      this.loadUserData();
    }
  }


  loadUserData(): void {
    this.getUserByIdUseCase.execute(this.id!).subscribe({
      next: (user: UserEntity) => {
        this.userForm.patchValue(user);
      },
      error: (error) => {
        console.error('Error al cargar los datos del usuario', error);
        // mensaje de error al usuario
      }
    });
  }

  saveUser(): void {
    if (this.userForm.valid) {
      const userData: UserEntity = {
        id: this.id || '',
        ...this.userForm.value
      };

      if (this.id) {
        if (this.userForm.dirty) { // TODO: detectamos cambios
          this.updateUserUseCase.execute(userData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Usuario actualizado con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar el usuario', error);
              this.notificationService.showToast('Error al actualizar el usuario', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addUserUseCase.execute(userData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Usuario agregado con éxito', 'success')
          },
          error: (error) => {
            console.error('Error al agregar el usuario', error);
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
