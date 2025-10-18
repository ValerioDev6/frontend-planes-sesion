import { inject, Injectable } from '@angular/core';
import { MaquinasRespositoryPort } from '../../domain/ports/repositories/maquinas.repository.port';
import { Observable } from 'rxjs';
import { MaquinasEntity } from '../../domain/entities/recursos/maquinas.entity';
import { MaquinasService } from '../services/maquinas.service';

@Injectable({
  providedIn: 'root'
})
export class MaquinasRepositoryImpl implements MaquinasRespositoryPort {

  private  readonly  _maquinaService = inject(MaquinasService);

   getMaquinas(): Observable<MaquinasEntity[]> {

      return this._maquinaService.getMaquinas();
  }
   addMaquinas(maquinas: MaquinasEntity): Observable<MaquinasEntity> {

      return this._maquinaService.addMaquinas( maquinas  );
  }
   updateMaquinas(maquinas: MaquinasEntity): Observable<void> {

      return this._maquinaService.updateMaquinas( maquinas );
  }
   deleteMaquinas(id: string): Observable<void> {

      return this._maquinaService.deleteMaquinas( id );
  }
   getMaquinasById(id: string): Observable<MaquinasEntity> {

      return this._maquinaService.getMaquinasById( id );
  }
}