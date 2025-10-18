import { Observable } from "rxjs";
import { FirmaEntity } from "../../entities/firma.entity";


export abstract class FirmaRespositoryPort {

  abstract getFirmas(): Observable<FirmaEntity[]>;
  abstract addFirma(Firma: FirmaEntity):Observable<FirmaEntity>;

  abstract updateFirma( Firma: FirmaEntity):Observable<void> ;

  abstract deleteFirma( id: string):Observable<void>;

  abstract getFirmaById(id: string):Observable<FirmaEntity>;


}