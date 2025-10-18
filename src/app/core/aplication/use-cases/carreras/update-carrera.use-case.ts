import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CarreraRespositoryPort } from '../../../domain/ports/repositories/carrera.repository.port';
import { CarreraEntity } from '../../../domain/entities/carrera.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateCarreraUseCase {

  private _carrerarespository  = inject(CarreraRespositoryPort);

  execute( carrera: CarreraEntity):Observable<void>{
    return this._carrerarespository.updateCarrera( carrera );
  }
}
