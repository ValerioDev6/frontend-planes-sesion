import { Observable } from "rxjs";
import { EquiposEntity } from "../../entities/recursos/equipos.entity";

export abstract class EquiposRespositoryPort {
  abstract getEquipos(): Observable<EquiposEntity[]>;
  abstract addEquipos(Equipos: EquiposEntity): Observable<EquiposEntity>;
  abstract updateEquipos(Equipos: EquiposEntity): Observable<void>;
  abstract deleteEquipos(id: string): Observable<void>;
  abstract getEquiposById(id: string): Observable<EquiposEntity>;
}
