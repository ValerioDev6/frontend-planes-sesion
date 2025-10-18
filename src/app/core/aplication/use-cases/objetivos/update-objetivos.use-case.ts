
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ObjetivosRespositoryPort } from '../../../domain/ports/repositories/objetivos.repository.port';
import { ObjetivosEntity } from '../../../domain/entities/plan-sesion/objetivos.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateObjetivosUseCase {

  private _Objetivosrespository  = inject(ObjetivosRespositoryPort);

  execute( Objetivos: ObjetivosEntity) :Observable<void>{
    return this._Objetivosrespository.updateObjetivos( Objetivos );
  }
}
















