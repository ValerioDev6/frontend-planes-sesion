import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import { CommonModule } from '@angular/common';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { ActividadesEntity } from '../../../../core/domain/entities/plan-sesion/actividades.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteActividadesUseCase, GetActividadesByIdUseCase, GetActividadesUseCase } from '../../../../core/aplication/use-cases/actividades';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { ModalActividadesComponent } from '../../components/modal-actividades/modal-actividades.component';
import Swal from 'sweetalert2';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
const MATERIAL_MODULES = [
  MatProgressSpinnerModule
]
@Component({
  selector: 'app-actividades-list',
  standalone: true,
  imports: [TablaGenericaComponent , MATERIAL_MODULES, CommonModule],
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
          [addButtonText]="'Agregar Actividades'"
          [searchPlaceholder]="'Buscar Actividades'"
          [actions]="actions"
          (add)="openAddEditActividades()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>




  `,
})
export default class ActividadesListComponent implements OnInit, OnDestroy
{

  isLoading: boolean = true;

  columns: ColumnConfig<ActividadesEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Actividad' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Actividades: ActividadesEntity) => this.openAddEditActividades(Actividades.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Actividades: ActividadesEntity) => this.onDeleteActividades(Actividades) },
    { icon: 'visibility', tooltip: 'Ver', action: (Actividades: ActividadesEntity) => this.onViewActividades(Actividades) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<ActividadesEntity>;
  dataSource: MatTableDataSource<ActividadesEntity> = new MatTableDataSource<ActividadesEntity>([]);

  private _getActividadesUseCase = inject(GetActividadesUseCase);
  private _deleteActividadesUseCase = inject(DeleteActividadesUseCase);
  private _getActividadesByIdUseCase = inject(GetActividadesByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);
  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getActividadesUseCase.execute().subscribe({
      next: (Actividades: ActividadesEntity[]) => {
        this.dataSource.data = Actividades;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }

  openAddEditActividades(id?: string): void {
    const dialogRef = this._dialog.open(ModalActividadesComponent, {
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

  onDeleteActividades(Actividades: ActividadesEntity) {

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar el Actividades:  "${Actividades.nombre}"`,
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
        this.deleteCfp(Actividades.id);
      }
    });
  }
  deleteCfp(ActividadesId: string) {
    this._deleteActividadesUseCase.execute(ActividadesId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Actividades ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Actividades", error);
        Swal.fire('Error', 'No se pudo eliminar el Actividades. Por favor, intente de nuevo.', 'error');
      }
    });
  }
  onViewActividades(Actividades: ActividadesEntity) {
    this._getActividadesByIdUseCase.execute(Actividades.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (ActividadesDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles de la Escuela',
            entity: ActividadesDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'usuario', label: 'Nombre Actividades' },
              { key: 'nombre_cfp', label: 'Nombre CFP' },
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
