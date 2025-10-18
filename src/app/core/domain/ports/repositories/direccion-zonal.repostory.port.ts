import { Observable } from "rxjs";
import { DireccionZonalEntity } from "../../entities/direccion-zonal.entity";

export abstract class DireccionZonalRespositoryPort {
  abstract getDireccionZonal(): Observable<DireccionZonalEntity[]>;
  abstract addDireccionZonal(direccion: DireccionZonalEntity): Observable<DireccionZonalEntity>;
  abstract updateDireccionZonal(direccion: DireccionZonalEntity): Observable<void>;
  abstract deleteDireccionZonal(id: string): Observable<void>;
  abstract getDireccionZonalById(id: string): Observable<DireccionZonalEntity>;
}
