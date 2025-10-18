import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ColumnConfig, TablaGenericaComponent } from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
import { PlanSesionTecEntity } from '../../../../core/domain/entities/plan-sesion-tec.entity';
import { MatTableDataSource } from '@angular/material/table';
import { GetPlanSesionTecUseCase } from '../../../../core/aplication/use-cases/plan-sesion-tec';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
const MATERIAL_MODULES = [MatProgressSpinnerModule];

@Component({
  selector: 'app-plan-tec',
  standalone: true,
  imports: [MATERIAL_MODULES, TablaGenericaComponent, CommonModule, RouterLink],
  template: `
         <div class="bg-[#FFFFFF] p-4 rounded-xl relative min-h-[400px]">

          <div class="flex space-x-4 mb-4">
            <a
              routerLink="/admin/planes-sesion/new-plan-practica"
              class="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg transition duration-300"
              >Registrar plan de sesión práctica</a
            >

            <a
              routerLink="/admin/planes-sesion/new-plan"
              class="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg transition duration-300"
              >Registrar plan de sesión</a
            >
          </div>

            <ng-container *ngIf="isLoading; else tableContent">
              <div class="absolute inset-0 flex items-center justify-center bg-white">
                <div class="flex flex-col items-center">
                  <mat-spinner diameter="64"></mat-spinner>
                  <p class="mt-4 text-2xl font-semibold text-gray-700">
                    Cargando datos espere...
                  </p>
                </div>
              </div>
            </ng-container>

            <ng-template #tableContent>
              <app-tabla-generica
                [columns]="columns"
                [dataSource]="dataSource"
                [addButtonText]="'Agregar PlanSesionTec'"
                [searchPlaceholder]="'Buscar PlanSesionTec'"
                [actions]="actions"
                (pageChange)="onPageChange($event)"
                (sortChange)="onSortChange($event)"
              >
              </app-tabla-generica>
            </ng-template>
          </div>

  `,
})
export default class PlanTecComponent implements OnInit, OnDestroy {
  isLoading: boolean = true;

  columns: ColumnConfig<PlanSesionTecEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre_sesion', header: 'Plan Sesion' },
    { name: 'nombre_cfp', header: 'CFP' },
    { name: 'nombre_instructor', header: 'INSTRUCTOR' },
    { name: 'nombre_carrera', header: 'CARRERA' },
    { name: 'nombre_materia', header: 'MATERIA' },
    { name: 'nombre_semestre', header: 'SEMESTRE' },
    { name: 'nombre_tema', header: 'TEMA' },
    { name: 'descripcion_objetivo', header: 'OBJETIVO' },
    { name: 'motivacion', header: 'MOTIVACION' },
    { name: 'desarrollo_tema', header: 'DESARROLLO TEMA' },
    { name: 'evaluacion', header: 'EVALUACION' },
    { name: 'conclusiones', header: 'CONCLUSIONES' },
    { name: 'estrategias', header: 'ESTRATEGIAS' },
    { name: 'medios_didacticos', header: 'MEDIOS DIDACTICOS' },
    { name: 'metodologia', header: 'METODOLOGIA' },
    { name: 'firma_url', header: 'FIRMA' },

  ];

  actions = [

    {
      icon: 'delete',
      tooltip: 'Eliminar',
      action: (PlanSesionTec: PlanSesionTecEntity) =>
        this.onDeletePlanSesionTec(PlanSesionTec),
    },
    {
      icon: 'visibility',
      tooltip: 'Ver',
      action: (PlanSesionTec: PlanSesionTecEntity) =>
        this.onViewPlanSesionTec(PlanSesionTec),
    },

  ];
  @ViewChild(TablaGenericaComponent)
  tablaGenerica!: TablaGenericaComponent<PlanSesionTecEntity>;
  dataSource: MatTableDataSource<PlanSesionTecEntity> =
    new MatTableDataSource<PlanSesionTecEntity>([]);

  private _getPlanSesionTecUseCase = inject(GetPlanSesionTecUseCase);
  // private _deletePlanSesionTecUseCase = inject(DeletePlanSesionTe);
  // private _getPlanSesionTecByIdUseCase = inject(GetPlanSesionTecByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);
  private unsubscribe$ = new Subject<void>();


  ngOnInit(): void {
    this.loadDataSource();
  }
  loadDataSource() {
    this.isLoading = true;
    this._getPlanSesionTecUseCase.execute().subscribe({
      next: (PlanSesionTec: PlanSesionTecEntity[]) => {
        this.dataSource.data = PlanSesionTec;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar usuarios', error);
        this.isLoading = false;
      },
    });
  }



  onDeletePlanSesionTec(PlanSesionTec: PlanSesionTecEntity) {
    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar el PlanSesionTec:  "${PlanSesionTec.nombre_sesion}"`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Eliminar',
      cancelButtonText: 'Cancelar',
      customClass: {
        title: 'text-lg font-bold text-gray-800',
        cancelButton:
          'bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-md focus:outline-none focus:ring focus:border-red-500',
        confirmButton:
          'bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md focus:outline-none focus:ring focus:border-blue-500',
      },
    }).then((result) => {
      if (result.isConfirmed) {
        this.deleteCfp(PlanSesionTec.id);
      }
    });
  }
  deleteCfp(PlanSesionTecId: string) {
    //  this._deletePlanSesionTecUseCase.execute(PlanSesionTecId).subscribe({
    //    next: () => {
    //      Swal.fire({
    //        title: 'Eliminado',
    //        text: 'El PlanSesionTec ha sido eliminado con éxito.',
    //        icon: 'success',
    //        timer: 2000,
    //        showConfirmButton: false
    //      });
    //      this.loadDataSource();
    //    },
    //    error: (error) => {
    //      console.error("Error al eliminar el PlanSesionTec", error);
    //      Swal.fire('Error', 'No se pudo eliminar el PlanSesionTec. Por favor, intente de nuevo.', 'error');
    //    }
    //  });
  }
  onViewPlanSesionTec(PlanSesionTec: PlanSesionTecEntity) {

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
