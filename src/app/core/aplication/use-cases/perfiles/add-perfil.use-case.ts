
import { Injectable, inject } from '@angular/core';
import { PerfilRespositoryPort } from '../../../domain/ports/repositories/perfil.respository.port';
import { PerfilEntity } from '../../../domain/entities/perfil.entity';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AddPerfilUseCase {

  private perfilRepository = inject(PerfilRespositoryPort);

  execute( perfil:PerfilEntity): Observable<PerfilEntity> {
    return this.perfilRepository.addPerfil( perfil )
  }

}