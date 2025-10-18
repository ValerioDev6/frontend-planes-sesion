import { Observable } from "rxjs";
import { MediosEntity } from "../../entities/ayudas/medios.entity";



export abstract class MediosRespositoryPort {

  abstract getMedios(): Observable<MediosEntity[]>;
  abstract addMedios(medios: MediosEntity):Observable<MediosEntity>;

  abstract updateMedios( medios: MediosEntity):Observable<void> ;

  abstract deleteMedios( id: string):Observable<void>;

  abstract getMediosById(id: string):Observable<MediosEntity>;


}