import { Observable } from "rxjs";
import { TareaEntiy } from "../../entities/tarea.entity";


export abstract class TareaRespositoryPort {
  abstract getTarea(): Observable<TareaEntiy[]>;
  abstract addTarea(entity: TareaEntiy): Observable<TareaEntiy>;
  abstract updateTarea(entity: TareaEntiy): Observable<void>;
  abstract deleteTarea(id: string): Observable<void>;
  abstract getTareaById(id: string): Observable<TareaEntiy>;
}
