import { Observable } from "rxjs";
import { ActividadesEntity } from "../../entities/plan-sesion/actividades.entity";

export abstract class ActividadesRespositoryPort {

  abstract getActividades(): Observable<ActividadesEntity[]>;
  abstract addActividades(Actividades: ActividadesEntity):Observable<ActividadesEntity>;

  abstract updateActividades( Actividades: ActividadesEntity):Observable<void> ;

  abstract deleteActividades( id: string):Observable<void>;

  abstract getActividadesById(id: string):Observable<ActividadesEntity>;


}