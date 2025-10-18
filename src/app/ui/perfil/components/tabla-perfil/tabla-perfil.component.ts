import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Sort } from '@angular/material/sort';
import { PageEvent } from '@angular/material/paginator';
import { Subject, takeUntil } from 'rxjs';
import { PerfilEntity } from '../../../../core/domain/entities/perfil.entity';
import Swal from 'sweetalert2';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { DeletePerfilUseCase, GetPerfilByIdUseCase, GetPerfilesUseCase } from '../../../../core/aplication/use-cases/perfiles';
import { ModalPerfilComponent } from '../modal-perfil/modal-perfil.component';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
const MATERIAL_MODULES = [MatProgressSpinnerModule]
@Component({
  selector: 'app-tabla-perfil',
  standalone: true,
  imports: [TablaGenericaComponent, MATERIAL_MODULES, CommonModule],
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
              [addButtonText]="'Agregar Perfil'"
              [searchPlaceholder]="'Buscar Perfil'"
              [actions]="actions"
              (add)="openAddEditPerfil()"
              (pageChange)="onPageChange($event)"
              (sortChange)="onSortChange($event)">
            </app-tabla-generica>
          </ng-template>
        </div>


  `,
})
export class TablaPerfilComponent implements OnInit, OnDestroy{

  private unsubscribe$ = new Subject<void>();
  isLoading: boolean = true;

  columns: ColumnConfig<PerfilEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre', header: 'Nombre Perfil' },
    { name: 'nombre_personal', header: 'Nombre Personal' }
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (perfil: PerfilEntity) => this.openAddEditPerfil(perfil.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (perfil: PerfilEntity) => this.onDeletePerfil(perfil) },
    { icon: 'visibility', tooltip: 'Ver', action: (perfil: PerfilEntity) => this.onViewPerfil(perfil) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<PerfilEntity>;
  dataSource: MatTableDataSource<PerfilEntity> = new MatTableDataSource<PerfilEntity>([]);

  private _getPerfilUseCase = inject(GetPerfilesUseCase);
  private _deletePerfilUseCase = inject(DeletePerfilUseCase);
  private _getPerfilByIdUseCase = inject(GetPerfilByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getPerfilUseCase.execute().subscribe({
      next: (Perfil: PerfilEntity[]) => {
        this.dataSource.data = Perfil;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar perfil", error);
        this.isLoading = false;
      }
    })
  }
  openAddEditPerfil(id?: string): void {
    const dialogRef = this._dialog.open(ModalPerfilComponent, {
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

  onDeletePerfil(Perfil: PerfilEntity) {
    console.log(Perfil.nombre);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar el Perfil:  "${Perfil.nombre}"`,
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
        this.deleteCfp(Perfil.id);
      }
    });
  }
  deleteCfp(PerfilId: string) {
    this._deletePerfilUseCase.execute(PerfilId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El Perfil ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el Perfil", error);
        Swal.fire('Error', 'No se pudo eliminar el Perfil. Por favor, intente de nuevo.', 'error');
      }
    });
  }
  onViewPerfil(Perfil: PerfilEntity) {
    this._getPerfilByIdUseCase.execute(Perfil.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (PerfilDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles del Perfil del Personal',
            entity: PerfilDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'nombre', label: 'Nombre Perfil' },
              { key: 'id_personal', label: 'ID Personal' },
              { key: 'nombre_personal', label: 'Perfil Personal' },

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
