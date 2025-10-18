
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AyudaRespositoryPort } from '../../../domain/ports/repositories/ayuda.respository.port';
import { AyudaEntity } from '../../../domain/entities/ayuda.entity';

@Injectable({
  providedIn: 'root'
})
export class UpdateAyudaUseCase {

  private _ayudarespository  = inject(AyudaRespositoryPort);

  execute( ayuda: AyudaEntity) :Observable<void>{
    return this._ayudarespository.updateAyuda( ayuda );
  }
}
















