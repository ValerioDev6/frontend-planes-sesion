import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import { Subject, takeUntil } from 'rxjs';
import { EquiposEntity } from '../../../../core/domain/entities/recursos/equipos.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteEquipoUseCase, GetEquiposByIdUseCase, GetEquiposUseCase } from '../../../../core/aplication/use-cases/equipos';
import { MatDialog } from '@angular/material/dialog';
import { ModalEquiposComponent } from '../../components/modals/modal-equipos/modal-equipos.component';
import Swal from 'sweetalert2';


const MATERIAL_MODULES = [MatProgressSpinnerModule]

@Component({
  selector: 'app-equipos-list',
  standalone: true,
  imports: [MATERIAL_MODULES, TablaGenericaComponent,CommonModule],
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
                [addButtonText]="'Agregar Equipos'"
                [searchPlaceholder]="'Buscar Equipos'"
                [actions]="actions"
                (add)="openAddEditEquipos()"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)">
              </app-tabla-generica>
            </ng-template>
          </div>



  `,
})
export default class EquiposListComponent implements  OnInit {

  isLoading: boolean = true;
  columns: ColumnConfig<EquiposEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Equipos' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Equipos: EquiposEntity) => this.openAddEditEquipos(Equipos.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Equipos: EquiposEntity) => this.onDeleteEquipos(Equipos) },
    { icon: 'visibility', tooltip: 'Ver', action: (Equipos: EquiposEntity) => this.onViewEquipos(Equipos) },
  ]

  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<EquiposEntity>;
  dataSource: MatTableDataSource<EquiposEntity> = new MatTableDataSource<EquiposEntity>([]);


  private _getEquiposUseCase = inject(GetEquiposUseCase);
  private _deleteEquiposUseCase = inject(DeleteEquipoUseCase);
  private _getEquiposByIdUseCase = inject(GetEquiposByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getEquiposUseCase.execute().subscribe({
      next: (Equipos: EquiposEntity[]) => {
        this.dataSource.data = Equipos;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditEquipos(id?: string): void {
    const dialogRef = this._dialog.open(ModalEquiposComponent, {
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


  onDeleteEquipos(Equipos: EquiposEntity) {
    console.log(Equipos.nombre);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Equipos:  "${Equipos.nombre}"`,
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
        this.deleteCfp(Equipos.id);
      }
    });
  }
  deleteCfp(EquiposId: string) {
    this._deleteEquiposUseCase.execute(EquiposId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Equipos ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Equipos", error);
        Swal.fire('Error', 'No se pudo eliminar el Equipos. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewEquipos(Equipos: EquiposEntity) {
    this._getEquiposByIdUseCase.execute(Equipos.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (EquiposDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Equipos',
            entity: EquiposDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre', label: 'Nombre Equipos' },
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
