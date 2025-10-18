import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MediosRespositoryPort } from '../../../domain/ports/repositories/medios.repository.port';
import { MediosEntity } from '../../../domain/entities/ayudas/medios.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateMediosUseCase {

  private _Mediosrespository  = inject(MediosRespositoryPort);

  execute( medios: MediosEntity):Observable<void>{
    return this._Mediosrespository.updateMedios( medios );
  }
}
