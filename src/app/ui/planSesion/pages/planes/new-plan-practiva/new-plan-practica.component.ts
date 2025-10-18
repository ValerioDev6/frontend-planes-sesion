import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { User } from '../../../../../core/domain/entities/storage.enum';
import { GetPersonalesUseCase } from '../../../../../core/aplication/use-cases/personal';
import { GetTemasUseCase } from '../../../../../core/aplication/use-cases/tema';
import { GetTipoPlanesUseCase } from '../../../../../core/aplication/use-cases/tipos-plan';
import { GetObjetivosUseCase } from '../../../../../core/aplication/use-cases/objetivos';
import { GetActividadesUseCase } from '../../../../../core/aplication/use-cases/actividades';
import { GetFirmasUseCase } from '../../../../../core/aplication/use-cases/firma';
import { GetCfpUseCase } from '../../../../../core/aplication/use-cases/cfp';
import { GetCarrerasUseCase } from '../../../../../core/aplication/use-cases/carreras/get-ayudas.use-case';
import { GetMateriasUseCase } from '../../../../../core/aplication/use-cases/materias';
import { GetMaquinasUseCase } from '../../../../../core/aplication/use-cases/maquinas';
import { GetHerramientasUseCase } from '../../../../../core/aplication/use-cases/herramientas';
import { GetEquiposUseCase } from '../../../../../core/aplication/use-cases/equipos';
import { GetInstrumentosUseCase } from '../../../../../core/aplication/use-cases/instrumentos';
import { InstrumentosEntity } from '../../../../../core/domain/entities/recursos/intrumentos.entity';
import { CfpEntiTy } from '../../../../../core/domain/entities/cfp.entity';
import { CarreraEntity } from '../../../../../core/domain/entities/carrera.entity';
import { SemestreEntity } from '../../../../../core/domain/entities/semestre.entity';
import { MateriasEntity } from '../../../../../core/domain/entities/materias.entity';
import { TemasEntity } from '../../../../../core/domain/entities/temas.entity';
import { TipoPlanEntity } from '../../../../../core/domain/entities/plan-sesion/tipo-plan.entity';
import { ObjetivosEntity } from '../../../../../core/domain/entities/plan-sesion/objetivos.entity';
import { ActividadesEntity } from '../../../../../core/domain/entities/plan-sesion/actividades.entity';
import { FirmaEntity } from '../../../../../core/domain/entities/firma.entity';
import { MaterialesEntity } from '../../../../../core/domain/entities/recursos/materiales.entity';
import { MaquinasEntity } from '../../../../../core/domain/entities/recursos/maquinas.entity';
import { HerramientasEntity } from '../../../../../core/domain/entities/recursos/herramientas.entity';
import { EquiposEntity } from '../../../../../core/domain/entities/recursos/equipos.entity';
import { OtrosEntity } from '../../../../../core/domain/entities/recursos/otros.entity';
import { AddPlanSesionUseCase } from '../../../../../core/aplication/use-cases/plan-sesion';
import { PersonalEntity } from '../../../../../core/domain/entities/personal.entity';
import { GetSemestresUseCase } from '../../../../../core/aplication/use-cases/semestre';
import { GetOtrosUseCase } from '../../../../../core/aplication/use-cases/otros';
import { GetMaterialesUseCase } from '../../../../../core/aplication/use-cases/materiales';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import {MatCheckboxModule} from '@angular/material/checkbox';

import { AuthService } from '../../../../../core/infrastructure/services/common/auth.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { NotificationService } from '../../../../../shared/service/notificacion.service';
@Component({
  selector: 'app-new-plan-practica',
  standalone: true,
  imports:  [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    CommonModule,
    MatCheckboxModule,
    MatDatepickerModule,
     MatNativeDateModule
  ],
  templateUrl: './new-plan-practica.component.html',
  styleUrl: './new-plan-practica.component.scss'
})
export default class NewPlanPracticaComponent implements OnInit {
  planSesionForm: FormGroup;
  currentUser$ :Observable<User | null>;


  private _getAddPlanSesionUseCase = inject(AddPlanSesionUseCase);
  private _notificationService = inject(NotificationService);


