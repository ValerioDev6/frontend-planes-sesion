import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { FirmaRespositoryPort } from '../../../domain/ports/repositories/firma.respository.port';
import { FirmaEntity } from '../../../domain/entities/firma.entity';

@Injectable({
  providedIn: 'root'
})
export class GetFirmaByIdUseCase {

  private _Firmarespository  = inject(FirmaRespositoryPort);


  execute( id: string):Observable<FirmaEntity>{
    return this._Firmarespository.getFirmaById( id );
  }
}















