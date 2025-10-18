import { Observable } from "rxjs";
import { ObjetivosEntity } from "../../entities/plan-sesion/objetivos.entity";

export abstract class ObjetivosRespositoryPort {

  abstract getObjetivos(): Observable<ObjetivosEntity[]>;
  abstract addObjetivos(Objetivos: ObjetivosEntity):Observable<ObjetivosEntity>;

  abstract updateObjetivos( Objetivos: ObjetivosEntity):Observable<void> ;

  abstract deleteObjetivos( id: string):Observable<void>;

  abstract getObjetivosById(id: string):Observable<ObjetivosEntity>;


}