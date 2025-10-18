import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CpRespositoryPort } from '../../../domain/ports/repositories/cfp.respostitor.port';

@Injectable({
  providedIn: 'root'
})
export class deleteCfpUseCase {

  private _cfpRepository  = inject(CpRespositoryPort);

  execute(cfpId: string): Observable<void>{
    return this._cfpRepository.deleteCfp(cfpId);
  }

}
