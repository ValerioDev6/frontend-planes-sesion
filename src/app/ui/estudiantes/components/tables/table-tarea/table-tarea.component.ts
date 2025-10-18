import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import { TareaEntiy } from '../../../../../core/domain/entities/tarea.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteTareaUseCase, GetTareaByIdUseCase, GetTareasUseCase } from '../../../../../core/aplication/use-cases/tarea';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { ModalTareaComponent } from '../../modals/modal-tarea/modal-tarea.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';


const MATERIAL_MODULES = [MatProgressSpinnerModule]

@Component({
  selector: 'app-table-tarea',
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
              [addButtonText]="'Agregar Tarea'"
              [searchPlaceholder]="'Buscar Tarea'"
              [actions]="actions"
              (add)="openAddEditTarea()"
              (pageChange)="onPageChange($event)"
              (sortChange)="onSortChange($event)">
            </app-tabla-generica>
          </ng-template>
        </div>


  `,
})
export class TableTareaComponent implements OnInit{
  isLoading: boolean = true;
  columns: ColumnConfig<TareaEntiy>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre_tarea', header: 'Nombre Tarea' },
    { name: 'descripcion', header: 'Descripcion Tarea' },
    { name: 'nombre_materia', header: 'Nombre Materia' }
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Tarea: TareaEntiy) => this.openAddEditTarea(Tarea.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Tarea: TareaEntiy) => this.onDeleteTarea(Tarea) },
    { icon: 'visibility', tooltip: 'Ver', action: (Tarea: TareaEntiy) => this.onViewTarea(Tarea) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<TareaEntiy>;
  dataSource: MatTableDataSource<TareaEntiy> = new MatTableDataSource<TareaEntiy>([]);

  private _getTareaUseCase = inject(GetTareasUseCase);
  private _deleteTareaUseCase = inject(DeleteTareaUseCase);
  private _getTareaByIdUseCase = inject(GetTareaByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getTareaUseCase.execute().subscribe({
      next: (Tarea: TareaEntiy[]) => {
        this.dataSource.data = Tarea;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditTarea(id?: string): void {
    const dialogRef = this._dialog.open(ModalTareaComponent, {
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


  onDeleteTarea(Tarea: TareaEntiy) {
    console.log(Tarea.nombre_tarea);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Tarea:  "${Tarea.nombre_tarea}"`,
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
        this.deleteCfp(Tarea.id);
      }
    });
  }
  deleteCfp(TareaId: string) {
    this._deleteTareaUseCase.execute(TareaId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Tarea ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Tarea", error);
        Swal.fire('Error', 'No se pudo eliminar el Tarea. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewTarea(Tarea: TareaEntiy) {
    this._getTareaByIdUseCase.execute(Tarea.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (TareaDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles de la Tarea',
            entity: TareaDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre_tarea', label: 'Nombre Tarea' },
              { key: 'descripcion', label: 'Descripcion Tarea' },
              { key: 'id_materia', label: 'ID Materia' },
              { key: 'nombre_materia', label: 'Nombre Materia' },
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
