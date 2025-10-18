import { Observable } from "rxjs";
import { PersonalEntity } from "../../entities/personal.entity";



export abstract class PersonalRespositoryPort {

  abstract getPersonals(): Observable<PersonalEntity[]>;
  abstract addPersonal(personal: PersonalEntity):Observable<PersonalEntity>;

  abstract updatePersonal( personal: PersonalEntity):Observable<void> ;

  abstract deletePersonal( id: string):Observable<void>;

  abstract getPersonalById(id: string):Observable<PersonalEntity>;


}