  private _getPersonalUseCase = inject(GetPersonalesUseCase);
  private _getTemaUseCase = inject(GetTemasUseCase);
  private _getTipoPlanUseCase = inject(GetTipoPlanesUseCase);
  private _getObjetivosUseCase = inject(GetObjetivosUseCase);
  private _getActividadesUseCase = inject(GetActividadesUseCase);
  private _getFirma = inject(GetFirmasUseCase);
  private _getCfpUseCase = inject(GetCfpUseCase);
  private _getCarreraUseCase = inject(GetCarrerasUseCase);
  private _getMaterialesUseCase = inject(GetMaterialesUseCase);
  private _getMateriaUseCase = inject(GetMateriasUseCase);
  private _getSemestreUseCase = inject(GetSemestresUseCase);
  private _getMaquinasUseCase = inject(GetMaquinasUseCase);
  private _getHerramientasUseCase = inject(GetHerramientasUseCase);
  private _getEquiposUseCase = inject(GetEquiposUseCase);
  private _getInstrumentos = inject(GetInstrumentosUseCase);
  private _getOtrosUseCase = inject(GetOtrosUseCase);


  instructores$!: Observable<PersonalEntity[]>;
  cfps$!: Observable<CfpEntiTy[]>;
  carreras$!: Observable<CarreraEntity[]>;
  semestres$!: Observable<SemestreEntity[]>;
  materias$!: Observable<MateriasEntity[]>;
  temas$!: Observable<TemasEntity[]>;
  tiposPlanes$!: Observable<TipoPlanEntity[]>;
  objetivos$!: Observable<ObjetivosEntity[]>;
  actividades$!: Observable<ActividadesEntity[]>;
  firmas$!: Observable<FirmaEntity[]>;
  materiales$!: Observable<MaterialesEntity[]>;
  maquinas$!: Observable<MaquinasEntity[]>;
  herramientas$!: Observable<HerramientasEntity[]>;
  equipos$!: Observable<EquiposEntity[]>;
  instrumentos$!: Observable<InstrumentosEntity[]>;
  otrosRecursos$!: Observable<OtrosEntity[]>;

  constructor(private fb: FormBuilder, private authService: AuthService) {
    this.planSesionForm = this.fb.group({
      id_instructor: [''],
      id_tema: [''],
      id_tipo_plan: [''],
      id_objetivo: [''],
      id_actividad: [''],
      id_firma: [''],
      id_cfp: [''],
      id_carrera: [''],
      id_materia: [''],
      id_semestre: [''],
      id_materiales: [''],
      id_maquinas: [''],
      id_herramientas: [''],
      id_equipos: [''],
      id_instrumentos: [''],
      id_otros_recursos: [''],
      motivacion: [''],
      demostracion: [''],
      aplicacion: [''],
      evaluacion: [''],
      nombre_plan: ['']

    });

    this.currentUser$ = this.authService.user$;
  }

  onSubmit() {
    if (this.planSesionForm.valid) {
      const planSesionData = this.planSesionForm.value;

      this._getAddPlanSesionUseCase.execute(planSesionData).subscribe({
        next: (result) => {
          this._notificationService.showToast('Plan de sesión TAL guardado exitosamente');
          this.planSesionForm.reset();
        },
        error: (error) => {
          this._notificationService.showToast('Error al guardar el plan de sesión');
          console.error('Error al guardar el plan de sesión:', error);
        }
      });
    } else {
      this._notificationService.showToast('Por favor, completa todos los campos requeridos');
    }
  }


  ngOnInit() {
    this.instructores$ = this._getPersonalUseCase.execute();
    this.cfps$ = this._getCfpUseCase.execute();
    this.carreras$ = this._getCarreraUseCase.execute();
    this.materias$ = this._getMateriaUseCase.execute();
    this.temas$ = this._getTemaUseCase.execute();
    this.tiposPlanes$ = this._getTipoPlanUseCase.execute();
    this.objetivos$ = this._getObjetivosUseCase.execute();
    this.actividades$ = this._getActividadesUseCase.execute();
    this.firmas$ = this._getFirma.execute();
    this.semestres$ = this._getSemestreUseCase.execute();
    this.materiales$ = this._getMaterialesUseCase.execute();
    this.maquinas$ = this._getMaquinasUseCase.execute();
    this.herramientas$ = this._getHerramientasUseCase.execute();
    this.equipos$ = this._getEquiposUseCase.execute();
    this.instrumentos$ = this._getInstrumentos.execute();
    this.otrosRecursos$ = this._getOtrosUseCase.execute();
  }
}
