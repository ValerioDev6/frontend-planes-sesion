import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import { Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { InstrumentosEntity } from '../../../../core/domain/entities/recursos/intrumentos.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteInstrumentoUseCase, GetInstrumentosByIdUseCase, GetInstrumentosUseCase } from '../../../../core/aplication/use-cases/instrumentos';
import { MatDialog } from '@angular/material/dialog';
import { ModalInstrumentosComponent } from '../../components/modals/modal-instrumentos/modal-instrumentos.component';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';


const MATERIAL_MODULES = [MatProgressSpinnerModule]
@Component({
  selector: 'app-instrumentos-list',
  standalone: true,
  imports: [MATERIAL_MODULES,TablaGenericaComponent,CommonModule],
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
                [addButtonText]="'Agregar Instrumentos'"
                [searchPlaceholder]="'Buscar Instrumentos'"
                [actions]="actions"
                (add)="openAddEditInstrumentos()"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)">
              </app-tabla-generica>
            </ng-template>
          </div>


  `,
})
export default class InstrumentosListComponent  implements OnInit {



  isLoading: boolean = true;
  columns: ColumnConfig<InstrumentosEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Instrumentos' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Instrumentos: InstrumentosEntity) => this.openAddEditInstrumentos(Instrumentos.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Instrumentos: InstrumentosEntity) => this.onDeleteInstrumentos(Instrumentos) },
    { icon: 'visibility', tooltip: 'Ver', action: (Instrumentos: InstrumentosEntity) => this.onViewInstrumentos(Instrumentos) },
  ]

  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<InstrumentosEntity>;
  dataSource: MatTableDataSource<InstrumentosEntity> = new MatTableDataSource<InstrumentosEntity>([]);


  private _getInstrumentosUseCase = inject(GetInstrumentosUseCase);
  private _deleteInstrumentosUseCase = inject(DeleteInstrumentoUseCase);
  private _getInstrumentosByIdUseCase = inject(GetInstrumentosByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getInstrumentosUseCase.execute().subscribe({
      next: (Instrumentos: InstrumentosEntity[]) => {
        this.dataSource.data = Instrumentos;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditInstrumentos(id?: string): void {
    const dialogRef = this._dialog.open(ModalInstrumentosComponent, {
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


  onDeleteInstrumentos(Instrumentos: InstrumentosEntity) {
    console.log(Instrumentos.nombre);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Instrumentos:  "${Instrumentos.nombre}"`,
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
        this.deleteCfp(Instrumentos.id);
      }
    });
  }
  deleteCfp(InstrumentosId: string) {
    this._deleteInstrumentosUseCase.execute(InstrumentosId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Instrumentos ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Instrumentos", error);
        Swal.fire('Error', 'No se pudo eliminar el Instrumentos. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewInstrumentos(Instrumentos: InstrumentosEntity) {
    this._getInstrumentosByIdUseCase.execute(Instrumentos.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (InstrumentosDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Instrumentos',
            entity: InstrumentosDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre', label: 'Nombre Instrumentos' },
            ]
          }
        });
      },
      error: (error) => {
        console.error('Error al obtener detalles del Usuario', error);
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
