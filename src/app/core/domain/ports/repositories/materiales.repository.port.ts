import { Observable } from "rxjs";
import { MaterialesEntity } from "../../entities/recursos/materiales.entity";

export abstract class MaterialesRespositoryPort {
  abstract getMateriales(): Observable<MaterialesEntity[]>;
  abstract addMateriales(Materiales: MaterialesEntity): Observable<MaterialesEntity>;
  abstract updateMateriales(Materiales: MaterialesEntity): Observable<void>;
  abstract deleteMateriales(id: string): Observable<void>;
  abstract getMaterialesById(id: string): Observable<MaterialesEntity>;
}
