import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { MaquinasRespositoryPort } from '../../../domain/ports/repositories/maquinas.repository.port';
import { MaquinasEntity } from '../../../domain/entities/recursos/maquinas.entity';

@Injectable({
  providedIn: 'root',
})
export class AddMaquinaUseCase {

  private readonly _MaquinaRepository = inject(MaquinasRespositoryPort);

  execute(Maquina: MaquinasEntity): Observable<MaquinasEntity> {
    return this._MaquinaRepository.addMaquinas(  Maquina );
  }
}
