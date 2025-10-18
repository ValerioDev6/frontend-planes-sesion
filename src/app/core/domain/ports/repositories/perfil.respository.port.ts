import { Observable } from "rxjs";
import { PerfilEntity } from "../../entities/perfil.entity";

export abstract class PerfilRespositoryPort {
  abstract getPerfiles(): Observable<PerfilEntity[]>;
  abstract addPerfil(perfil: PerfilEntity): Observable<PerfilEntity>;
  abstract updatePerfil(perfil: PerfilEntity): Observable<void>;
  abstract deletePerfil(id: string): Observable<void>;
  abstract getPerfilById(id: string): Observable<PerfilEntity>;
}
