import { Observable } from "rxjs";
import { TipoPlanEntity } from "../../entities/plan-sesion/tipo-plan.entity";



export abstract class TiposPlanRespositoryPort {

  abstract getTipoPlanes(): Observable<TipoPlanEntity[]>;
  abstract addTipoPlan(TipoPlan: TipoPlanEntity):Observable<TipoPlanEntity>;

  abstract updateTipoPlan( TipoPlan: TipoPlanEntity):Observable<void> ;

  abstract deleteTipoPlan( id: string):Observable<void>;

  abstract getTipoPlanById(id: string):Observable<TipoPlanEntity>;


}