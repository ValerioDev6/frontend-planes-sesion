import { Observable } from "rxjs";
import { AprobacionEntity } from "../../entities/aprobacion.entity";

export abstract class AprobacionRespositoryPort {

  abstract getAprobaciones(): Observable<AprobacionEntity[]>;
  abstract addAprobacion(Aprobacion: AprobacionEntity):Observable<AprobacionEntity>;

  abstract updateAprobacion( Aprobacion: AprobacionEntity):Observable<void> ;

  abstract deleteAprobacion( id: string):Observable<void>;

  abstract getAprobacionById(id: string):Observable<AprobacionEntity>;


}