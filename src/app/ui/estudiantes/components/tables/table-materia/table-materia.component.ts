import { ChangeDetectorRef, Component, OnInit, ViewChild, inject } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MateriasEntity } from '../../../../../core/domain/entities/materias.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteMateriaUseCase, GetMateriasByIdUseCase, GetMateriasUseCase } from '../../../../../core/aplication/use-cases/materias';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { ModalMateriaComponent } from '../../modals/modal-materia/modal-materia.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';

const MATERIAL_MODULES = [MatProgressSpinnerModule]

@Component({
  selector: 'app-table-materia',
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
            [addButtonText]="'Agregar Materia'"
            [searchPlaceholder]="'Buscar Materia'"
            [actions]="actions"
            (add)="openAddEditMateria()"
            (pageChange)="onPageChange($event)"
            (sortChange)="onSortChange($event)">
          </app-tabla-generica>
        </ng-template>
      </div>
  `
})
export class TableMateriaComponent implements OnInit{
  isLoading: boolean = true;
  columns: ColumnConfig<MateriasEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre_materia', header: 'Nombre Materia' },
    { name: 'nombre_carrera', header: 'Nombre Carrera' }
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (materia: MateriasEntity) => this.openAddEditMateria(materia.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (materia: MateriasEntity) => this.onDeleteMateria(materia) },
    { icon: 'visibility', tooltip: 'Ver', action: (materia: MateriasEntity) => this.onViewMateria(materia) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<MateriasEntity>;
  dataSource: MatTableDataSource<MateriasEntity> = new MatTableDataSource<MateriasEntity>([]);

  private _getMateriaUseCase = inject(GetMateriasUseCase);
  private _deleteMateriaUseCase = inject(DeleteMateriaUseCase);
  private _getMateriaByIdUseCase = inject(GetMateriasByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getMateriaUseCase.execute().subscribe({
      next: (Materia: MateriasEntity[]) => {
        this.dataSource.data = Materia;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditMateria(id?: string): void {
    const dialogRef = this._dialog.open(ModalMateriaComponent, {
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


  onDeleteMateria(Materia: MateriasEntity) {
    console.log(Materia.nombre_carrera);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Materia:  "${Materia.nombre_carrera}"`,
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
        this.deleteCfp(Materia.id);
      }
    });
  }
  deleteCfp(MateriaId: string) {
    this._deleteMateriaUseCase.execute(MateriaId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Materia ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Materia", error);
        Swal.fire('Error', 'No se pudo eliminar el Materia. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewMateria(Materia: MateriasEntity) {
    this._getMateriaByIdUseCase.execute(Materia.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (MateriaDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles de la Materia',
            entity: MateriaDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre_materia', label: 'Nombre Materia' },
              { key: 'id_carrera', label: 'ID Carrera' },
              { key: 'nombre_carrera', label: 'Nombre Carrera' },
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
