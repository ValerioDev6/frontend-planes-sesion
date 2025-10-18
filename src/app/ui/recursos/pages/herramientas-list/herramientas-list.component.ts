import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import { Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { HerramientasEntity } from '../../../../core/domain/entities/recursos/herramientas.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteHerramientaUseCase, GetHerramientaByIdUseCase, GetHerramientasUseCase } from '../../../../core/aplication/use-cases/herramientas';
import { MatDialog } from '@angular/material/dialog';
import { ModalHerramientasComponent } from '../../components/modals/modal-herramientas/modal-herramientas.component';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
const MATERIAL_MODULES = [MatProgressSpinnerModule]

@Component({
  selector: 'app-herramientas-list',
  standalone: true,
  imports: [MATERIAL_MODULES,TablaGenericaComponent, CommonModule],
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
                [addButtonText]="'Agregar Herramientas'"
                [searchPlaceholder]="'Buscar Herramientas'"
                [actions]="actions"
                (add)="openAddEditHerramientas()"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)">
              </app-tabla-generica>
            </ng-template>
          </div>

  `,
})
export default class HerramientasListComponent implements OnInit {

  isLoading: boolean = true;
  columns: ColumnConfig<HerramientasEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Herramientas' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Herramientas: HerramientasEntity) => this.openAddEditHerramientas(Herramientas.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Herramientas: HerramientasEntity) => this.onDeleteHerramientas(Herramientas) },
    { icon: 'visibility', tooltip: 'Ver', action: (Herramientas: HerramientasEntity) => this.onViewHerramientas(Herramientas) },
  ]

  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<HerramientasEntity>;
  dataSource: MatTableDataSource<HerramientasEntity> = new MatTableDataSource<HerramientasEntity>([]);


  private _getHerramientasUseCase = inject(GetHerramientasUseCase);
  private _deleteHerramientasUseCase = inject(DeleteHerramientaUseCase);
  private _getHerramientasByIdUseCase = inject(GetHerramientaByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getHerramientasUseCase.execute().subscribe({
      next: (Herramientas: HerramientasEntity[]) => {
        this.dataSource.data = Herramientas;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditHerramientas(id?: string): void {
    const dialogRef = this._dialog.open(ModalHerramientasComponent, {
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


  onDeleteHerramientas(Herramientas: HerramientasEntity) {
    console.log(Herramientas.nombre);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Herramientas:  "${Herramientas.nombre}"`,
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
        this.deleteCfp(Herramientas.id);
      }
    });
  }
  deleteCfp(HerramientasId: string) {
    this._deleteHerramientasUseCase.execute(HerramientasId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Herramientas ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Herramientas", error);
        Swal.fire('Error', 'No se pudo eliminar el Herramientas. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewHerramientas(Herramientas: HerramientasEntity) {
    this._getHerramientasByIdUseCase.execute(Herramientas.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (HerramientasDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Herramientas',
            entity: HerramientasDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre', label: 'Nombre Herramientas' },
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
