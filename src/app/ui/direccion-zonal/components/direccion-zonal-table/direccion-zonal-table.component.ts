import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Component, OnInit, inject, ViewChild, ChangeDetectorRef, OnDestroy, } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';

const MATERIAL_MODULES = [MatProgressSpinnerModule]

import Swal from 'sweetalert2';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { ModalDireccionZonalComponent } from '../modal-direccion-zonal/modal-direccion-zonal.component';
import { GetDireccionByIdZonalUseCase, GetDirecionZonalesUseCase, deleteDireccionZonalUseCase } from '../../../../core/aplication/use-cases/direccion-zonal';
import { DireccionZonalEntity } from '../../../../core/domain/entities/direccion-zonal.entity';
import { Subject, takeUntil } from 'rxjs';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';

@Component({
  selector: 'app-direccion-zonal-table',
  standalone: true,
  imports: [
    TablaGenericaComponent,
    CommonModule,
    MatProgressSpinnerModule,
    MATERIAL_MODULES
  ],
  template:  `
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
      [addButtonText]="'Agregar Direccion'"
      [searchPlaceholder]="'Buscar Direccion zonal'"
      [actions]="actions"
      (add)="openAddEditDireccionZonal()"
      (pageChange)="onPageChange($event)"
      (sortChange)="onSortChange($event)">
    </app-tabla-generica>
  </ng-template>
</div>
  `,
})
export class DireccionZonalTableComponent implements OnInit, OnDestroy {
  private unsubscribe$ = new Subject<void>();

  isLoading: boolean = true;
  columns: ColumnConfig<DireccionZonalEntity>[] = [

    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Direccion Zonal' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (direccion: DireccionZonalEntity) => this.openAddEditDireccionZonal(direccion.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (direccion: DireccionZonalEntity) => this.onDeleteDireccionZonal(direccion) },
    { icon: 'visibility', tooltip: 'Ver', action: (direccion: DireccionZonalEntity) => this.onViewDireccionZOnal(direccion) },
  ]

  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<DireccionZonalEntity>;
  dataSource: MatTableDataSource<DireccionZonalEntity> = new MatTableDataSource<DireccionZonalEntity>([]);

  private _geDireccionZonalUseCase = inject(GetDirecionZonalesUseCase);
  private _deleteDireccionZonalseCase = inject(deleteDireccionZonalUseCase);
  private _getDireccionZonalById = inject(GetDireccionByIdZonalUseCase);


  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource(){

    this.isLoading = true;
    this._geDireccionZonalUseCase.execute().subscribe({
      next: (direccion: DireccionZonalEntity[]) => {
        this.dataSource.data = direccion;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar direciones zonales", error);
        this.isLoading = false;
      }
    })
  }

   openAddEditDireccionZonal(id?: string): void {
     const dialogRef = this._dialog.open(ModalDireccionZonalComponent, {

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

   onDeleteDireccionZonal(direccion: DireccionZonalEntity) {
      Swal.fire({
        title: '¿Está seguro?',
        text: `Este proceso no es reversible. Está a punto de eliminar la direccion:
        "${direccion.nombre}"`,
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
          this.deleteDireccionZonal(direccion.id);
        }
      });
    }

   deleteDireccionZonal(direccionId: string) {
     this._deleteDireccionZonalseCase.execute(direccionId).subscribe({
       next: () => {
         Swal.fire({
           title: 'Eliminado',
           text: 'La direccion zonal ha sido eliminada con éxito.',
           icon: 'success',
           timer: 2000,
           showConfirmButton: false
         });
         this.loadDataSource();
       },
       error: (error) => {
         console.error("Error al eliminar la tarea", error);
         Swal.fire('Error', 'No se pudo eliminar la direccion. Por favor, intente de nuevo.', 'error');
       }
     });
  }



  onViewDireccionZOnal(direccion: DireccionZonalEntity) {
    this._getDireccionZonalById.execute( direccion.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (direccionDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '500px',
          data: {
            title: 'Detalles de Direccion zonal',
            entity: direccionDetallado,
            fields : [
              { key: 'id', label: 'Id'},
              { key: 'nombre', label: 'Direccion Zonal' }
            ]
          }
        })
      }
    })
  }
  // public id: string,
  // public nombre:             string,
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
