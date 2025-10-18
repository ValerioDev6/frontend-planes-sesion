import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MediosRespositoryPort } from '../../../domain/ports/repositories/medios.repository.port';
import { MediosEntity } from '../../../domain/entities/ayudas/medios.entity';

@Injectable({
  providedIn: 'root'
})
export class GetMediosUseCase {

  private _Mediosrespository  = inject(MediosRespositoryPort);

  execute():Observable<MediosEntity[]>{
    return this._Mediosrespository.getMedios();
  }
}
