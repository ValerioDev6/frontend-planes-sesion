import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import { Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { MaquinasEntity } from '../../../../core/domain/entities/recursos/maquinas.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteMaquinaUseCase, GetMaquinaByIdUseCase, GetMaquinasUseCase } from '../../../../core/aplication/use-cases/maquinas';
import { MatDialog } from '@angular/material/dialog';
import { ModalMaquinasComponent } from '../../components/modals/modal-maquinas/modal-maquinas.component';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';


const MATERIAL_MODULES = [MatProgressSpinnerModule]

@Component({
  selector: 'app-maquinas-list',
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
                [addButtonText]="'Agregar Maquinas'"
                [searchPlaceholder]="'Buscar Maquinas'"
                [actions]="actions"
                (add)="openAddEditMaquinas()"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)">
              </app-tabla-generica>
            </ng-template>
          </div>


  `,
})
export default class MaquinasListComponent implements OnInit{
  isLoading: boolean = true;
  columns: ColumnConfig<MaquinasEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Maquinas' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Maquinas: MaquinasEntity) => this.openAddEditMaquinas(Maquinas.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Maquinas: MaquinasEntity) => this.onDeleteMaquinas(Maquinas) },
    { icon: 'visibility', tooltip: 'Ver', action: (Maquinas: MaquinasEntity) => this.onViewMaquinas(Maquinas) },
  ]

  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<MaquinasEntity>;
  dataSource: MatTableDataSource<MaquinasEntity> = new MatTableDataSource<MaquinasEntity>([]);


  private _getMaquinasUseCase = inject(GetMaquinasUseCase);
  private _deleteMaquinasUseCase = inject(DeleteMaquinaUseCase);
  private _getMaquinasByIdUseCase = inject(GetMaquinaByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getMaquinasUseCase.execute().subscribe({
      next: (Maquinas: MaquinasEntity[]) => {
        this.dataSource.data = Maquinas;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditMaquinas(id?: string): void {
    const dialogRef = this._dialog.open(ModalMaquinasComponent, {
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


  onDeleteMaquinas(Maquinas: MaquinasEntity) {
    console.log(Maquinas.nombre);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Maquinas:  "${Maquinas.nombre}"`,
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
        this.deleteCfp(Maquinas.id);
      }
    });
  }
  deleteCfp(MaquinasId: string) {
    this._deleteMaquinasUseCase.execute(MaquinasId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Maquinas ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Maquinas", error);
        Swal.fire('Error', 'No se pudo eliminar el Maquinas. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewMaquinas(Maquinas: MaquinasEntity) {
    this._getMaquinasByIdUseCase.execute(Maquinas.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (MaquinasDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Maquinas',
            entity: MaquinasDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre', label: 'Nombre Maquinas' },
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
