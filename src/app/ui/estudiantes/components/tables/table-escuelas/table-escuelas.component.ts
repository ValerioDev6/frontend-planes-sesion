import { ChangeDetectorRef, Component, OnInit, ViewChild, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import Swal from 'sweetalert2';
import { EscuelaEntity } from '../../../../../core/domain/entities/escuela.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteEscuelaUseCase, GetEscuelaByIdUseCase, GetEscuelaUseCase } from '../../../../../core/aplication/use-cases/escuelas';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { ModalEscuelaComponent } from '../../modals/modal-escuela/modal-escuela.component';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';
const MATERIAL_MODULES = [MatProgressSpinnerModule]
@Component({
  selector: 'app-table-escuelas',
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
          [addButtonText]="'Agregar escuela'"
          [searchPlaceholder]="'Buscar escuela'"
          [actions]="actions"
          (add)="openAddEditEscuela()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>

  `,
})
export class TableEscuelasComponent implements OnInit{
  isLoading: boolean = true;

  columns: ColumnConfig<EscuelaEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre escuela' },
    { name: 'nombre_cfp', header: 'Nombre CFP' }
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (escuela: EscuelaEntity) => this.openAddEditEscuela(escuela.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (escuela: EscuelaEntity) => this.onDeleteEscuela(escuela) },
    { icon: 'visibility', tooltip: 'Ver', action: (escuela: EscuelaEntity) => this.onViewEscuela(escuela) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<EscuelaEntity>;
  dataSource: MatTableDataSource<EscuelaEntity> = new MatTableDataSource<EscuelaEntity>([]);

  private _getEscuelaUseCase = inject(GetEscuelaUseCase);
  private _deleteEscuelaUseCase = inject(DeleteEscuelaUseCase);
  private _getEscuelaByIdUseCase = inject(GetEscuelaByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getEscuelaUseCase.execute().subscribe({
      next: (Escuela: EscuelaEntity[]) => {
        this.dataSource.data = Escuela;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditEscuela(id?: string): void {
    const dialogRef = this._dialog.open(ModalEscuelaComponent, {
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

  onDeleteEscuela(Escuela: EscuelaEntity) {
    console.log(Escuela.nombre);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Escuela:  "${Escuela.nombre}"`,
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
        this.deleteCfp(Escuela.id);
      }
    });
  }
  deleteCfp(EscuelaId: string) {
    this._deleteEscuelaUseCase.execute(EscuelaId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Escuela ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Escuela", error);
        Swal.fire('Error', 'No se pudo eliminar el Escuela. Por favor, intente de nuevo.', 'error');
      }
    });
  }
  onViewEscuela(Escuela: EscuelaEntity) {
    this._getEscuelaByIdUseCase.execute(Escuela.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (EscuelaDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles de la Escuela',
            entity: EscuelaDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre', label: 'Nombre Escuela' },
              { key: 'id_cfp', label: 'ID CFP' },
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
