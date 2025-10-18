import { CommonModule, DatePipe } from '@angular/common';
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
import { AddFirmaUseCase, GetFirmaByIdUseCase, UpdateFirmaUseCase } from '../../../../core/aplication/use-cases/firma';
import { GetPersonalesUseCase } from '../../../../core/aplication/use-cases/personal';
import { GetAprobacionesUseCase } from '../../../../core/aplication/use-cases/aprobacion';
import { NotificationService } from '../../../../shared/service/notificacion.service';
import { forkJoin } from 'rxjs';
import { FirmaEntity } from '../../../../core/domain/entities/firma.entity';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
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
  MatNativeDateModule
]
@Component({
  selector: 'app-modal-firmal',
  standalone: true,
  providers: [DatePipe], // Agrega DatePipe aquí
  imports: [MATERIAL_MODULES,ReactiveFormsModule, CommonModule],
  templateUrl: './modal-firmal.component.html',
  styleUrl: './modal-firmal.component.scss'
})
export class ModalFirmalComponent {
  isLoading: boolean = false;


  private addFirmaUseCase = inject(AddFirmaUseCase);
  private updateFirmaUseCase = inject(UpdateFirmaUseCase);
  private getFirmaByIdUseCase = inject(GetFirmaByIdUseCase);


  private getPersonal  = inject(GetPersonalesUseCase);


  personales: { id: string, usuario: string }[] = [];


  operation: string = 'Agregar';
  FirmaForm!: FormGroup;
  id: string | undefined;


  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<ModalFirmalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private notificationService: NotificationService,
    private datePipe: DatePipe
  ) {
    this.id = data?.id;
    this.operation = this.id ? 'Editar' : 'Agregar';
    this.initForm();
  }


  private initForm(): void {
    this.FirmaForm = this.fb.group({
      id_personal: [ '',[Validators.required]],
      fecha_firma: ['', [Validators.required]],
      firma_url: ['', [Validators.required]],
      sello_url: ['', [Validators.required]]
    });

  }

 ngOnInit(): void {
    this.isLoading = true;
    this.loadData();
    if (this.id) {
      this.loadFirmaData();
    }
  }

  loadData(): void {
    const personales$ = this.getPersonal.execute();

    forkJoin([personales$]).subscribe({
      next: ([ personales]) => {
        this.personales = personales;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error al cargar los datos', error);
        this.notificationService.showToast('Error al cargar los datos', 'error');
        this.isLoading = false;
      }
    });
  }

  loadFirmaData(): void {
    this.getFirmaByIdUseCase.execute(this.id!).subscribe({
      next: (Firma: FirmaEntity ) =>{
        this.FirmaForm.patchValue(Firma);
        this.isLoading = false;

      },
      error: (error) => {
        console.error('Error al cargar los datos de las Firmas', error);
        this.isLoading = false;

      }
    });
  }


  saveFirma(): void {
    if (this.FirmaForm.valid) {
      const FirmaData: FirmaEntity = {
        id: this.id  || '',
        ...this.FirmaForm.value,


      };

      if (this.id) {
        if (this.FirmaForm.dirty) {
          this.updateFirmaUseCase.execute(FirmaData).subscribe({
            next: () => {
              this.dialogRef.close(true);
              this.notificationService.showToast('Firma actualizado con éxito', 'success');
            },
            error: (error) => {
              console.error('Error al actualizar la Firma', error);
              this.notificationService.showToast('Error al actualizar el personal', 'error');
            }
          });
        } else {
          this.notificationService.showToast('No hay cambios para actualizar', 'error');
        }
      } else {
        this.addFirmaUseCase.execute(FirmaData).subscribe({
          next: () => {
            this.dialogRef.close(true);
            this.notificationService.showToast('Firma agregado con éxito', 'success')
          },
          error: (error) => {
            console.error('Error al agregar el Firma', error);          }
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
      this.FirmaForm.patchValue({ fecha_firma: formattedDate });
    }
  }
}
