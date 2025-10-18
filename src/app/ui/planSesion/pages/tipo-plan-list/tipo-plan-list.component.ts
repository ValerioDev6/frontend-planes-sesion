import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { TipoPlanEntity } from '../../../../core/domain/entities/plan-sesion/tipo-plan.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteTipoPlanesUseCase, GetTipoPlanesByIdUseCase, GetTipoPlanesUseCase } from '../../../../core/aplication/use-cases/tipos-plan';
import { Subject, takeUntil } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { ModalTipoPlanComponent } from '../../components/modal-tipo-plan/modal-tipo-plan.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
const MATERIAL_MODULES = [
  MatProgressSpinnerModule
]

@Component({
  selector: 'app-tipo-plan-list',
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
          [addButtonText]="'Agregar TipoPlan'"
          [searchPlaceholder]="'Buscar TipoPlan'"
          [actions]="actions"
          (add)="openAddEditTipoPlan()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>
  `,
})
export default class TipoPlanListComponent implements OnInit, OnDestroy{


  isLoading: boolean = true;

  columns: ColumnConfig<TipoPlanEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Tipo plan' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (TipoPlan: TipoPlanEntity) => this.openAddEditTipoPlan(TipoPlan.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (TipoPlan: TipoPlanEntity) => this.onDeleteTipoPlan(TipoPlan) },
    { icon: 'visibility', tooltip: 'Ver', action: (TipoPlan: TipoPlanEntity) => this.onViewTipoPlan(TipoPlan) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<TipoPlanEntity>;
  dataSource: MatTableDataSource<TipoPlanEntity> = new MatTableDataSource<TipoPlanEntity>([]);

  private _getTipoPlanUseCase = inject(GetTipoPlanesUseCase);
  private _deleteTipoPlanUseCase = inject(DeleteTipoPlanesUseCase);
  private _getTipoPlanByIdUseCase = inject(GetTipoPlanesByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);
  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getTipoPlanUseCase.execute().subscribe({
      next: (TipoPlan: TipoPlanEntity[]) => {
        this.dataSource.data = TipoPlan;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }

  openAddEditTipoPlan(id?: string): void {
    const dialogRef = this._dialog.open(ModalTipoPlanComponent, {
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

  onDeleteTipoPlan(TipoPlan: TipoPlanEntity) {

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar el TipoPlan:  "${TipoPlan.nombre}"`,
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
        this.deleteCfp(TipoPlan.id);
      }
    });
  }
  deleteCfp(TipoPlanId: string) {
    this._deleteTipoPlanUseCase.execute(TipoPlanId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El TipoPlan ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
       this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el TipoPlan", error);
        Swal.fire('Error', 'No se pudo eliminar el TipoPlan. Por favor, intente de nuevo.', 'error');
      }
    });
  }
  onViewTipoPlan(TipoPlan: TipoPlanEntity) {
    this._getTipoPlanByIdUseCase.execute(TipoPlan.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (TipoPlanDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
             title: 'Detalles de la Escuela',
            entity: TipoPlanDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'usuario', label: 'Nombre TipoPlan' },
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
