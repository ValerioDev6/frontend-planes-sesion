import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Component, OnInit, inject, ViewChild, ChangeDetectorRef, OnDestroy, } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';

const MATERIAL_MODULES = [MatProgressSpinnerModule]

import Swal from 'sweetalert2';
import { CfpEntiTy } from '../../../../core/domain/entities/cfp.entity';
import { MatTableDataSource } from '@angular/material/table';
import { GetCfpUseCase, deleteCfpUseCase, getCfpByIdUseCase } from '../../../../core/aplication/use-cases/cfp';
import { MatDialog } from '@angular/material/dialog';
import { ModalEscuelasComponent } from '../modal-escuelas/modal-escuelas.component';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
import { Subject, takeUntil } from 'rxjs';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';

@Component({
  selector: 'app-table-escuelas',
  standalone: true,
  imports: [
    TablaGenericaComponent,
    CommonModule,
    MATERIAL_MODULES,

  ],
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
          [addButtonText]="'Agregar CFP'"
          [searchPlaceholder]="'Buscar cfp'"
          [actions]="actions"
          (add)="openAddEditCfp()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>
  `,

})
export class TableEscuelasComponent implements OnInit, OnDestroy {
  private unsubscribe$ = new Subject<void>();
  isLoading: boolean = true;

  columns: ColumnConfig<CfpEntiTy>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre_cfp', header: 'Nombre CFP' },
    { name: 'nombre_direccion_zonal', header: 'Direccion Zonal' }
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (cfp: CfpEntiTy) => this.openAddEditCfp(cfp.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (cfp: CfpEntiTy) => this.onDeleteCfp(cfp) },
    { icon: 'visibility', tooltip: 'Ver', action: (cfp: CfpEntiTy) => this.onViewCfp(cfp) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<CfpEntiTy>;
  dataSource: MatTableDataSource<CfpEntiTy> = new MatTableDataSource<CfpEntiTy>([]);

  private _getCfpUseCase = inject(GetCfpUseCase);
  private _deleteCfpUseCase = inject(deleteCfpUseCase);
  private _getCfpByIdUseCase = inject(getCfpByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getCfpUseCase.execute().subscribe({
      next: (cfps: CfpEntiTy[]) => {
        this.dataSource.data = cfps;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }

  openAddEditCfp(id?: string): void {
    const dialogRef = this._dialog.open(ModalEscuelasComponent, {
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

  onDeleteCfp(cfp: CfpEntiTy) {


    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar el cfp:  "${cfp.nombre_cfp}"`,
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
        this.deleteCfp(cfp.id);
      }
    });
  }
  deleteCfp(cfpId: string) {
    this._deleteCfpUseCase.execute(cfpId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El cfp ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el usuario", error);
        Swal.fire('Error', 'No se pudo eliminar el usuario. Por favor, intente de nuevo.', 'error');
      }
    });
  }
  onViewCfp(cfp: CfpEntiTy) {
    this._getCfpByIdUseCase.execute(cfp.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (cfpDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles de la Escuela',
            entity: cfpDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre_cfp', label: 'Nombre Escuela' },
              { key: 'nombre_direccion_zonal', label: 'Nombre direccion Zonal' },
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
