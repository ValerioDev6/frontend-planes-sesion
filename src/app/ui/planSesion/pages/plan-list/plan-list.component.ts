import {
  ChangeDetectorRef,
  Component,
  inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import {
  ColumnConfig,
  TablaGenericaComponent,
} from '../../../../shared/components/tabla-generica/tabla-generica.component';
import { PlanSesionEntity } from '../../../../core/domain/entities/plan-sesion.entity';
import { MatTableDataSource } from '@angular/material/table';
import {
  DeletePlanSesionUseCase,
  GetPlanSesionByIdUseCase,
  GetPlanSesionUseCase,
} from '../../../../core/aplication/use-cases/plan-sesion';
import { MatDialog } from '@angular/material/dialog';
import { Subject, takeUntil } from 'rxjs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { PageEvent } from '@angular/material/paginator';
import { Sort } from '@angular/material/sort';
const MATERIAL_MODULES = [MatProgressSpinnerModule];
import * as XLSX from 'xlsx';
import * as ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { ModalGenericoComponent } from '../../../../shared/components/modal-generico/modal-generico.component';
import NewPlanPracticaComponent from '../planes/new-plan-practiva/new-plan-practica.component';

@Component({
  selector: 'app-plan-list',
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
          [addButtonText]="'Agregar PlanSesion'"
          [searchPlaceholder]="'Buscar PlanSesion'"
          [actions]="actions"
          (pageChange)="onPageChange($event)"
          (sortChange)="onSortChange($event)"
        >
        </app-tabla-generica>
      </ng-template>
    </div>
  `,
})
export default class PlanListComponent implements OnInit, OnDestroy {
  isLoading: boolean = true;

  columns: ColumnConfig<PlanSesionEntity>[] = [
    { name: 'id', header: 'ID' },
    { name: 'nombre_plan', header: 'Plan Sesion' },
    { name: 'nombre_instructor', header: 'Instructor' },
    { name: 'nombre_tema', header: 'Tema' },
    { name: 'nombre_tipo_plan', header: 'TIPO PLAN' },
    { name: 'descripcion_objetivo', header: 'OBJETIVO' },
    { name: 'fecha_firma', header: 'Fecha ' },
    { name: 'nombre_cfp', header: 'CFP' },
    { name: 'nombre_carrera', header: 'CARRERAR' },
    { name: 'nombre_materia', header: 'MATERIA' },
    { name: 'nombre_semestre', header: 'SEMESTRE' },
    { name: 'nombre_materiales', header: 'MATERIALES' },
    { name: 'nombre_maquinas', header: 'MAQUINAS' },
    { name: 'nombre_herramientas', header: 'HERRAMIENTAS' },
    { name: 'nombre_equipos', header: 'EQUIPOS' },
    { name: 'nombre_instrumentos', header: 'INSTRUMENTOS' },
    { name: 'nombre_otros_recursos', header: 'OTROS' },
    { name: 'motivacion', header: 'MOTIVACION' },
    { name: 'demostracion', header: 'DEMOSTRACION' },
    { name: 'evaluacion', header: 'EVALUACION' },
    { name: 'aplicacion', header: 'APLICACION' },
  ];

  actions = [

    {
      icon: 'delete',
      tooltip: 'Eliminar',
      action: (PlanSesion: PlanSesionEntity) =>
        this.onDeletePlanSesion(PlanSesion),
    },
    {
      icon: 'visibility',
      tooltip: 'Ver',
      action: (PlanSesion: PlanSesionEntity) =>
        this.onViewPlanSesion(PlanSesion),
    },
    {
      icon: 'file_download',
      tooltip: 'Exportar a Excel',
      action: (planSesion: PlanSesionEntity) => this.exportToExcel(planSesion),
    },
  ];
  @ViewChild(TablaGenericaComponent)
  tablaGenerica!: TablaGenericaComponent<PlanSesionEntity>;
  dataSource: MatTableDataSource<PlanSesionEntity> =
    new MatTableDataSource<PlanSesionEntity>([]);

  private _getPlanSesionUseCase = inject(GetPlanSesionUseCase);
  private _deletePlanSesionUseCase = inject(DeletePlanSesionUseCase);
  private _getPlanSesionByIdUseCase = inject(GetPlanSesionByIdUseCase);

  private _dialog = inject(MatDialog);
  private _cdr = inject(ChangeDetectorRef);
  private unsubscribe$ = new Subject<void>();


  // Relaciones




  ngOnInit(): void {
    this.loadDataSource();
  }
  loadDataSource() {
    this.isLoading = true;
    this._getPlanSesionUseCase.execute().subscribe({
      next: (PlanSesion: PlanSesionEntity[]) => {
        this.dataSource.data = PlanSesion;
        this.isLoading = false;
        this._cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar usuarios', error);
        this.isLoading = false;
      },
    });
  }
  // exportToExcel(planSesion: PlanSesionEntity): void {
  //   const exportData = {
  //     ID: planSesion.id,
  //     nombre_plan:   planSesion.nombre_plan,
  //     id_instructor: planSesion.id_instructor,
  //     nombre_instructor: planSesion.nombre_instructor,
  //     id_tema: planSesion.id_tema,
  //     nombre_tema: planSesion.nombre_tema,
  //     id_tipo_plan: planSesion.id_tipo_plan,
  //     nombre_tipo_plan: planSesion.nombre_tipo_plan,
  //     id_objetivo: planSesion.id_objetivo,
  //     descripcion_objetivo: planSesion.descripcion_objetivo,
  //     id_actividad: planSesion.id_actividad,
  //     nombre_actividad: planSesion.nombre_actividad,
  //     id_firma: planSesion.id_firma,
  //     fecha_firma: planSesion.fecha_firma,
  //     id_cfp: planSesion.id_cfp,
  //     nombre_cfp: planSesion.nombre_cfp,
  //     id_carrera: planSesion.id_carrera,
  //     nombre_carrera: planSesion.nombre_carrera,
  //     id_materia: planSesion.id_materia,
  //     nombre_materia: planSesion.nombre_materia,
  //     id_semestre: planSesion.id_semestre,
  //     nombre_semestre: planSesion.nombre_semestre,
  //     id_materiales: planSesion.id_materiales,
  //     nombre_materiales: planSesion.nombre_materiales,
  //     id_maquinas: planSesion.id_maquinas,
  //     nombre_maquinas: planSesion.nombre_maquinas,
  //     id_herramientas: planSesion.id_herramientas,
  //     nombre_herramientas: planSesion.nombre_herramientas,
  //     id_equipos: planSesion.id_equipos,
  //     nombre_equipos: planSesion.nombre_equipos,
  //     id_instrumentos: planSesion.id_instrumentos,
  //     nombre_instrumentos: planSesion.nombre_instrumentos,
  //     id_otros_recursos: planSesion.id_otros_recursos,
  //     nombre_otros_recursos: planSesion.nombre_otros_recursos,
  //     motivacion: planSesion.motivacion,
  //     demostracion: planSesion.demostracion,
  //     aplicacion: planSesion.aplicacion,
  //     evaluacion: planSesion.evaluacion,

  //   };

  //   const wb: XLSX.WorkBook = XLSX.utils.book_new();

  //   const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([exportData]);

  //   XLSX.utils.book_append_sheet(wb, ws, 'Aprobacion');
  //   XLSX.writeFile(wb, `PlanSesion_${planSesion.nombre_plan}.xlsx`);

  // }

  exportToExcel(planSesion: PlanSesionEntity): void {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Plan de Sesión');

    // Configurar ancho de columnas
    worksheet.columns = [
      { width: 15 },
      { width: 50 },
      { width: 15 },
      { width: 15 },
    ];

    // Título
    worksheet.mergeCells('A1:D1');
    const titleCell = worksheet.getCell('A1');
    titleCell.value = 'PLAN DE SESIÓN (PRÁCTICA DE TALLER)';
    titleCell.font = { bold: true, size: 16 };
    titleCell.alignment = { horizontal: 'center' };

    // Información general
    worksheet.getCell('A2').value = 'DIRECCIÓN ZONAL:';
    worksheet.getCell('B2').value = 'ICA - AYACUCHO';
    worksheet.getCell('C2').value = 'CFP/NODO:';
    worksheet.getCell('D2').value = planSesion.nombre_cfp;

    worksheet.getCell('A3').value = 'INSTRUCTOR / FACILITADOR:';
    worksheet.getCell('B3').value = planSesion.nombre_instructor;

    worksheet.getCell('A4').value = 'CARRERA:';
    worksheet.getCell('B4').value = planSesion.nombre_carrera;

    worksheet.getCell('A5').value = 'MATERIA / CURSO:';
    worksheet.getCell('B5').value = planSesion.nombre_materia;

    worksheet.getCell('A6').value = 'TAREA / PROYECTO:';
    worksheet.getCell('B6').value = planSesion.nombre_plan;

    // Objetivos
    worksheet.getCell('A8').value = 'OBJETIVOS:';
    worksheet.getCell('B8').value = planSesion.descripcion_objetivo;

    // Tabla de actividades
    const headerRow = worksheet.addRow([
      'TIEMPO EN MINUTOS',
      'ACTIVIDADES',
      'PREVENCIÓN DE RECURSOS',
    ]);
    headerRow.eachCell((cell) => {
      cell.fill = {
        type: 'pattern',
        pattern: 'solid',
        fgColor: { argb: 'FFCCCCCC' },
      };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' },
      };
    });

    worksheet.addRow([
      '15',
      '1) MOTIVACIÓN (PREPARACIÓN)',
      planSesion.motivacion || planSesion.motivacion,
    ]);
    worksheet.addRow([
      '100',
      '2) DEMOSTRACIÓN DE ACTIVIDADES PRÁCTICAS (INSTRUCTOR)',
      planSesion.demostracion || planSesion.demostracion,
    ]);
    worksheet.addRow([
      '100',
      '3) APLICACIÓN DE ACTIVIDADES PRÁCTICAS EFECTIVAS Y REALES POR EL ESTUDIANTE',
      planSesion.aplicacion || planSesion.aplicacion,
    ]);
    worksheet.addRow([
      '25',
      '4) EVALUACIÓN (RETROALIMENTAR)',
      planSesion.evaluacion || planSesion.evaluacion,
    ]);

    // Recursos
    worksheet.getCell('C10').value = 'MATERIALES:';
    worksheet.getCell('D10').value = planSesion.nombre_materiales;

    worksheet.getCell('C11').value = 'HERRAMIENTAS:';
    worksheet.getCell('D11').value = planSesion.nombre_herramientas;

    worksheet.getCell('C12').value = 'MÁQUINAS:';
    worksheet.getCell('D12').value = planSesion.nombre_maquinas;

    worksheet.getCell('C13').value = 'EQUIPOS:';
    worksheet.getCell('D13').value = planSesion.nombre_equipos;

    worksheet.getCell('C14').value = 'INSTRUMENTOS:';
    worksheet.getCell('D14').value = planSesion.nombre_instrumentos;

    // Firmas
    worksheet.getCell('A20').value = 'REVISADO POR EL JEFE DE CENTRO:';
    worksheet.getCell('C20').value = 'FECHA DE ELABORACIÓN:';
    worksheet.getCell('D20').value = planSesion.fecha_firma;

    // Generar y descargar el archivo
    workbook.xlsx.writeBuffer().then((buffer) => {
      const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });
      saveAs(blob, `PlanSesion_${planSesion.nombre_plan}.xlsx`);
    });
  }


  onDeletePlanSesion(PlanSesion: PlanSesionEntity) {
    Swal.fire({
      title: '¿Está seguro?',
      text: `Este proceso no es reversible. Está a punto de eliminar el PlanSesion:  "${PlanSesion.nombre_plan}"`,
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
        this.deleteCfp(PlanSesion.id);
      }
    });
  }
  deleteCfp(PlanSesionId: string) {
     this._deletePlanSesionUseCase.execute(PlanSesionId).subscribe({
       next: () => {
         Swal.fire({
           title: 'Eliminado',
           text: 'El PlanSesion ha sido eliminado con éxito.',
           icon: 'success',
           timer: 2000,
           showConfirmButton: false
         });
         this.loadDataSource();
       },
       error: (error) => {
         console.error("Error al eliminar el PlanSesion", error);
         Swal.fire('Error', 'No se pudo eliminar el PlanSesion. Por favor, intente de nuevo.', 'error');
       }
     });
  }
  onViewPlanSesion(PlanSesion: PlanSesionEntity) {
    this._getPlanSesionByIdUseCase
      .execute(PlanSesion.id)
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe({
        next: (PlanSesionDetallado) => {
          this._dialog.open(ModalGenericoComponent, {
            width: '550px',
            data: {
              title: 'Detalles del Plan de Sesion',
              entity: PlanSesionDetallado,
              fields: [
                { key: 'id', label: 'ID' },
                { key: 'nombre_plan', label: 'Nombre Plan Sesion' },
                { key: 'nombre_instructor', label: 'Instructor' },
                { key: 'nombre_tema', label: 'ID' },
                { key: 'nombre_tipo_plan', label: 'Tipo Plan Sesion' },
                { key: 'descripcion_objetivo', label: 'Objetivo' },
                { key: 'nombre_actividad', label: 'Actividad' },
                { key: 'fecha_firma', label: 'FECHA' },
                { key: 'nombre_cfp', label: 'CFP' },
                { key: 'nombre_carrera', label: 'CARRERA' },
                { key: 'nombre_materia', label: 'MATERIA' },
                { key: 'nombre_semestre', label: 'SEMESTRE' },
                { key: 'nombre_materiales', label: 'MATERIALES' },
                { key: 'nombre_maquinas', label: 'MAQUINAS' },
                { key: 'nombre_herramientas', label: 'HERRAMIENTAS' },
                { key: 'nombre_equipos', label: 'EQUIPOS' },
                { key: 'nombre_instrumentos', label: 'INSTRUMENTOS' },
                { key: 'nombre_otros_recursos', label: 'OTROS RECURSOS' },
                { key: 'motivacion', label: 'MOTIVACION' },
                { key: 'demostracion', label: 'DEMOSTRACION' },
                { key: 'aplicacion', label: 'APLICACION' },
                { key: 'evaluacion', label: 'EVALUACION' },
              ],
            },
          });
        },
        error: (error) => {
          console.error('Error al obtener detalles del Usuario', error);
        },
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
