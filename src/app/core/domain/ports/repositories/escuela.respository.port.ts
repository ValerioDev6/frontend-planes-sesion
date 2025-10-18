import { Observable } from "rxjs";
import { EscuelaEntity } from "../../entities/escuela.entity";

export abstract class EscuelaRespositoryPort {
  abstract getEscuelas(): Observable<EscuelaEntity[]>;
  abstract addEscuela(escuela: EscuelaEntity): Observable<EscuelaEntity>;
  abstract updateEscuela(escuela: EscuelaEntity): Observable<void>;
  abstract deleteEscuela(id: string): Observable<void>;
  abstract getEscuelaById(id: string): Observable<EscuelaEntity>;
}
