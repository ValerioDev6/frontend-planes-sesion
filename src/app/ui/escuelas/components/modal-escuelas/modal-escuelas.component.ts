import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { CfpEntiTy } from '../../../../core/domain/entities/cfp.entity';
import { addCfpUseCase, getCfpByIdUseCase, updateCfpUseCase } from '../../../../core/aplication/use-cases/cfp';
import { GetDirecionZonalesUseCase } from '../../../../core/aplication/use-cases/direccion-zonal';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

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
  selector: 'app-modal-escuelas',
  standalone: true,
  imports: [
    MATERIAL_MODULES,
    ReactiveFormsModule,
    CommonModule,
  ],
  templateUrl: './modal-escuelas.component.html',
  styleUrl: './modal-escuelas.component.scss'
})
export class ModalEscuelasComponent implements OnInit{
  isLoading: boolean = false;


  private addCfpUseCase = inject(addCfpUseCase);
  private updateCfpUseCase = inject(updateCfpUseCase);
  private getCfpByIdUseCase = inject(getCfpByIdUseCase);
  private getDireccionZonal = inject(GetDirecionZonalesUseCase);

  direccionesZonales: { id: string, nombre: string }[] = [];
  operation: string = 'Agregar';
  cfpForm!: FormGroup;
  id: string | undefined;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalEscuelasComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }

  private initForm(): void {
    this.cfpForm = this.fb.group({
      nombre_cfp: ['', Validators.required],
      id_direccion_zonal: [ '',[Validators.required]],
    });
  }
  ngOnInit(): void {
    this.loadDireccionesZonales();
    if (this.id) {
      this.isLoading = true;
      this.loadCfpData();
    }
  }
  loadDireccionesZonales(): void {

     this.getDireccionZonal.execute().subscribe({
       next: (direcciones) => {
         this.direccionesZonales = direcciones;
         this.isLoading = false;

       },
       error: (error) => {
         console.error('Error al cargar las direcciones zonales', error);
         this.isLoading = false;

       }
     });
  }

  loadCfpData(): void {
    this.getCfpByIdUseCase.execute(this.id!).subscribe({
      next: (cfp: CfpEntiTy) =>{
        this.cfpForm.patchValue(cfp);
        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error al cargar los datos del usuario', error);
        this.isLoading = false;

      }
    });
  }


  saveCfp(): void {
    if (this.cfpForm.valid) {
      const cfpData: CfpEntiTy = {
        id: this.id  || '',
        ...this.cfpForm.value,
      };

      if (this.id) {
        if (this.cfpForm.dirty) { // TODO: detectamos cambios
          this.updateCfpUseCase.execute(cfpData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Escuela actualizada con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar la escuela', error);
              this.notificationService.showToast('Error al actualizar la escuela', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addCfpUseCase.execute(cfpData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Cfp agregado con éxito', 'success')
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
