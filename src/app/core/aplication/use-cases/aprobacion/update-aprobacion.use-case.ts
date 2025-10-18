
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AprobacionRespositoryPort } from '../../../domain/ports/repositories/aprobacion.repository.port';
import { AprobacionEntity } from '../../../domain/entities/aprobacion.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateAProbacionUseCase {

  private _AProbacionrespository  = inject(AprobacionRespositoryPort);

  execute( aprobacion: AprobacionEntity) :Observable<void>{
    return this._AProbacionrespository.updateAprobacion( aprobacion );
  }
}
















