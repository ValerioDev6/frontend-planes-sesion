

import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { CpRespositoryPort } from '../../../domain/ports/repositories/cfp.respostitor.port';
import { CfpEntiTy } from '../../../domain/entities/cfp.entity';

@Injectable({
  providedIn: 'root'
})
export class updateCfpUseCase {

  private _cfpRepository = inject(CpRespositoryPort);

  execute(cfp: CfpEntiTy):Observable<void> {
    return this._cfpRepository.updateCfp(cfp );
  }

}
