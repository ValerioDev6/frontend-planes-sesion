import { Injectable, inject } from '@angular/core';
import { CpRespositoryPort } from '../../domain/ports/repositories/cfp.respostitor.port';
import { Observable } from 'rxjs';
import { CfpEntiTy } from '../../domain/entities/cfp.entity';
import { CfpService } from '../services/cfp.service';

@Injectable({
  providedIn: 'root'
})
export class CfpRespositoryImp implements  CpRespositoryPort{

  private _cfpService = inject(CfpService);

  getCfps(): Observable<CfpEntiTy[]> {
   return this._cfpService.getCfps();
  }
  addCfp(cfp: CfpEntiTy): Observable<CfpEntiTy> {
   return this._cfpService.addCfp( cfp );
  }
  updateCfp(cfp: CfpEntiTy): Observable<void> {
   return this._cfpService.updateCfp( cfp )
  }
  deleteCfp(id: string): Observable<void> {
   return this._cfpService.deleteCfp( id )
  }
  getCfpById(id: string): Observable<CfpEntiTy> {
   return this._cfpService.getCfpById( id)
  }
}
