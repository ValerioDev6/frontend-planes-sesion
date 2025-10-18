import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { EscuelaRespositoryPort } from '../../../domain/ports/repositories/escuela.respository.port';
import { EscuelaEntity } from '../../../domain/entities/escuela.entity';

@Injectable({
  providedIn: 'root'
})
export class DeleteEscuelaUseCase {

  private _escuelaRepository  = inject(EscuelaRespositoryPort);

  execute(escuelaId: string): Observable<void>{
    return this._escuelaRepository.deleteEscuela( escuelaId );
  }

}
