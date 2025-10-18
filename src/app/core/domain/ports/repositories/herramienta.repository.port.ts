import { Observable } from "rxjs";
import { HerramientasEntity } from "../../entities/recursos/herramientas.entity";

export abstract class HerramientaRespositoryPort {
  abstract getHerramientas(): Observable<HerramientasEntity[]>;
  abstract addHerramientas(Herramientas: HerramientasEntity): Observable<HerramientasEntity>;
  abstract updateHerramientas(Herramientas: HerramientasEntity): Observable<void>;
  abstract deleteHerramientas(id: string): Observable<void>;
  abstract getHerramientasById(id: string): Observable<HerramientasEntity>;
}
