import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { OtrosEntity } from '../../../../core/domain/entities/recursos/otros.entity';
import { Subject, takeUntil } from 'rxjs';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteOtrosUseCase, GetOtroByIdUseCase, GetOtrosUseCase } from '../../../../core/aplication/use-cases/otros';
import { MatDialog } from '@angular/material/dialog';
import { ModalOtrosComponent } from '../../components/modals/modal-otros/modal-otros.component';
import Swal from 'sweetalert2';


const MATERIAL_MODULES = [MatProgressSpinnerModule]

@Component({
  selector: 'app-otros-list',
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
                [addButtonText]="'Agregar Otros'"
                [searchPlaceholder]="'Buscar Otros'"
                [actions]="actions"
                (add)="openAddEditOtros()"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)">
              </app-tabla-generica>
            </ng-template>
          </div>
  `,
})
export default class OtrosListComponent implements OnInit {

  isLoading: boolean = true;
  columns: ColumnConfig<OtrosEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Otros' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Otros: OtrosEntity) => this.openAddEditOtros(Otros.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Otros: OtrosEntity) => this.onDeleteOtros(Otros) },
    { icon: 'visibility', tooltip: 'Ver', action: (Otros: OtrosEntity) => this.onViewOtros(Otros) },
  ]

  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<OtrosEntity>;
  dataSource: MatTableDataSource<OtrosEntity> = new MatTableDataSource<OtrosEntity>([]);


  private _getOtrosUseCase = inject(GetOtrosUseCase);
  private _deleteOtrosUseCase = inject(DeleteOtrosUseCase);
  private _getOtrosByIdUseCase = inject(GetOtroByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getOtrosUseCase.execute().subscribe({
      next: (Otros: OtrosEntity[]) => {
        this.dataSource.data = Otros;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditOtros(id?: string): void {
    const dialogRef = this._dialog.open(ModalOtrosComponent, {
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


  onDeleteOtros(Otros: OtrosEntity) {
    console.log(Otros.nombre);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Otros:  "${Otros.nombre}"`,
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
        this.deleteCfp(Otros.id);
      }
    });
  }
  deleteCfp(OtrosId: string) {
    this._deleteOtrosUseCase.execute(OtrosId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Otros ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Otros", error);
        Swal.fire('Error', 'No se pudo eliminar el Otros. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewOtros(Otros: OtrosEntity) {
    this._getOtrosByIdUseCase.execute(Otros.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (OtrosDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Otros',
            entity: OtrosDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre', label: 'Nombre Otros' },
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
