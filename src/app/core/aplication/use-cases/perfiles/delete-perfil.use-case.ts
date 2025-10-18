

import { Injectable, inject } from '@angular/core';
import { PerfilRespositoryPort } from '../../../domain/ports/repositories/perfil.respository.port';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DeletePerfilUseCase {

  private perfilRepository = inject(PerfilRespositoryPort);

  execute( perfilId:string): Observable<void> {
    return this.perfilRepository.deletePerfil( perfilId )
  }

}