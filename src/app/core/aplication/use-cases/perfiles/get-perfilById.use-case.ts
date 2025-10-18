

import { Injectable, inject } from '@angular/core';
import { PerfilRespositoryPort } from '../../../domain/ports/repositories/perfil.respository.port';
import { Observable } from 'rxjs';
import { PerfilEntity } from '../../../domain/entities/perfil.entity';

@Injectable({
  providedIn: 'root'
})
export class GetPerfilByIdUseCase {

  private perfilRepository = inject(PerfilRespositoryPort);

  execute( perfilId:string): Observable<PerfilEntity> {
    return this.perfilRepository.getPerfilById( perfilId )
  }

}