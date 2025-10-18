import { ChangeDetectorRef, Component, OnInit, ViewChild, inject } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import { Subject, takeUntil } from 'rxjs';
import { MediosEntity } from '../../../../../core/domain/entities/ayudas/medios.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteMediosUseCase, GetByIdMediosUseCase, GetMediosUseCase } from '../../../../../core/aplication/use-cases/medios';
import { MatDialog } from '@angular/material/dialog';
import { ModalMediosComponent } from '../../modals/modal-medios/modal-medios.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';

@Component({
  selector: 'app-tabla-medios',
  standalone: true,
  imports: [TablaGenericaComponent, MatProgressSpinnerModule, CommonModule],
  template: `
 <div class="bg-[#FFFFFF] p-4 rounded-xl relative min-h-[400px]">
        <ng-container *ngIf="isLoading; else tableContent">
          <div class="absolute inset-0 flex items-center justify-center bg-white">
            <div class="flex flex-col items-center">
            <mat-spinner diameter="64"></mat-spinner>
              <p class="mt-4 text-2xl font-semibold text-gray-700">Cargando datos espere...</p>
            </div>
          </div>
        </ng-container>

      <ng-template #tableContent>
        <app-tabla-generica
          [columns]="columns"
          [dataSource]="dataSource"
          [addButtonText]="'Agregar metodologia'"
          [searchPlaceholder]="'Buscar metodologia'"
          [actions]="actions"
          (add)="openAddEditMedios()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>

  `,
})
export class TablaMediosComponent implements OnInit{
  private unsubscribe$ = new Subject<void>();
  isLoading: boolean = true;

  columns: ColumnConfig<MediosEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Medios' },

  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (medios: MediosEntity) => this.openAddEditMedios(medios.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (medios: MediosEntity) => this.onDeleteMedios(medios) },
    { icon: 'visibility', tooltip: 'Ver', action: (medios: MediosEntity) => this.onViewMedios(medios) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<MediosEntity>;
  dataSource: MatTableDataSource<MediosEntity> = new MatTableDataSource<MediosEntity>([]);

  private _geMediosUseCase = inject(GetMediosUseCase);
  private _deletMediosUseCase = inject(DeleteMediosUseCase);
  private _getMediosByIdUseCase = inject(GetByIdMediosUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;

    this._geMediosUseCase.execute().subscribe({
      next: (medios: MediosEntity[]) => {
        this.dataSource.data = medios;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar las medios", error);
        this.isLoading = false;
      }
    })
  }

  openAddEditMedios(id?: string): void {
    const dialogRef = this._dialog.open(ModalMediosComponent, {
      width: '550px',
      disableClose: true,
      data: { id: id },
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadDataSource();
      }
    });
  }

  onDeleteMedios(medios: MediosEntity) {

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la ayuda con codigo:  "${medios.nombre}"`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar',
      customClass: {
        title: 'text-lg font-bold text-gray-800',
        cancelButton: 'bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md focus:outline-none focus:ring focus:border-red-500',
        confirmButton: 'bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md focus:outline-none focus:ring focus:border-blue-500'
      }
    }).then((result) => {
      if (result.isConfirmed) {
        this.deleteMedios(medios.id);
      }
    });
  }
  deleteMedios(medioId: string) {
    this._deletMediosUseCase.execute(medioId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El medio ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar la ayuda", error);
        Swal.fire('Error', 'No se pudo eliminar la ayuda. Por favor, intente de nuevo.', 'error');
      }
    });
  }
  onViewMedios(medio: MediosEntity) {
     this._getMediosByIdUseCase.execute(medio.id)
     .pipe(takeUntil(this.unsubscribe$))
     .subscribe({
       next: (ayudaDetallada) => {
         this._dialog.open(ModalGenericoComponent, {
           width: '550px',
           data: {
             title: 'Detalles de las Medios',
             entity: ayudaDetallada,
             fields: [
               { key: 'id', label: 'ID' },
               { key: 'nombre', label: 'Nombre' },
              ]
           }
         });
       },
       error: (error) => {
         console.error('Error al obtener detalles de las ayudas', error);
       }
     });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  onPageChange(event: PageEvent) {
    // Manejar el cambio de página si es necesario
  }

  onSortChange(sort: Sort) {
    // Manejar el cambio de ordenación si es necesario
  }
}
