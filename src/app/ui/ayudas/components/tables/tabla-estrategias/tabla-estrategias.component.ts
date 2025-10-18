import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import { EstrategiasEntity } from '../../../../../core/domain/entities/ayudas/estrategias.entity';
import { Subject, takeUntil } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import Swal from 'sweetalert2';
import { DeleteEstrategiasUseCase, GetEstrategiasUseCase, GeyByIdEstrategiasUseCase } from '../../../../../core/aplication/use-cases/estrategias';
import { MatDialog } from '@angular/material/dialog';
import { ModalEstrategiasComponent } from '../../modals/modal-estrategias/modal-estrategias.component';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';


@Component({
  selector: 'app-tabla-estrategias',
  standalone: true,
  imports: [TablaGenericaComponent, MatProgressSpinnerModule, CommonModule],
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
          [addButtonText]="'Agregar metodologia'"
          [searchPlaceholder]="'Buscar metodologia'"
          [actions]="actions"
          (add)="openAddEditEstrategia()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>


  `
})
export class TablaEstrategiasComponent implements OnInit, OnDestroy{
  private unsubscribe$ = new Subject<void>();
  isLoading: boolean = true;

  columns: ColumnConfig<EstrategiasEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Metodologia' },

  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (estrategia: EstrategiasEntity) => this.openAddEditEstrategia(estrategia.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (estrategia: EstrategiasEntity) => this.onDeleteEstrategia(estrategia) },
    { icon: 'visibility', tooltip: 'Ver', action: (estrategia: EstrategiasEntity) => this.onViewEstrategia(estrategia) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<EstrategiasEntity>;
  dataSource: MatTableDataSource<EstrategiasEntity> = new MatTableDataSource<EstrategiasEntity>([]);

  private _getEstrategiaUseCase = inject(GetEstrategiasUseCase);
  private _deleteEstrategiaUseCase = inject(DeleteEstrategiasUseCase);
  private _getEstrategiaByIdUseCase = inject(GeyByIdEstrategiasUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;

    this._getEstrategiaUseCase.execute().subscribe({
      next: (estrategia: EstrategiasEntity[]) => {
        this.dataSource.data = estrategia;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar las estrategias", error);
        this.isLoading = false;
      }
    })
  }

  openAddEditEstrategia(id?: string): void {
    const dialogRef = this._dialog.open(ModalEstrategiasComponent, {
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

  onDeleteEstrategia(estrategia: EstrategiasEntity) {

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la ayuda con codigo:  "${estrategia.nombre}"`,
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
        this.deleteMetodologia(estrategia.id);
      }
    });
  }
  deleteMetodologia(estrategiaId: string) {
    this._deleteEstrategiaUseCase.execute(estrategiaId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'La estrategia ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar la ayuda", error);
        Swal.fire('Error', 'No se pudo eliminar la ayuda. Por favor, intente de nuevo.', 'error');
      }
    });
  }
  onViewEstrategia(estrategia: EstrategiasEntity) {
     this._getEstrategiaByIdUseCase.execute(estrategia.id)
     .pipe(takeUntil(this.unsubscribe$))
     .subscribe({
       next: (ayudaDetallada) => {
         this._dialog.open(ModalGenericoComponent, {
           width: '550px',
           data: {
             title: 'Detalles de las estrategias',
             entity: ayudaDetallada,
             fields: [
               { key: 'id', label: 'ID' },
               { key: 'nombre', label: 'Nombre' },
              ]
           }
         });
       },
       error: (error) => {
         console.error('Error al obtener detalles de las ayudas', error);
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
