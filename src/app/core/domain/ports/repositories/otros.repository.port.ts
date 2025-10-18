import { Observable } from "rxjs";
import { OtrosEntity } from "../../entities/recursos/otros.entity";

export abstract class OtrosRespositoryPort {
  abstract getOtros(): Observable<OtrosEntity[]>;
  abstract addOtros(Otros: OtrosEntity): Observable<OtrosEntity>;
  abstract updateOtros(Otros: OtrosEntity): Observable<void>;
  abstract deleteOtros(id: string): Observable<void>;
  abstract getOtrosById(id: string): Observable<OtrosEntity>;
}
