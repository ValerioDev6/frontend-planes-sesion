import { ApplicationConfig, importProvidersFrom } from "@angular/core";
import {
  provideRouter,
  withComponentInputBinding,
  withViewTransitions,
} from "@angular/router";
import { provideNativeDateAdapter } from "@angular/material/core";

import { routes } from "./app.routes";
import { provideAnimationsAsync } from "@angular/platform-browser/animations/async";
import { provideHttpClient, withInterceptors } from "@angular/common/http";
import { FormsModule } from "@angular/forms";
import { UserRespositoryPort } from "./core/domain/ports/repositories/user.repository.port";
import { UserRespositoryImpl } from "./core/infrastructure/repositories/user.respository.impl";
import {
  AuthInterceptorHttpService,
  ErrorApiInterceptor,
} from "./core/infrastructure/interceptors";
import { DireccionZonalRespositoryPort } from "./core/domain/ports/repositories/direccion-zonal.repostory.port";
import { DireccionZonalRespositoryImpl } from "./core/infrastructure/repositories/direccion-zonal.impl";
import { CpRespositoryPort } from "./core/domain/ports/repositories/cfp.respostitor.port";
import { CfpRespositoryImp } from "./core/infrastructure/repositories/cfp.repository.impl";
import { PersonalRespositoryPort } from "./core/domain/ports/repositories/personal.respository.port";
import { PersonalRespositoryImpl } from "./core/infrastructure/repositories/personal.repository.impl";
import { AyudaRespositoryPort } from "./core/domain/ports/repositories/ayuda.respository.port";
import { AyudaRespositoryImpl } from "./core/infrastructure/repositories/ayuda.respository";
import { EstrategiasRespositoryPort } from "./core/domain/ports/repositories/estrategias.respository.port";
import { EstrategiasRespositoryImpl } from "./core/infrastructure/repositories/estrategias.repository.impl";
import { MediosRespositoryPort } from "./core/domain/ports/repositories/medios.repository.port";
import { MediosRespositoryImpl } from "./core/infrastructure/repositories/medios.repository.impl";
import { MetodologiaRespositoryPort } from "./core/domain/ports/repositories/metodologias.repository";
import { MetodologiasRespositoryImpl } from "./core/infrastructure/repositories/metodologias.repository.impl";
import { PerfilRespositoryPort } from "./core/domain/ports/repositories/perfil.respository.port";
import { PerfilRepositoryImpl } from "./core/infrastructure/repositories/perfil.repository.impl";
import { EscuelaRespositoryPort } from "./core/domain/ports/repositories/escuela.respository.port";
import { EscuelaRepositoryImpl } from "./core/infrastructure/repositories/escuela.respository.impl";
import { CarreraRespositoryPort } from "./core/domain/ports/repositories/carrera.repository.port";
import { CarreraRespositoryImpl } from "./core/infrastructure/repositories/carreras.repository.impl";
import { MateriaRespositoryPort } from "./core/domain/ports/repositories/materias.respository.port";
import { MateriasRespositoryImpl } from "./core/infrastructure/repositories/materias.repository.impl";
import { SemestreRespositoryPort } from "./core/domain/ports/repositories/semestre.repository.port";
import { SemestreRepositoyrImpl } from "./core/infrastructure/repositories/semestre.repository.imp";
import { TemaRespositoryPort } from "./core/domain/ports/repositories/temas.repository.port";
import { TemaRepositoryImpl } from "./core/infrastructure/repositories/tema.repository.impl";
import { TareaRespositoryPort } from "./core/domain/ports/repositories/tarea.repository.port";
import { TareaRepositoryImpl } from "./core/infrastructure/repositories/tarea.respository.impl";
import { MaterialesRespositoryPort } from "./core/domain/ports/repositories/materiales.repository.port";
import { MaterialesRepositoryImpl } from "./core/infrastructure/repositories/materiales.repository.impl";
import { HerramientaRespositoryPort } from "./core/domain/ports/repositories/herramienta.repository.port";
import { HerramientasRepositoryImpl } from "./core/infrastructure/repositories/herramientas.repository.impl";
import { MaquinasRespositoryPort } from "./core/domain/ports/repositories/maquinas.repository.port";
import { MaquinasRepositoryImpl } from "./core/infrastructure/repositories/maquinas.repository.impl";
import { EquiposRespositoryPort } from "./core/domain/ports/repositories/equipos.repository.port";
import { EquiposRepositoryImpl } from "./core/infrastructure/repositories/equipos.repository.impl";
import { InstrumentosRespositoryPort } from "./core/domain/ports/repositories/instrumentos.repository.port";
import { InstrumentosRepositoryImpl } from "./core/infrastructure/repositories/instrumentos.repository.impl";
import { OtrosRespositoryPort } from "./core/domain/ports/repositories/otros.repository.port";
import { OtrosRepositoryImpl } from "./core/infrastructure/repositories/otros.repository.impl";
import { AprobacionRespositoryPort } from "./core/domain/ports/repositories/aprobacion.repository.port";
import { AprobacionRepositoryImpl } from "./core/infrastructure/repositories/aprobacion.repository.impl";
import { FirmaRespositoryPort } from "./core/domain/ports/repositories/firma.respository.port";
import { FirmaRepositoryImpl } from "./core/infrastructure/repositories/firma.repository.impl";
import { TiposPlanRespositoryPort } from "./core/domain/ports/repositories/tipos-plan.repository.port";
import { TiposPlanRepositoryImpl } from "./core/infrastructure/repositories/tipos-plan.repository.impl";
import { ActividadesRespositoryPort } from "./core/domain/ports/repositories/actividades.repository.port";
import { ActividadesRepositoryImpl } from "./core/infrastructure/repositories/actividades.repository.impl";
import { ObjetivosRespositoryPort } from "./core/domain/ports/repositories/objetivos.repository.port";
import { ObjetivosRepositoryImpl } from "./core/infrastructure/repositories/objetivos.repository.impl";
import { PlanSesionRespositoryPort } from "./core/domain/ports/repositories/plan-sesion.repository.port";
import { PlanSesionRepositoryImpl } from "./core/infrastructure/repositories/plan-sesion.repository.impl";
import { RECAPTCHA_V3_SITE_KEY, RecaptchaV3Module } from "ng-recaptcha";
import { PlanSesionTecRespositoryPort } from "./core/domain/ports/repositories/plan-sesion-tec.repository.port";
import { PlanSesionTecRepositoryIml } from "./core/infrastructure/repositories/plan-sesion-tec.repository.impl";
import { provideCharts, withDefaultRegisterables } from "ng2-charts";
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withViewTransitions(), withComponentInputBinding()),
    importProvidersFrom(RecaptchaV3Module),
    provideCharts(withDefaultRegisterables()),
    provideAnimationsAsync(),
    provideNativeDateAdapter(),
    provideHttpClient(
      withInterceptors([AuthInterceptorHttpService, ErrorApiInterceptor]),
    ),
    importProvidersFrom(FormsModule),
    {
      provide: RECAPTCHA_V3_SITE_KEY,
      useValue: "6LcY6QwqAAAAAGefcmy6RLIjZDmekvtmUK3ZCkjS",
    },

    { provide: UserRespositoryPort, useClass: UserRespositoryImpl },
    {
      provide: DireccionZonalRespositoryPort,
      useClass: DireccionZonalRespositoryImpl,
    },
    { provide: CpRespositoryPort, useClass: CfpRespositoryImp },

    { provide: EscuelaRespositoryPort, useClass: EscuelaRepositoryImpl },
    { provide: CarreraRespositoryPort, useClass: CarreraRespositoryImpl },
    { provide: MateriaRespositoryPort, useClass: MateriasRespositoryImpl },
    { provide: SemestreRespositoryPort, useClass: SemestreRepositoyrImpl },
    { provide: TemaRespositoryPort, useClass: TemaRepositoryImpl },
    { provide: TareaRespositoryPort, useClass: TareaRepositoryImpl },

    { provide: PersonalRespositoryPort, useClass: PersonalRespositoryImpl },
    { provide: PerfilRespositoryPort, useClass: PerfilRepositoryImpl },

    // TODO: area ayudas
    { provide: AyudaRespositoryPort, useClass: AyudaRespositoryImpl },
    {
      provide: EstrategiasRespositoryPort,
      useClass: EstrategiasRespositoryImpl,
    },
    { provide: MediosRespositoryPort, useClass: MediosRespositoryImpl },
    {
      provide: MetodologiaRespositoryPort,
      useClass: MetodologiasRespositoryImpl,
    },

    // TODO:area recursos
    { provide: MaterialesRespositoryPort, useClass: MaterialesRepositoryImpl },
    {
      provide: HerramientaRespositoryPort,
      useClass: HerramientasRepositoryImpl,
    },
    { provide: MaquinasRespositoryPort, useClass: MaquinasRepositoryImpl },
    { provide: EquiposRespositoryPort, useClass: EquiposRepositoryImpl },
    {
      provide: InstrumentosRespositoryPort,
      useClass: InstrumentosRepositoryImpl,
    },
    { provide: OtrosRespositoryPort, useClass: OtrosRepositoryImpl },

    // TODO:firma
    { provide: AprobacionRespositoryPort, useClass: AprobacionRepositoryImpl },
    { provide: FirmaRespositoryPort, useClass: FirmaRepositoryImpl },

    // TODO: Plan de sesion
    { provide: TiposPlanRespositoryPort, useClass: TiposPlanRepositoryImpl },
    {
      provide: ActividadesRespositoryPort,
      useClass: ActividadesRepositoryImpl,
    },
    { provide: ObjetivosRespositoryPort, useClass: ObjetivosRepositoryImpl },

    // TODO: plan de sesion
    { provide: PlanSesionRespositoryPort, useClass: PlanSesionRepositoryImpl },

    {
      provide: PlanSesionTecRespositoryPort,
      useClass: PlanSesionTecRepositoryIml,
    },
    provideCharts(withDefaultRegisterables()),
  ],
};
