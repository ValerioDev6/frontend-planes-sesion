import { Observable } from "rxjs";
import { SemestreEntity } from "../../entities/semestre.entity";


export abstract class SemestreRespositoryPort {
  abstract getSemestre(): Observable<SemestreEntity[]>;
  abstract addSemestre(semestre: SemestreEntity): Observable<SemestreEntity>;
  abstract updateSemestre(semestre: SemestreEntity): Observable<void>;
  abstract deleteSemestre(id: string): Observable<void>;
  abstract getSemestreById(id: string): Observable<SemestreEntity>;
}
