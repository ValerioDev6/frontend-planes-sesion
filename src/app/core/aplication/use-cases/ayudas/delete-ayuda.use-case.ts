
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { AyudaRespositoryPort } from '../../../domain/ports/repositories/ayuda.respository.port';

@Injectable({
  providedIn: 'root'
})
export class DelteAyudaUseCase {

  private _ayudarespository  = inject(AyudaRespositoryPort);

  execute( ayudId: string):Observable<void> {
    return this._ayudarespository.deleteAyuda( ayudId );
  }

}
