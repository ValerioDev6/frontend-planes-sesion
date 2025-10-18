import { Observable } from "rxjs";
import { PlanSesionTecEntity } from "../../entities/plan-sesion-tec.entity";

export abstract class PlanSesionTecRespositoryPort {
  abstract getPlanSesionTecs(): Observable<PlanSesionTecEntity[]>;
  abstract addPlanSesionTec(PlanSesionTec: PlanSesionTecEntity): Observable<PlanSesionTecEntity>;
  abstract updatePlanSesionTec(PlanSesionTec: PlanSesionTecEntity): Observable<void>;
  abstract deletePlanSesionTec(id: string): Observable<void>;
  abstract getPlanSesionTecById(id: string): Observable<PlanSesionTecEntity>;
}
