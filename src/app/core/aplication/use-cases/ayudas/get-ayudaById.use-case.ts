import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AyudaRespositoryPort } from '../../../domain/ports/repositories/ayuda.respository.port';
import { AyudaEntity } from '../../../domain/entities/ayuda.entity';

@Injectable({
  providedIn: 'root'
})
export class GetAyudaByIdUseCase {

  private _ayudarespository  = inject(AyudaRespositoryPort);


  execute( id: string):Observable<AyudaEntity>{
    return this._ayudarespository.getAyudaById( id );
  }
}















