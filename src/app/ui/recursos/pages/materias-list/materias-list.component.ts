import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { MaterialesEntity } from '../../../../core/domain/entities/recursos/materiales.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteMaterialesUseCase, GetMaterialesByIdUseCase, GetMaterialesUseCase } from '../../../../core/aplication/use-cases/materiales';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { ModalMaterialesComponent } from '../../components/modals/modal-materiales/modal-materiales.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';


const MATERIAL_MODULES = [MatProgressSpinnerModule]

@Component({
  selector: 'app-materias-list',
  standalone: true,
  imports: [MATERIAL_MODULES, TablaGenericaComponent, CommonModule],
  template:  `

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
                [addButtonText]="'Agregar Materiales'"
                [searchPlaceholder]="'Buscar Materiales'"
                [actions]="actions"
                (add)="openAddEditMateriales()"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)">
              </app-tabla-generica>
            </ng-template>
          </div>

  `,
})
export default class MateriasListComponent implements OnInit{

  isLoading: boolean = true;
  columns: ColumnConfig<MaterialesEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Materiales' },
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (materiales: MaterialesEntity) => this.openAddEditMateriales(materiales.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (materiales: MaterialesEntity) => this.onDeleteMateriales(materiales) },
    { icon: 'visibility', tooltip: 'Ver', action: (materiales: MaterialesEntity) => this.onViewMateriales(materiales) },
  ]

  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<MaterialesEntity>;
  dataSource: MatTableDataSource<MaterialesEntity> = new MatTableDataSource<MaterialesEntity>([]);


  private _getMaterialesUseCase = inject(GetMaterialesUseCase);
  private _deleteMaterialesUseCase = inject(DeleteMaterialesUseCase);
  private _getMaterialesByIdUseCase = inject(GetMaterialesByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getMaterialesUseCase.execute().subscribe({
      next: (Materiales: MaterialesEntity[]) => {
        this.dataSource.data = Materiales;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditMateriales(id?: string): void {
    const dialogRef = this._dialog.open(ModalMaterialesComponent, {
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


  onDeleteMateriales(Materiales: MaterialesEntity) {
    console.log(Materiales.nombre);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Materiales:  "${Materiales.nombre}"`,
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
        this.deleteCfp(Materiales.id);
      }
    });
  }
  deleteCfp(MaterialesId: string) {
    this._deleteMaterialesUseCase.execute(MaterialesId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Materiales ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Materiales", error);
        Swal.fire('Error', 'No se pudo eliminar el Materiales. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewMateriales(Materiales: MaterialesEntity) {
    this._getMaterialesByIdUseCase.execute(Materiales.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (MaterialesDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Materiales',
            entity: MaterialesDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre', label: 'Nombre Materiales' },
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
