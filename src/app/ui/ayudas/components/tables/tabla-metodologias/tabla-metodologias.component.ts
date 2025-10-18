import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { MetodologiasEntity } from '../../../../../core/domain/entities/ayudas/metodologias.entity';
import { MatTableDataSource } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import { DeleteMetodologiaUseCase, GetMetodologiaByIdUseCase, GetMetodologiasUseCase } from '../../../../../core/aplication/use-cases/metodologias';
import { MatDialog } from '@angular/material/dialog';
import { ModalMetodologiasComponent } from '../../modals/modal-metodologias/modal-metodologias.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';


@Component({
  selector: 'app-tabla-metodologias',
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
          (add)="openAddEditMetodologia()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>
  `,
})
export class TablaMetodologiasComponent implements OnInit,OnDestroy {
  private unsubscribe$ = new Subject<void>();
  isLoading: boolean = true;

  columns: ColumnConfig<MetodologiasEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Metodologia' },

  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (metodologia: MetodologiasEntity) => this.openAddEditMetodologia(metodologia.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (metodologia: MetodologiasEntity) => this.onDeleteMetodologia(metodologia) },
    { icon: 'visibility', tooltip: 'Ver', action: (metodologia: MetodologiasEntity) => this.onViewMetodologia(metodologia) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<MetodologiasEntity>;
  dataSource: MatTableDataSource<MetodologiasEntity> = new MatTableDataSource<MetodologiasEntity>([]);

  private _getMetdologiaUseCase = inject(GetMetodologiasUseCase);
  private _deleteMetdologiaUseCase = inject(DeleteMetodologiaUseCase);
  private _getMetdologiaByIdUseCase = inject(GetMetodologiaByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;

    this._getMetdologiaUseCase.execute().subscribe({
      next: (metodologia: MetodologiasEntity[]) => {
        this.dataSource.data = metodologia;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar las metodologias", error);
        this.isLoading = false;
      }
    })
  }

  openAddEditMetodologia(id?: string): void {
    const dialogRef = this._dialog.open(ModalMetodologiasComponent, {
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

  onDeleteMetodologia(metodologia: MetodologiasEntity) {

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la ayuda con codigo:  "${metodologia.nombre}"`,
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
        this.deleteMetodologia(metodologia.id);
      }
    });
  }
  deleteMetodologia(metodologiaId: string) {
    this._deleteMetdologiaUseCase.execute(metodologiaId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'La metodologia ha sido eliminado con éxito.',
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
  onViewMetodologia(metodologia: MetodologiasEntity) {
     this._getMetdologiaByIdUseCase.execute(metodologia.id)
     .pipe(takeUntil(this.unsubscribe$))
     .subscribe({
       next: (ayudaDetallada) => {
         this._dialog.open(ModalGenericoComponent, {
           width: '550px',
           data: {
             title: 'Detalles de las Metodologias',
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
