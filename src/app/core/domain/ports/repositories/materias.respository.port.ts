import { Observable } from "rxjs";
import { MateriasEntity } from "../../entities/materias.entity";


export abstract class MateriaRespositoryPort {
  abstract getMaterias(): Observable<MateriasEntity[]>;
  abstract addMaterias(materias: MateriasEntity): Observable<MateriasEntity>;
  abstract updateMaterias(materias: MateriasEntity): Observable<void>;
  abstract deleteMaterias(id: string): Observable<void>;
  abstract getMateriasById(id: string): Observable<MateriasEntity>;
}
