import { Observable } from "rxjs";
import { MaquinasEntity } from "../../entities/recursos/maquinas.entity";

export abstract class MaquinasRespositoryPort {
  abstract getMaquinas(): Observable<MaquinasEntity[]>;
  abstract addMaquinas(Maquinas: MaquinasEntity): Observable<MaquinasEntity>;
  abstract updateMaquinas(Maquinas: MaquinasEntity): Observable<void>;
  abstract deleteMaquinas(id: string): Observable<void>;
  abstract getMaquinasById(id: string): Observable<MaquinasEntity>;
}
