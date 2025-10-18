import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ObjetivosRespositoryPort } from '../../../domain/ports/repositories/objetivos.repository.port';
import { ObjetivosEntity } from '../../../domain/entities/plan-sesion/objetivos.entity';

@Injectable({
  providedIn: 'root'
})
export class AddObjetivosUseCase {

  private _Objetivosrespository  = inject(ObjetivosRespositoryPort);

  execute( Objetivoses: ObjetivosEntity):Observable<ObjetivosEntity>{
    return this._Objetivosrespository.addObjetivos( Objetivoses );
  }
}
