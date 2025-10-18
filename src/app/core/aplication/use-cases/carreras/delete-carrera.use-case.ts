import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CarreraRespositoryPort } from '../../../domain/ports/repositories/carrera.repository.port';
import { CarreraEntity } from '../../../domain/entities/carrera.entity';

@Injectable({
  providedIn: 'root'
})
export class DeleteCarreraUseCase {

  private _carrerarespository  = inject(CarreraRespositoryPort);

  execute( carreraId: string):Observable<void>{
    return this._carrerarespository.deleteCarrera( carreraId );
  }
}
