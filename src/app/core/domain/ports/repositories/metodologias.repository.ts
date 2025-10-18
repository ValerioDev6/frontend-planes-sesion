import { Observable } from "rxjs";
import { MetodologiasEntity } from "../../entities/ayudas/metodologias.entity";



export abstract class MetodologiaRespositoryPort {

  abstract getMetodologia(): Observable<MetodologiasEntity[]>;
  abstract addMetodologia(metodologia: MetodologiasEntity):Observable<MetodologiasEntity>;

  abstract updateMetodologia( mtodologia: MetodologiasEntity):Observable<void> ;

  abstract deleteMetodologia( id: string):Observable<void>;

  abstract getMetodologiaById(id: string):Observable<MetodologiasEntity>;


}