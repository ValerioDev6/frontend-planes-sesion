import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { SemestreEntity } from '../../../../../core/domain/entities/semestre.entity';
import { MatTableDataSource } from '@angular/material/table';
import { Subject, takeUntil } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { DeleteSemestreUseCase, GetSemestreByIdUseCase, GetSemestresUseCase } from '../../../../../core/aplication/use-cases/semestre';
import { ModalSemestreComponent } from '../../modals/modal-semestre/modal-semestre.component';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
const MATERIAL_MODULES = [MatProgressSpinnerModule]
@Component({
  selector: 'app-table-semestre',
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
            [addButtonText]="'Agregar semestre'"
            [searchPlaceholder]="'Buscar semestre'"
            [actions]="actions"
            (add)="openAddEditSemestre()"
            (pageChange)="onPageChange($event)"
            (sortChange)="onSortChange($event)">
          </app-tabla-generica>
        </ng-template>
      </div>


  `,
})
export class TableSemestreComponent implements OnInit{


  isLoading: boolean = true;
  columns: ColumnConfig<SemestreEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre_semestre', header: 'Nombre Semestre' },
    { name: 'nombre_carrera', header: 'Nombre Carrera' }
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (semestre: SemestreEntity) => this.openAddEditSemestre(semestre.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (semestre: SemestreEntity) => this.onDeleteSemestre(semestre) },
    { icon: 'visibility', tooltip: 'Ver', action: (semestre: SemestreEntity) => this.onViewSemestre(semestre) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<SemestreEntity>;
  dataSource: MatTableDataSource<SemestreEntity> = new MatTableDataSource<SemestreEntity>([]);

  private _getSemestreUseCase = inject(GetSemestresUseCase);
  private _deleteSemestreUseCase = inject(DeleteSemestreUseCase);
  private _getSemestreByIdUseCase = inject(GetSemestreByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getSemestreUseCase.execute().subscribe({
      next: (Semestre: SemestreEntity[]) => {
        this.dataSource.data = Semestre;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditSemestre(id?: string): void {
    const dialogRef = this._dialog.open(ModalSemestreComponent, {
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


  onDeleteSemestre(Semestre: SemestreEntity) {
    console.log(Semestre.nombre_carrera);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Semestre:  "${Semestre.nombre_semestre}"`,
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
        this.deleteCfp(Semestre.id);
      }
    });
  }
  deleteCfp(SemestreId: string) {
    this._deleteSemestreUseCase.execute(SemestreId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Semestre ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Semestre", error);
        Swal.fire('Error', 'No se pudo eliminar el Semestre. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewSemestre(Semestre: SemestreEntity) {
    this._getSemestreByIdUseCase.execute(Semestre.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (SemestreDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles de la Semestre',
            entity: SemestreDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre_semestre', label: 'Nombre Semestre' },
              { key: 'id_carrera', label: 'ID Carrera' },
              { key: 'nombre_carrera', label: 'Nombre Carrera' },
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
