import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MediosRespositoryPort } from '../../../domain/ports/repositories/medios.repository.port';
import { MediosEntity } from '../../../domain/entities/ayudas/medios.entity';

@Injectable({
  providedIn: 'root'
})
export class GetByIdMediosUseCase {

  private _Mediosrespository  = inject(MediosRespositoryPort);

  execute( id: string ):Observable<MediosEntity>{
    return this._Mediosrespository.getMediosById( id );
  }
}
