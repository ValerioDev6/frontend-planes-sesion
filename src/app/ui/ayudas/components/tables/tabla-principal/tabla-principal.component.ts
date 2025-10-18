import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { AyudaEntity } from '../../../../../core/domain/entities/ayuda.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DelteAyudaUseCase, GetAyudaByIdUseCase, GetAyudasUseCase } from '../../../../../core/aplication/use-cases/ayudas';
import { MatDialog } from '@angular/material/dialog';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { ModalPrincipalComponent } from '../../modals/modal-principal/modal-principal.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';
const MATERIAL_MODULES = [MatProgressSpinnerModule]
@Component({
  selector: 'app-tabla-principal',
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
          [addButtonText]="'Agregar ayuda'"
          [searchPlaceholder]="'Buscar ayuda'"
          [actions]="actions"
          (add)="openAddEditAyuda()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>
  `,
})
export class TablaPrincipalComponent implements OnInit, OnDestroy {
  private unsubscribe$ = new Subject<void>();
  isLoading: boolean = true;

  columns: ColumnConfig<AyudaEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre_estrategia', header: 'Nombre Estrategia' },
    { name: 'nombre_medios', header: 'Medios' },
    { name: 'nombre_metodologia', header: 'Metodologias'}
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (ayuda: AyudaEntity) => this.openAddEditAyuda(ayuda.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (ayuda: AyudaEntity) => this.onDeleteAyuda(ayuda) },
    { icon: 'visibility', tooltip: 'Ver', action: (ayuda: AyudaEntity) => this.onViewAyuda(ayuda) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<AyudaEntity>;
  dataSource: MatTableDataSource<AyudaEntity> = new MatTableDataSource<AyudaEntity>([]);

  private _getAyudaUseCase = inject(GetAyudasUseCase);
  private _deleteAyudaUseCase = inject(DelteAyudaUseCase);
  private _getAyudaByIdUseCase = inject(GetAyudaByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getAyudaUseCase.execute().subscribe({
      next: (ayuda: AyudaEntity[]) => {
        this.dataSource.data = ayuda;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar las ayudas", error);
        this.isLoading = false;
      }
    })
  }

  openAddEditAyuda(id?: string): void {
    const dialogRef = this._dialog.open(ModalPrincipalComponent, {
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

  onDeleteAyuda(ayuda: AyudaEntity) {

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la ayuda con codigo:  "${ayuda.id}"`,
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
        this.deleteAyuda(ayuda.id);
      }
    });
  }
  deleteAyuda(ayudaId: string) {
    this._deleteAyudaUseCase.execute(ayudaId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'La ayuda ha sido eliminado con éxito.',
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
  onViewAyuda(ayuda: AyudaEntity) {
     this._getAyudaByIdUseCase.execute(ayuda.id)
     .pipe(takeUntil(this.unsubscribe$))
     .subscribe({
       next: (ayudaDetallada) => {
         this._dialog.open(ModalGenericoComponent, {
           width: '550px',
           data: {
             title: 'Detalles de las ayudas',
             entity: ayudaDetallada,
             fields: [
               { key: 'id', label: 'ID' },
               { key: 'nombre_estrategia', label: 'Estrategias' },
               { key: 'nombre_medios', label: 'Medios Aplicados' },
               { key: 'nombre_metodologia', label: 'Metodologias Aplicadas' },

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
