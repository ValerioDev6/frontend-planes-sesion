

import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CpRespositoryPort } from '../../../domain/ports/repositories/cfp.respostitor.port';
import { CfpEntiTy } from '../../../domain/entities/cfp.entity';

@Injectable({
  providedIn: 'root'
})
export class GetCfpUseCase {

  private _cfpRepository = inject(CpRespositoryPort);

  execute():Observable<CfpEntiTy[]> {
    return this._cfpRepository.getCfps();
  }

}
