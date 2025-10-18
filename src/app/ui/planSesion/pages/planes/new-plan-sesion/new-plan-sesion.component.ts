import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';
import { AuthService } from '../../../../../core/infrastructure/services/common/auth.service';
import { User } from '../../../../../core/domain/entities/storage.enum';
import { GetPersonalesUseCase } from '../../../../../core/aplication/use-cases/personal';
import { GetTemasUseCase } from '../../../../../core/aplication/use-cases/tema';
import { GetObjetivosUseCase } from '../../../../../core/aplication/use-cases/objetivos';
import { GetFirmasUseCase } from '../../../../../core/aplication/use-cases/firma';
import { GetCfpUseCase } from '../../../../../core/aplication/use-cases/cfp';
import { GetMateriasUseCase } from '../../../../../core/aplication/use-cases/materias';
import { GetSemestresUseCase } from '../../../../../core/aplication/use-cases/semestre';
import { AddPlanSesionUseCase } from '../../../../../core/aplication/use-cases/plan-sesion';
import { PersonalEntity } from '../../../../../core/domain/entities/personal.entity';
import { CfpEntiTy } from '../../../../../core/domain/entities/cfp.entity';
import { CarreraEntity } from '../../../../../core/domain/entities/carrera.entity';
import { SemestreEntity } from '../../../../../core/domain/entities/semestre.entity';
import { MateriasEntity } from '../../../../../core/domain/entities/materias.entity';
import { TemasEntity } from '../../../../../core/domain/entities/temas.entity';
import { ObjetivosEntity } from '../../../../../core/domain/entities/plan-sesion/objetivos.entity';
import { FirmaEntity } from '../../../../../core/domain/entities/firma.entity';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { GetCarrerasUseCase } from '../../../../../core/aplication/use-cases/carreras/get-ayudas.use-case';
import { AddPlanSesionTecUseCase } from '../../../../../core/aplication/use-cases/plan-sesion-tec';
import { NotificationService } from '../../../../../shared/service/notificacion.service';

@Component({
  selector: 'app-new-plan-sesion',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    CommonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatCheckboxModule
  ],
  templateUrl: './new-plan-sesion.component.html',
  styleUrl: './new-plan-sesion.component.scss'
})
export default class NewPlanSesionComponent implements OnInit {
  planSesionForm: FormGroup;
  currentUser$: Observable<User | null>;

  estrategiasDisponibles: string[] = [
    'Experiencia directa',
    'Experiencia figurada',
    'Demostraciones',
    'Visitas educacionales',
    'Otros'
  ];

  mediosDidacticos: string[] = [
    'Pizarra',
    'Flanelógrafo',
    'Material real demostrativo',
    'Hoja de proceso operacional',
    'Modelados',
    'PC/Proyector/PPT',
    'Manual del fabricante',
    'Material didáctico escrito',
    'Papelógrafos',
    'Máquinas/equipos',
    'Otros'
  ];

  metodologias: string[] = [
    'Por proyectos',
    'Dinámica de grupos',
    'Demostrativa',
    'Participativa',
    'Otras'
  ];
  private notificacionService = inject(NotificationService);
  private _addPlanTecSesionUseCase = inject(AddPlanSesionTecUseCase);
  private _getPersonalUseCase = inject(GetPersonalesUseCase);
  private _getTemaUseCase = inject(GetTemasUseCase);
  private _getObjetivosUseCase = inject(GetObjetivosUseCase);
  private _getFirma = inject(GetFirmasUseCase);
  private _getCfpUseCase = inject(GetCfpUseCase);
  private _getCarreraUseCase = inject(GetCarrerasUseCase);
  private _getMateriaUseCase = inject(GetMateriasUseCase);
  private _getSemestreUseCase = inject(GetSemestresUseCase);

  instructores$!: Observable<PersonalEntity[]>;
  cfps$!: Observable<CfpEntiTy[]>;
  carreras$!: Observable<CarreraEntity[]>;
  semestres$!: Observable<SemestreEntity[]>;
  materias$!: Observable<MateriasEntity[]>;
  temas$!: Observable<TemasEntity[]>;
  objetivos$!: Observable<ObjetivosEntity[]>;
  firmas$!: Observable<FirmaEntity[]>;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.planSesionForm = this.fb.group({
      nombre_sesion: ['', [Validators.required]],
      id_cfp: ['', [Validators.required]],
      id_instructor: ['', [Validators.required]],
      id_carrera: ['',  [Validators.required]],
      id_materia: ['',  [Validators.required]],
      id_semestre: ['',  [Validators.required]],
      id_tema: ['',  [Validators.required]],
      id_objetivo: ['', [Validators.required]],
      motivacion: ['', [Validators.required]],
      desarrollo_tema: ['', [Validators.required]],
      evaluacion: ['', [Validators.required]],
      conclusiones: ['',  [Validators.required]],
      estrategias:['',  [Validators.required]],
      medios_didacticos: ['', [Validators.required]],
      metodologia : ['', [Validators.required]],
      id_firma: ['',  [Validators.required]]

    });



    this.currentUser$ = this.authService.user$;
  }

  onSubmit() {
    if (this.planSesionForm.valid) {

      const planSesionData = this.planSesionForm.value;

      this._addPlanTecSesionUseCase.execute(planSesionData).subscribe({
        next: (result) => {
          this.notificacionService.showToast('Plan de sesión TEC guardado exitosamente' , 'success');
          this.planSesionForm.reset();
        },
        error: (error) => {
          this.notificacionService.showToast('Error al guardar el plan TECde sesión' , 'error');
        }
      })
    } else {
      this.notificacionService.showToast('Por favor, completa todos los campos requeridos', 'info');

    }
  }

  ngOnInit() {
    this.instructores$ = this._getPersonalUseCase.execute();
    this.cfps$ = this._getCfpUseCase.execute();
    this.carreras$ = this._getCarreraUseCase.execute();
    this.materias$ = this._getMateriaUseCase.execute();
    this.temas$ = this._getTemaUseCase.execute();
    this.objetivos$ = this._getObjetivosUseCase.execute();
    this.firmas$ = this._getFirma.execute();
    this.semestres$ = this._getSemestreUseCase.execute();
  }
}
