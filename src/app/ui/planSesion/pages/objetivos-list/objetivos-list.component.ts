import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ObjetivosEntity } from '../../../../core/domain/entities/plan-sesion/objetivos.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteObjetivosUseCase, GetObjetivosByIdUseCase, GetObjetivosUseCase } from '../../../../core/aplication/use-cases/objetivos';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { ModalObjetivosComponent } from '../../components/modal-objetivos/modal-objetivos.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
const MATERIAL_MODULES = [
  MatProgressSpinnerModule
]

@Component({
  selector: 'app-objetivos-list',
  standalone: true,
  imports: [TablaGenericaComponent, CommonModule, MATERIAL_MODULES],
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
          [addButtonText]="'Agregar Objetivos'"
          [searchPlaceholder]="'Buscar Objetivos'"
          [actions]="actions"
          (add)="openAddEditObjetivos()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>

  `,
})
export default class ObjetivosListComponent implements OnInit, OnDestroy {
  isLoading: boolean = true;

  columns: ColumnConfig<ObjetivosEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'descripcion', header: 'Descripcion Objetivo' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Objetivos: ObjetivosEntity) => this.openAddEditObjetivos(Objetivos.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Objetivos: ObjetivosEntity) => this.onDeleteObjetivos(Objetivos) },
    { icon: 'visibility', tooltip: 'Ver', action: (Objetivos: ObjetivosEntity) => this.onViewObjetivos(Objetivos) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<ObjetivosEntity>;
  dataSource: MatTableDataSource<ObjetivosEntity> = new MatTableDataSource<ObjetivosEntity>([]);

  private _getObjetivosUseCase = inject(GetObjetivosUseCase);
  private _deleteObjetivosUseCase = inject(DeleteObjetivosUseCase);
  private _getObjetivosByIdUseCase = inject(GetObjetivosByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);
  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getObjetivosUseCase.execute().subscribe({
      next: (Objetivos: ObjetivosEntity[]) => {
        this.dataSource.data = Objetivos;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }

  openAddEditObjetivos(id?: string): void {
    const dialogRef = this._dialog.open(ModalObjetivosComponent, {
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

  onDeleteObjetivos(Objetivos: ObjetivosEntity) {

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar el Objetivos:  "${Objetivos.descripcion}"`,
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
        this.deleteCfp(Objetivos.id);
      }
    });
  }
  deleteCfp(ObjetivosId: string) {
    this._deleteObjetivosUseCase.execute(ObjetivosId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Objetivos ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
       this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Objetivos", error);
        Swal.fire('Error', 'No se pudo eliminar el Objetivos. Por favor, intente de nuevo.', 'error');
      }
    });
  }
  onViewObjetivos(Objetivos: ObjetivosEntity) {
    this._getObjetivosByIdUseCase.execute(Objetivos.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (ObjetivosDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
             title: 'Detalles de la Escuela',
            entity: ObjetivosDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'usuario', label: 'Nombre Objetivos' },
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
