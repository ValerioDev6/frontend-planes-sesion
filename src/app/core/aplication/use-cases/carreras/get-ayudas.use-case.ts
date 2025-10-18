import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CarreraRespositoryPort } from '../../../domain/ports/repositories/carrera.repository.port';
import { CarreraEntity } from '../../../domain/entities/carrera.entity';

@Injectable({
  providedIn: 'root'
})
export class GetCarrerasUseCase {

  private _carrerarespository  = inject(CarreraRespositoryPort);

  execute():Observable<CarreraEntity[]>{
    return this._carrerarespository.getCarreras();
  }
}
