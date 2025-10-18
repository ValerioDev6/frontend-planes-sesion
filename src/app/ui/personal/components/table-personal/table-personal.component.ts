import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewChild, inject } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { Subject, takeUntil } from 'rxjs';
import { PersonalEntity } from '../../../../core/domain/entities/personal.entity';
import { MatTableDataSource } from '@angular/material/table';
import { DeltePersonalUseCase, GetPersonalByIdUseCase, GetPersonalesUseCase } from '../../../../core/aplication/use-cases/personal';
import { MatDialog } from '@angular/material/dialog';
import { ModalPersonalComponent } from '../modal-personal/modal-personal.component';
import Swal from 'sweetalert2';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
const MATERIAL_MODULES = [MatProgressSpinnerModule]
@Component({
  selector: 'app-table-personal',
  standalone: true,
  imports:[TablaGenericaComponent, MATERIAL_MODULES, CommonModule],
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
          [addButtonText]="'Agregar personal'"
          [searchPlaceholder]="'Buscar personal'"
          [actions]="actions"
          (add)="openAddEditPersonal()"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)">
        </app-tabla-generica>
      </ng-template>
    </div>

  `,
})
export class TablePersonalComponent implements OnInit, OnDestroy {
  isLoading: boolean = true;

  columns: ColumnConfig<PersonalEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'usuario', header: 'Nombre Personal' },
    { name: 'nombre_cfp', header: 'Nombre CFP' }
  ]

  actions = [
    { icon: 'edit', tooltip: 'Editar', action: (personal: PersonalEntity) => this.openAddEditPersonal(personal.id) },
    { icon: 'delete', tooltip: 'Eliminar', action: (personal: PersonalEntity) => this.onDeletepersonal(personal) },
    { icon: 'visibility', tooltip: 'Ver', action: (personal: PersonalEntity) => this.onViewpersonal(personal) },
  ]
  @ViewChild(TablaGenericaComponent) tablaGenerica!: TablaGenericaComponent<PersonalEntity>;
  dataSource: MatTableDataSource<PersonalEntity> = new MatTableDataSource<PersonalEntity>([]);

  private _getPersonalUseCase = inject(GetPersonalesUseCase);
  private _deletePersonalUseCase = inject(DeltePersonalUseCase);
  private _getPersonalByIdUseCase = inject(GetPersonalByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource()
  }
  loadDataSource() {

    this.isLoading = true;
    this._getPersonalUseCase.execute().subscribe({
      next: (personal: PersonalEntity[]) => {
        this.dataSource.data = personal;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error("Error al cargar usuarios", error);
        this.isLoading = false;
      }
    })
  }

  openAddEditPersonal(id?: string): void {
    const dialogRef = this._dialog.open(ModalPersonalComponent, {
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

  onDeletepersonal(personal: PersonalEntity) {
    console.log(personal.usuario);

    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar el personal:  "${personal.usuario}"`,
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
        this.deleteCfp(personal.id);
      }
    });
  }
  deleteCfp(personalId: string) {
    this._deletePersonalUseCase.execute(personalId).subscribe({
      next: () => {
        Swal.fire({
          title: 'Eliminado',
          text: 'El personal ha sido eliminado con éxito.',
          icon: 'success',
          timer: 2000,
          showConfirmButton: false
        });
        this.loadDataSource();
      },
      error: (error) => {
        console.error("Error al eliminar el personal", error);
        Swal.fire('Error', 'No se pudo eliminar el personal. Por favor, intente de nuevo.', 'error');
      }
    });
  }
  onViewpersonal(personal: PersonalEntity) {
    this._getPersonalByIdUseCase.execute(personal.id)
    .pipe(takeUntil(this.unsubscribe$))
    .subscribe({
      next: (personalDetallado) => {
        this._dialog.open(ModalGenericoComponent, {
          width: '550px',
          data: {
            title: 'Detalles de la Escuela',
            entity: personalDetallado,
            fields: [
              { key: 'id', label: 'ID' },
              { key: 'usuario', label: 'Nombre Personal' },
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
