import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EscuelaRespositoryPort } from '../../../domain/ports/repositories/escuela.respository.port';
import { EscuelaEntity } from '../../../domain/entities/escuela.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateEscuelaUseCase {

  private _escuelaRepository  = inject(EscuelaRespositoryPort);

  execute(escuela: EscuelaEntity): Observable<void>{
    return this._escuelaRepository.updateEscuela( escuela );
  }

}
