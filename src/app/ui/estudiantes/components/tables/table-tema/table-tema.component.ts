import { ChangeDetectorRef, Component, inject, OnInit, ViewChild } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { TemasEntity } from '../../../../../core/domain/entities/temas.entity';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableDataSource } from '@angular/material/table';
import { DeleteTemasUseCase, GetTemaByIdUseCase, GetTemasUseCase } from '../../../../../core/aplication/use-cases/tema';
import { MatDialog } from '@angular/material/dialog';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import Swal from 'sweetalert2';
import { Subject, takeUntil } from 'rxjs';
import { ModalTemaComponent } from '../../modals/modal-tema/modal-tema.component';
import { ModalGenericoComponent } from '../../../../../shared/components/modal-generico/modal-generico.component';


const MATERIAL_MODULES = [MatProgressSpinnerModule]
@Component({
  selector: 'app-table-tema',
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
                [addButtonText]="'Agregar Tema'"
                [searchPlaceholder]="'Buscar Tema'"
                [actions]="actions"
                (add)="openAddEditTema()"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)">
              </app-tabla-generica>
            </ng-template>
          </div>


  `,
})
export class TableTemaComponent implements OnInit {

  isLoading: boolean = true;
  columns: ColumnConfig<TemasEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre_tema', header: 'Nombre tema' },
    { name: 'nombre_materia', header: 'Nombre Materia' }
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (tema: TemasEntity) => this.openAddEditTema(tema.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (tema: TemasEntity) => this.onDeleteTema(tema) },
    { icon: 'visibility', tooltip: 'Ver', action: (tema: TemasEntity) => this.onViewTema(tema) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<TemasEntity>;
  dataSource: MatTableDataSource<TemasEntity> = new MatTableDataSource<TemasEntity>([]);


  private _getTemaUseCase = inject(GetTemasUseCase);
  private _deleteTemaUseCase = inject(DeleteTemasUseCase);
  private _getTemaByIdUseCase = inject(GetTemaByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getTemaUseCase.execute().subscribe({
      next: (Tema: TemasEntity[]) => {
        this.dataSource.data = Tema;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditTema(id?: string): void {
    const dialogRef = this._dialog.open(ModalTemaComponent, {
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


  onDeleteTema(Tema: TemasEntity) {
    console.log(Tema.nombre_tema);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar la Tema:  "${Tema.nombre_tema}"`,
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
        this.deleteCfp(Tema.id);
      }
    });
  }
  deleteCfp(TemaId: string) {
    this._deleteTemaUseCase.execute(TemaId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Tema ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Tema", error);
        Swal.fire('Error', 'No se pudo eliminar el Tema. Por favor, intente de nuevo.', 'error');
      }
    });
  }

  onViewTema(Tema: TemasEntity) {
    this._getTemaByIdUseCase.execute(Tema.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (TemaDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Tema',
            entity: TemaDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre_tema', label: 'Nombre Tema' },
              { key: 'id_materia', label: 'ID Materia' },
              { key: 'nombre_materia', label: 'Nombre Materia' },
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
