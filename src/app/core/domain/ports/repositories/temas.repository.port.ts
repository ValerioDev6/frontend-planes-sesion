import { Observable } from "rxjs";
import { TemasEntity } from "../../entities/temas.entity";


export abstract class TemaRespositoryPort {
  abstract getTemas(): Observable<TemasEntity[]>;
  abstract addTemas(entity: TemasEntity): Observable<TemasEntity>;
  abstract updateTemas(entity: TemasEntity): Observable<void>;
  abstract deleteTemas(id: string): Observable<void>;
  abstract getTemaById(id: string): Observable<TemasEntity>;
}
