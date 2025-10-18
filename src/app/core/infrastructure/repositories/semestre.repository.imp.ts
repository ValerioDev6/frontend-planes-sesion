import { inject, Injectable } from '@angular/core';
import { SemestreRespositoryPort } from '../../domain/ports/repositories/semestre.repository.port';
import { Observable } from 'rxjs';
import { SemestreEntity } from '../../domain/entities/semestre.entity';
import { SemestreService } from '../services/semestre.service';

@Injectable({
  providedIn: 'root'
})
export class SemestreRepositoyrImpl implements SemestreRespositoryPort {

  private _semestreRepository= inject(SemestreService)

  getSemestre(): Observable<SemestreEntity[]> {

      return this._semestreRepository.getSemestres();

  }
  addSemestre(semestre: SemestreEntity): Observable<SemestreEntity> {

      return this._semestreRepository.addSemestres(semestre);

  }
  updateSemestre(semestre: SemestreEntity): Observable<void> {

      return this._semestreRepository.updateSemestres( semestre);

  }
  deleteSemestre(id: string): Observable<void> {

      return this._semestreRepository.deleteSemestres( id );

  }
  getSemestreById(id: string): Observable<SemestreEntity> {

      return this._semestreRepository.getSemestreById( id );

  }
}