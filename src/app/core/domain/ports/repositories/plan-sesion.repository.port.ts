import { Observable } from "rxjs";
import { PlanSesionEntity } from "../../entities/plan-sesion.entity";


export abstract class PlanSesionRespositoryPort {
  abstract getPlanSesiones(): Observable<PlanSesionEntity[]>;
  abstract addPlanSesion(PlanSesion: PlanSesionEntity): Observable<PlanSesionEntity>;
  abstract updatePlanSesion(PlanSesion: PlanSesionEntity): Observable<void>;
  abstract deletePlanSesion(id: string): Observable<void>;
  abstract getPlanSesionById(id: string): Observable<PlanSesionEntity>;
}
