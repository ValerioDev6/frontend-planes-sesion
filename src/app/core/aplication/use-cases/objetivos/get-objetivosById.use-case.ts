import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ObjetivosEntity } from '../../../domain/entities/plan-sesion/objetivos.entity';
import { ObjetivosRespositoryPort } from '../../../domain/ports/repositories/objetivos.repository.port';

@Injectable({
  providedIn: 'root'
})
export class GetObjetivosByIdUseCase {

  private _Objetivosrespository  = inject(ObjetivosRespositoryPort);

  execute( id: string):Observable<ObjetivosEntity>{
    return this._Objetivosrespository.getObjetivosById( id );
  }
}















