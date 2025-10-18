import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import Swal from 'sweetalert2';
import { AprobacionEntity } from '../../../../core/domain/entities/aprobacion.entity';
import { MatTableDataSource } from '@angular/material/table';
import { Subject, takeUntil } from 'rxjs';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import { ModalAprobacionComponent } from '../../components/modal-aprobacion/modal-aprobacion.component';
import { MatDialog } from '@angular/material/dialog';
import { DeleteAprobacionesUseCase, GetAprobacionesByIdUseCase, GetAprobacionesUseCase } from '../../../../core/aplication/use-cases/aprobacion';
import * as XLSX from 'xlsx';


const MATERIAL_MODULES = [MatProgressSpinnerModule]

@Component({
  selector: 'app-aprobacion-list',
  standalone: true,
  imports: [MATERIAL_MODULES, TablaGenericaComponent, CommonModule],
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
                [addButtonText]="'Agregar Aprobaciones'"
                [searchPlaceholder]="'Buscar Aprobaciones'"
                [actions]="actions"
                (add)="openAddEditAprobaciones()"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)">
              </app-tabla-generica>
            </ng-template>
          </div>

  `,
})
export default class AprobacionListComponent implements OnInit , OnDestroy{


  isLoading: boolean = true;
  columns: ColumnConfig<AprobacionEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'estado', header: 'Estado Aprobacion' },
    { name: 'fecha_aprobacion', header: 'Fecha Aprobacion' },
    { name: 'nombre_plan', header: 'Plan de Sesion' },


  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Aprobaciones: AprobacionEntity) => this.openAddEditAprobaciones(Aprobaciones.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Aprobaciones: AprobacionEntity) => this.onDeleteAprobaciones(Aprobaciones) },
    { icon: 'visibility', tooltip: 'Ver', action: (Aprobaciones: AprobacionEntity) => this.onViewAprobaciones(Aprobaciones) },
    { icon: 'file_download', tooltip: 'Exportar a Excel', action: (aprobacion: AprobacionEntity) => this.exportToExcel(aprobacion) },

  ]

  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<AprobacionEntity>;
  dataSource: MatTableDataSource<AprobacionEntity> = new MatTableDataSource<AprobacionEntity>([]);


  private _getAprobacionesUseCase = inject(GetAprobacionesUseCase);
  private _deleteAprobacionesUseCase = inject(DeleteAprobacionesUseCase);
  private _getAprobacionesByIdUseCase = inject(GetAprobacionesByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getAprobacionesUseCase.execute().subscribe({
      next: (Aprobaciones: AprobacionEntity[]) => {
        this.dataSource.data = Aprobaciones;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditAprobaciones(id?: string): void {
    const dialogRef = this._dialog.open(ModalAprobacionComponent, {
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


  onDeleteAprobaciones(Aprobaciones: AprobacionEntity) {

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Aprobaciones:  "${Aprobaciones.estado}"`,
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
        this.deleteCfp(Aprobaciones.id);
      }
    });
  }
  deleteCfp(AprobacionesId: string) {
    this._deleteAprobacionesUseCase.execute(AprobacionesId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Aprobaciones ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Aprobaciones", error);
        Swal.fire('Error', 'No se pudo eliminar el Aprobaciones. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewAprobaciones(Aprobaciones: AprobacionEntity) {
    this._getAprobacionesByIdUseCase.execute(Aprobaciones.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (AprobacionesDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Aprobaciones',
            entity: AprobacionesDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'estado', label: 'Estado Aprobaciones' },
              { key: 'fecha_aprobacion', label: 'Fecha Aprobaciones' },

            ]
          }
        });
      },
      error: (error) => {
        console.error('Error al obtener detalles del Usuario', error);
      }
    });
  }

  exportToExcel(aprobacion: AprobacionEntity): void {
    const exportData = {
      ID: aprobacion.id,
      Estado: aprobacion.estado,
      'Fecha de Aprobación': new Date(aprobacion.fecha_aprobacion).toLocaleDateString()
    };

    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([exportData]);
    XLSX.utils.book_append_sheet(wb, ws, 'Aprobacion');
    XLSX.writeFile(wb, `Aprobacion_${aprobacion.id}.xlsx`);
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
