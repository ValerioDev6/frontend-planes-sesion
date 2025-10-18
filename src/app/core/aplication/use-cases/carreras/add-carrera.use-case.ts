import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AyudaRespositoryPort } from '../../../domain/ports/repositories/ayuda.respository.port';
import { AyudaEntity } from '../../../domain/entities/ayuda.entity';
import { CarreraRespositoryPort } from '../../../domain/ports/repositories/carrera.repository.port';
import { CarreraEntity } from '../../../domain/entities/carrera.entity';

@Injectable({
  providedIn: 'root'
})
export class AddCarreraUseCase {

  private _carrerarespository  = inject(CarreraRespositoryPort);

  execute( carrera: CarreraEntity):Observable<CarreraEntity>{
    return this._carrerarespository.addCarrera( carrera );
  }
}
