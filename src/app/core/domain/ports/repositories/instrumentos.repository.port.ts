import { Observable } from "rxjs";
import { InstrumentosEntity } from "../../entities/recursos/intrumentos.entity";

export abstract class InstrumentosRespositoryPort {
  abstract getInstrumentos(): Observable<InstrumentosEntity[]>;
  abstract addInstrumentos(Instrumentos: InstrumentosEntity): Observable<InstrumentosEntity>;
  abstract updateInstrumentos(Instrumentos: InstrumentosEntity): Observable<void>;
  abstract deleteInstrumentos(id: string): Observable<void>;
  abstract getInstrumentosById(id: string): Observable<InstrumentosEntity>;
}
