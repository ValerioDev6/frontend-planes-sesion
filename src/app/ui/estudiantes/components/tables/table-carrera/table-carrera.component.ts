import { ChangeDetectorRef, Component, OnInit, ViewChild, inject } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import { CarreraEntity } from '../../../../../core/domain/entities/carrera.entity';
import { MatTableDataSource } from '@angular/material/table';
import { GetCarrerasUseCase } from '../../../../../core/aplication/use-cases/carreras/get-ayudas.use-case';
import { DeleteCarreraUseCase } from '../../../../../core/aplication/use-cases/carreras/delete-carrera.use-case';
import { GetCarreraByIdUseCase } from '../../../../../core/aplication/use-cases/carreras/get-carreraById.use-case';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { ModalCarreraComponent } from '../../modals/modal-carrera/modal-carrera.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';
const MATERIAL_MODULES = [MatProgressSpinnerModule];

@Component({
  selector: 'app-table-carrera',
  standalone: true,
  imports: [MATERIAL_MODULES, TablaGenericaComponent, CommonModule],
  template: `
    <div class="bg-[#FFFFFF] p-4 rounded-xl relative min-h-[400px]">
      <ng-container *ngIf="isLoading; else tableContent">
        <div class="absolute inset-0 flex items-center justify-center bg-white">
          <div class="flex flex-col items-center">
            <mat-spinner diameter="64"></mat-spinner>
            <p class="mt-4 text-2xl font-semibold text-gray-700">
              Cargando datos espere...
            </p>
          </div>
        </div>
      </ng-container>

      <ng-template #tableContent>
        <app-tabla-generica
          [columns]="columns"
          [dataSource]="dataSource"
          [addButtonText]="'Agregar Carrera'"
          [searchPlaceholder]="'Buscar Carrera'"
          [actions]="actions"
          (add)="openAddEditCarrera()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)"
        >
        </app-tabla-generica>
      </ng-template>
    </div>
  `,
})
export class TableCarreraComponent implements OnInit {
  isLoading: boolean = true;

  columns: ColumnConfig<CarreraEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre_carrera', header: 'Nombre Carrera' },
    { name: 'nombre_escuela', header: 'Nombre Escuela' },
  ];

  actions = [
    {
      icon: 'edit',
      tooltip: 'Editar',
      action: (carrera: CarreraEntity) => this.openAddEditCarrera(carrera.id),
    },
    {
      icon: 'delete',
      tooltip: 'Eliminar',
      action: (carrera: CarreraEntity) => this.onDeleteCarrera(carrera),
    },
    {
      icon: 'visibility',
      tooltip: 'Ver',
      action: (carrera: CarreraEntity) => this.onViewCarrera(carrera),
    },
  ];
  @ViewChild(TablaGenericaComponent)
  tablaGenerica!: TablaGenericaComponent<CarreraEntity>;
  dataSource: MatTableDataSource<CarreraEntity> =
    new MatTableDataSource<CarreraEntity>([]);

  private _getCarreraUseCase = inject(GetCarrerasUseCase);
  private _deleteCarreraUseCase = inject(DeleteCarreraUseCase);
  private _getCarreraByIdUseCase = inject(GetCarreraByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);
  private unsubscribe$ = new Subject<void>();
  ngOnInit(): void {
    this.loadDataSource();
  }
  loadDataSource() {
    this.isLoading = true;
    this._getCarreraUseCase.execute().subscribe({
      next: (Carrera: CarreraEntity[]) => {
        this.dataSource.data = Carrera;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar usuarios', error);
        this.isLoading = false;
      },
    });
  }
  openAddEditCarrera(id?: string): void {
    const dialogRef = this._dialog.open(ModalCarreraComponent, {
      width: '550px',
      disableClose: true,
      data: { id: id },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadDataSource();
      }
    });
  }

  onDeleteCarrera(Carrera: CarreraEntity) {
    console.log(Carrera.nombre_carrera);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Carrera:  "${Carrera.nombre_carrera}"`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar',
      customClass: {
        title: 'text-lg font-bold text-gray-800',
        cancelButton:
          'bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md focus:outline-none focus:ring focus:border-red-500',
        confirmButton:
          'bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md focus:outline-none focus:ring focus:border-blue-500',
      },
    }).then((result) => {
      if (result.isConfirmed) {
        this.deleteCfp(Carrera.id);
      }
    });
  }
  deleteCfp(CarreraId: string) {
    this._deleteCarreraUseCase.execute(CarreraId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Carrera ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false,
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error('Error al eliminar el Carrera', error);
        Swal.fire(
          'Error',
          'No se pudo eliminar el Carrera. Por favor, intente de nuevo.',
          'error'
        );
      },
    });
  }

  onViewCarrera(Carrera: CarreraEntity) {
    this._getCarreraByIdUseCase
      .execute(Carrera.id)
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe({
        next: (CarreraDetallado) => {
          this._dialog.open(ModalGenericoComponent, {
            width: '550px',
            data: {
              title: 'Detalles de la Carrera',
              entity: CarreraDetallado,
              fields: [
                { key: 'id', label: 'ID' },
                { key: 'nombre_carrera', label: 'Nombre Carrera' },
                { key: 'id_escuela', label: 'ID Escuela' },
                { key: 'nombre_escuela', label: 'Nombre Escuela' },
              ],
            },
          });
        },
        error: (error) => {
          console.error('Error al obtener detalles del Usuario', error);
        },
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
