import { Observable } from "rxjs";
import { AyudaEntity } from "../../entities/ayuda.entity";




export abstract class AyudaRespositoryPort {

  abstract getAyudas(): Observable<AyudaEntity[]>;
  abstract addAyuda(ayuda: AyudaEntity):Observable<AyudaEntity>;

  abstract updateAyuda( ayuda: AyudaEntity):Observable<void> ;

  abstract deleteAyuda( id: string):Observable<void>;

  abstract getAyudaById(id: string):Observable<AyudaEntity>;


}