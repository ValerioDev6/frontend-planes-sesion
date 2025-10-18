import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { FirmaEntity } from '../../../../core/domain/entities/firma.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteFirmaUseCase, GetFirmaByIdUseCase, GetFirmasUseCase } from '../../../../core/aplication/use-cases/firma';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { ModalFirmalComponent } from '../../components/modal-firmal/modal-firmal.component';


const MATERIAL_MODULES = [MatProgressSpinnerModule]

@Component({
  selector: 'app-firma-list',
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
                [addButtonText]="'Agregar Firmas'"
                [searchPlaceholder]="'Buscar Firmas'"
                [actions]="actions"
                (add)="openAddEditFirmaes()"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)">
              </app-tabla-generica>
            </ng-template>
          </div>

  `,
})
export default class FirmaListComponent implements OnInit {
  isLoading: boolean = true;
  columns: ColumnConfig<FirmaEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'fecha_firma', header: 'Estado Firma' },
    { name: 'nombre_personal', header: 'Nombre Personal' },
    { name: 'firma_url', header: 'Firma' },
    { name: 'sello_url', header: 'Sello' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (Firmaes: FirmaEntity) => this.openAddEditFirmaes(Firmaes.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (Firmaes: FirmaEntity) => this.onDeleteFirmaes(Firmaes) },
    { icon: 'visibility', tooltip: 'Ver', action: (Firmaes: FirmaEntity) => this.onViewFirmaes(Firmaes) },
  ]

  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<FirmaEntity>;
  dataSource: MatTableDataSource<FirmaEntity> = new MatTableDataSource<FirmaEntity>([]);


  private _getFirmaesUseCase = inject(GetFirmasUseCase);
  private _deleteFirmaesUseCase = inject(DeleteFirmaUseCase);
  private _getFirmaesByIdUseCase = inject(GetFirmaByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getFirmaesUseCase.execute().subscribe({
      next: (Firmaes: FirmaEntity[]) => {
        this.dataSource.data = Firmaes;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditFirmaes(id?: string): void {
    const dialogRef = this._dialog.open(ModalFirmalComponent, {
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


  onDeleteFirmaes(Firmaes: FirmaEntity) {

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Firmaes:  "${Firmaes.id}"`,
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
        this.deleteCfp(Firmaes.id);
      }
    });
  }
  deleteCfp(FirmaesId: string) {
    this._deleteFirmaesUseCase.execute(FirmaesId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Firmaes ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Firmaes", error);
        Swal.fire('Error', 'No se pudo eliminar el Firmaes. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewFirmaes(Firmaes: FirmaEntity) {
    this._getFirmaesByIdUseCase.execute(Firmaes.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (FirmaesDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Firmaes',
            entity: FirmaesDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'fecha_firma', label: 'Estado Firma' },
              { key: 'nombre_personal', label: 'Nombre Personal' },
              { key: 'firma_url', label: 'Firma' },
              { key: 'sello_url', label: 'Sello' },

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
